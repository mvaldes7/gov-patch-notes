#!/usr/bin/env python3
"""Check every evidence() quote on the IC3 change pages against the official PDFs.

The IC3 change pages quote the 2023, 2024 and 2025 Internet Crime Reports. This script
downloads those PDFs, extracts the text layer page by page, and confirms that each quote
in `src/content/sample.ts` is an exact substring of the page it cites. A quote that is not
found on its cited page fails the run.

It also prints, for each edition, which pages have no text layer. A page with no text
layer is a page a keyword search would silently skip, so the count is the thing to read
before trusting any absence claim.

Usage:

    python scripts/verify-quotes/verify_ic3_quotes.py

Needs Python 3 and pypdf (`pip install pypdf`). PDFs are cached in `.pdf-cache/` at the
repo root and are not committed: AGENTS.md says to link out to the official PDFs and not
host them.

Exit code 0 when every quote matches, 1 otherwise.
"""

from __future__ import annotations

import json
import re
import sys
import urllib.request
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
SAMPLE_TS = REPO_ROOT / "src" / "content" / "sample.ts"
CACHE_DIR = REPO_ROOT / ".pdf-cache"

OFFICIAL_SOURCES = {
    "2023": "https://www.ic3.gov/AnnualReport/Reports/2023_IC3Report.pdf",
    "2024": "https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf",
    "2025": "https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf",
}

# Which edition is the previous and which the current one for each change page.
PAGE_EDITIONS = {
    "fbi-ic3-2024": ("2023", "2024"),
    "fbi-ic3-2025": ("2024", "2025"),
}

# evidence(), tableEvidence() and chartEvidence() quotes are text in the PDF text layer and must match their page.
EVIDENCE_RE = re.compile(
    r'(?:evidence|tableEvidence|chartEvidence)\(\s*"(previous|current)"\s*,\s*("(?:[^"\\]|\\.)*")\s*,\s*(\d+)',
    re.S,
)
# imageEvidence() quotes are printed inside an image, so no text search can find them. They are listed, not matched,
# and a person checks each one on the rendered page.
IMAGE_EVIDENCE_RE = re.compile(
    r'imageEvidence\(\s*"(previous|current)"\s*,\s*("(?:[^"\\]|\\.)*")\s*,\s*(\d+)',
    re.S,
)
PAGE_BLOCK_RE = re.compile(r"const (\w+): ChangePage = \{(.*?)\n\};\n", re.S)


def normalize(text: str) -> str:
    """Collapse runs of whitespace so a table row can be compared as one line.

    A PDF text layer carries the column padding of the printed table. The quotes in the
    corpus use single spaces. Collapsing whitespace on both sides compares the words,
    numbers and punctuation, which is what the quote is.
    """
    return re.sub(r"\s+", " ", text).strip()


def download(edition: str) -> Path:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    target = CACHE_DIR / f"{edition}_IC3Report.pdf"
    if not target.exists():
        url = OFFICIAL_SOURCES[edition]
        print(f"  downloading {url}")
        with urllib.request.urlopen(url, timeout=120) as response:
            target.write_bytes(response.read())
    return target


def extract(edition: str) -> list[str]:
    """Return the text of every page, in PDF page order."""
    try:
        from pypdf import PdfReader
    except ImportError:
        sys.exit("pypdf is required: pip install pypdf")

    reader = PdfReader(download(edition))
    pages = []
    for page in reader.pages:
        try:
            pages.append(page.extract_text() or "")
        except Exception:  # a page that cannot be parsed counts as no text
            pages.append("")
    return pages


def main() -> int:
    print("Fetching and extracting the official IC3 reports\n")
    editions: dict[str, list[str]] = {}
    for edition in OFFICIAL_SOURCES:
        pages = extract(edition)
        editions[edition] = [normalize(p) for p in pages]
        blank = [i + 1 for i, p in enumerate(pages) if not p.strip()]
        print(
            f"  {edition}: {len(pages)} PDF pages, "
            f"{len(pages) - len(blank)} with a text layer"
        )
        if blank:
            print(f"    pages with NO text layer: {blank}")
        else:
            print("    every page has a text layer")
        # A page whose text is only a running footer is an image page (for example a cover).
        sparse = [i + 1 for i, p in enumerate(pages) if p.strip() and len(p.strip()) < 40]
        if sparse:
            print(f"    pages with almost no text (a cover, divider or image page): {sparse}")

    source = SAMPLE_TS.read_text(encoding="utf-8")
    blocks = {name: body for name, body in PAGE_BLOCK_RE.findall(source)}

    checked = 0
    failures: list[tuple] = []
    skipped: list[str] = []
    image_quotes: list[tuple] = []

    print("\nChecking quotes")
    for name, body in blocks.items():
        match = re.search(r'editionId: "([^"]+)"', body)
        edition_id = match.group(1) if match else ""
        if edition_id not in PAGE_EDITIONS:
            skipped.append(edition_id or name)
            continue
        previous, current = PAGE_EDITIONS[edition_id]
        for side, raw_text, page in IMAGE_EVIDENCE_RE.findall(body):
            image_quotes.append((edition_id, side, previous if side == "previous" else current, int(page), json.loads(raw_text)))
        for side, raw_text, page in EVIDENCE_RE.findall(body):
            text = json.loads(raw_text)
            if not text:
                continue
            edition = previous if side == "previous" else current
            checked += 1
            page_number = int(page)
            page_text = editions[edition][page_number - 1]
            if text not in page_text:
                elsewhere = [
                    i + 1 for i, p in enumerate(editions[edition]) if text in p
                ]
                failures.append((edition_id, side, edition, page_number, text, elsewhere))

    print(f"  quotes checked: {checked}")
    if image_quotes:
        print(f"  image-text quotes NOT machine-checked ({len(image_quotes)}): a person checks each on the rendered page")
        for edition_id, side, edition, page, text in image_quotes:
            print(f"    {edition_id} [{side}] {edition} p.{page}: {text!r}")
    if skipped:
        print(f"  pages skipped (not an IC3 edition pair): {sorted(set(skipped))}")

    if failures:
        print(f"\nFAILED: {len(failures)} quote(s) do not match their cited page\n")
        for edition_id, side, edition, page, text, elsewhere in failures:
            print(f"  {edition_id} [{side}] {edition} p.{page}: {text[:100]!r}")
            print(f"      found on pages: {elsewhere or 'nowhere in this edition'}")
        return 1

    print("\nPASSED: every quote is an exact substring of the page it cites.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
