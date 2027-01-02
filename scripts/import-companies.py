#!/usr/bin/env python3
"""Convert the confirmed-companies CSV into src/data/companies.json.

Usage:
  python3 scripts/import-companies.py
  python3 scripts/import-companies.py path/to/updated.csv
"""

from __future__ import annotations

import csv
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_CSV = ROOT / "src" / "data" / "confirmed-companies.csv"
OUTPUT = ROOT / "src" / "data" / "companies.json"

PALETTE = [
    "#500000",
    "#1d4ed8",
    "#059669",
    "#7c3aed",
    "#db2777",
    "#ea580c",
    "#0f766e",
    "#4338ca",
    "#b45309",
    "#be123c",
    "#0369a1",
    "#3f6212",
]


def split_list(value: str) -> list[str]:
    return [part.strip() for part in (value or "").split(",") if part.strip()]


def clean_optional(value: str) -> str:
    text = (value or "").strip()
    if not text or text.lower() == "not provided":
        return ""
    return text


def slugify(name: str) -> str:
    slug = name.lower().replace("&", " and ")
    slug = re.sub(r"[^a-z0-9]+", "-", slug).strip("-")
    return slug or "company"


def logo_color(name: str) -> str:
    return PALETTE[sum(ord(ch) for ch in name) % len(PALETTE)]


def unique_id(name: str, used: set[str]) -> str:
    base = slugify(name)
    candidate = base
    n = 2
    while candidate in used:
        candidate = f"{base}-{n}"
        n += 1
    used.add(candidate)
    return candidate


def load_rows(path: Path) -> tuple[str, list[dict[str, str]]]:
    text = path.read_text(encoding="utf-8-sig")
    lines = text.splitlines()
    last_updated = ""
    start = 0
    if lines and lines[0].lower().startswith("last updated"):
        last_updated = lines[0].split(":", 1)[-1].strip().rstrip(",")
        start = 1
    reader = csv.DictReader(lines[start:])
    rows = [row for row in reader if (row.get("Company") or "").strip()]
    return last_updated, rows


def to_company(row: dict[str, str], used_ids: set[str]) -> dict:
    name = row["Company"].strip()
    website = clean_optional(row.get("Website", ""))
    if website and not website.startswith(("http://", "https://")):
        website = ""
    description = clean_optional(row.get("Company Description", ""))
    return {
        "id": unique_id(name, used_ids),
        "name": name,
        "logoColor": logo_color(name),
        "daysAttending": (row.get("Days Attending") or "").strip(),
        "industries": split_list(row.get("Industry", "")),
        "majors": split_list(row.get("Majors Recruited", "")),
        "topMajors": split_list(row.get("Top Majors", "")),
        "positionTypes": split_list(row.get("Position Types", "")),
        "workAuthorization": (row.get("Work Authorization") or "").strip(),
        "classYears": split_list(row.get("Class Years", "")),
        "jobLocations": split_list(row.get("Job Locations", "")),
        "website": website,
        "description": description,
        "booth": None,
        "roles": [],
    }


def main() -> None:
    csv_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_CSV
    last_updated, rows = load_rows(csv_path)
    used_ids: set[str] = set()
    companies = [to_company(row, used_ids) for row in rows]
    companies.sort(key=lambda company: company["name"].lower())
    payload = {
        "lastUpdated": last_updated,
        "source": csv_path.name,
        "companies": companies,
    }
    OUTPUT.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {len(companies)} companies to {OUTPUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
