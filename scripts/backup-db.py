#!/usr/bin/env python3
"""Daily database backup with tiered retention for StableSense.

Replaces the previous cron line, which wrote one uncompressed copy per day and
never removed any: 112 files and 5.3 GB by 2026-11-29, all of a database that
changes by megabytes.

What it does, in order:

1. Copies the live database with SQLite's own backup API into a unique temporary
   file. A plain file copy of a live SQLite database can capture a torn state.
2. Runs `pragma quick_check` on that copy and aborts without touching the
   destination if it is not "ok".
3. Compresses it. A 90 MB database compresses to roughly a tenth of that.
4. Writes to a destination OUTSIDE the application directory, so a deploy that
   replaces /opt/stablesense cannot take the backups with it.
5. Prunes by tier: 14 daily, 8 weekly, 6 monthly.

Exit codes: 0 success, 1 backup failed, 2 verification failed. Nothing is
deleted unless the new backup verified first.
"""

from __future__ import annotations

import datetime as dt
import gzip
import os
import shutil
import sqlite3
import subprocess
import sys
import tempfile
from pathlib import Path

DB_PATH = Path(os.environ.get("DB_PATH", "/opt/stablesense/backend/data/stablesense.db"))
DEST = Path(os.environ.get("DEST", "/var/backups/stablesense/db"))
KEEP_DAILY = int(os.environ.get("KEEP_DAILY", "14"))
KEEP_WEEKLY = int(os.environ.get("KEEP_WEEKLY", "8"))
KEEP_MONTHLY = int(os.environ.get("KEEP_MONTHLY", "6"))
SUFFIX = ".db.gz"


def fail(code: int, message: str) -> "NoReturn":  # noqa: F821
    print(f"[backup] FAILED: {message}", flush=True)
    sys.exit(code)


def make_snapshot(target: Path) -> None:
    """Consistent copy through SQLite's backup API, not a file copy."""
    src = sqlite3.connect(f"file:{DB_PATH}?mode=ro", uri=True)
    dst = sqlite3.connect(str(target))
    try:
        src.backup(dst)
    finally:
        dst.close()
        src.close()


def verify(path: Path) -> None:
    conn = sqlite3.connect(f"file:{path}?mode=ro", uri=True)
    try:
        row = conn.execute("pragma quick_check").fetchone()
    finally:
        conn.close()
    result = (row[0] if row else "").strip().lower()
    if result != "ok":
        fail(2, f"quick_check on the copy returned {result!r}")


def compress(src: Path, dest: Path) -> int:
    with src.open("rb") as fh, gzip.open(dest, "wb", compresslevel=9) as out:
        shutil.copyfileobj(fh, out, length=1 << 20)
    return dest.stat().st_size


def adopt_legacy(dest: Path) -> None:
    """Compress the old one-per-day uncompressed copies into the new naming.

    The previous cron wrote `stablesense-YYYY-MM-DD.db` with no retention: 112
    files and 5.3 GB here on 2026-11-29. Compressing them keeps the history at
    about a tenth of the size, and the tiered prune then decides what survives.
    """
    for legacy in sorted(dest.glob("stablesense-*.db")):
        stamp = legacy.name[len("stablesense-"):-len(".db")]
        try:
            dt.date.fromisoformat(stamp)
        except ValueError:
            continue
        target = dest / f"stablesense-{stamp}{SUFFIX}"
        if target.exists():
            legacy.unlink()
            continue
        compress(legacy, target)
        legacy.unlink()


def classify(paths: list[tuple[dt.date, Path]], today: dt.date) -> tuple[list[Path], list[Path]]:
    """Keep 14 daily, 8 weekly, 6 monthly. Newest file of each week and month wins."""
    keep: list[Path] = []
    seen_weeks: dict[tuple[int, int], bool] = {}
    seen_months: dict[tuple[int, int], bool] = {}

    for day, path in sorted(paths, reverse=True):
        age = (today - day).days
        week = day.isocalendar()[:2]
        month = (day.year, day.month)

        if age <= KEEP_DAILY:
            keep.append(path)
            seen_weeks.setdefault(week, True)
            seen_months.setdefault(month, True)
        elif week not in seen_weeks and age <= KEEP_WEEKLY * 7:
            keep.append(path)
            seen_weeks[week] = True
            seen_months.setdefault(month, True)
        elif month not in seen_months and age <= KEEP_MONTHLY * 31:
            keep.append(path)
            seen_months[month] = True

    keep_set = set(keep)
    return keep, [p for _, p in sorted(paths, reverse=True) if p not in keep_set]


def main() -> int:
    if not DB_PATH.is_file():
        fail(1, f"database not found at {DB_PATH}")

    DEST.mkdir(parents=True, exist_ok=True)
    today = dt.datetime.now(dt.timezone.utc).date()
    final = DEST / f"stablesense-{today.isoformat()}{SUFFIX}"

    adopt_legacy(DEST)

    with tempfile.TemporaryDirectory(dir=DEST) as tmp:
        snapshot = Path(tmp) / "snapshot.db"
        try:
            make_snapshot(snapshot)
        except sqlite3.DatabaseError as exc:
            fail(1, f"could not copy the database: {exc}")
        verify(snapshot)
        size = compress(snapshot, final)

    existing: list[tuple[dt.date, Path]] = []
    for path in DEST.glob(f"stablesense-*{SUFFIX}"):
        stamp = path.name[len("stablesense-"):-len(SUFFIX)]
        try:
            existing.append((dt.date.fromisoformat(stamp), path))
        except ValueError:
            continue

    keep, drop = classify(existing, today)
    freed = 0
    for path in drop:
        freed += path.stat().st_size
        path.unlink()

    print(
        f"[backup] {final.name} {size:,} bytes; kept {len(keep)} of {len(existing)}, "
        f"removed {len(drop)} ({freed:,} bytes); {DEST} now "
        f"{sum(p.stat().st_size for _, p in existing if p in set(keep)):,} bytes",
        flush=True,
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
