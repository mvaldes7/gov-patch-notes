# Quote verification

Checks every `evidence()` quote on the IC3 change pages against the text layer of the
official FBI IC3 reports.

## Why

`AGENTS.md` (comparative analysis protocol, section 6) requires that every published quote
be exact and carry the page it is printed on, and that absence claims rest on a searchable
copy of the document. This script is the mechanical half of that rule: it downloads the
official PDFs, extracts the text of every page, and confirms each quote is an exact
substring of the page the corpus cites.

It also prints which pages have no text layer. A page with no text layer is a page a
keyword search would silently skip, so that count is the thing to read before trusting any
absence claim. It also lists pages with almost no text (for example an image cover whose only text
is the running footer), because a title printed in an image cannot be found by a text search.

## Running it

Needs Python 3 and pypdf:

```
pip install pypdf
python scripts/verify-quotes/verify_ic3_quotes.py
```

PDFs are cached in `.pdf-cache/` at the repo root, which is git-ignored. The PDFs are not
committed: `AGENTS.md` says to link out to the official PDFs and not host them.

Exit code is 0 when every quote matches and 1 when any quote does not.

## Quotes that are not in the text layer

Text printed inside an image, such as the '33% Increase in Losses from 2023' graphic on 2024 p. 4, is not in the PDF text layer, so no text search can match it. Those quotes use `imageEvidence()` in `src/content/sample.ts`. The script lists them and does not match them. A person checks each one on the rendered page and records that in the finding's reviewer note.

Table extractions (`tableEvidence()`) and chart labels (`chartEvidence()`) are in the text layer and are matched like any other quote.

## What it covers

Only the IC3 change pages, because those are the ones whose sources are PDFs with page
numbers:

| Change page | Previous edition | Current edition |
|---|---|---|
| `/series/fbi-ic3/2024/` | 2023 | 2024 |
| `/series/fbi-ic3/2025/` | 2024 | 2025 |

The CISA pages cite web pages by heading rather than by page, so they are skipped, and the
ODNI page quotes were checked against the dni.gov and Senate Select Committee copies when
that page was built (see `docs/reviews/odni-ata-2026-review.md`).

## A note on whitespace

A PDF text layer carries the column padding of the printed table, so a table row comes out
as `Ransomware    3,156    2,825    2,385`. The quotes in the corpus use single spaces.
Both sides are collapsed to single spaces before comparing, so the comparison is on the
words, numbers and punctuation, which is what the quote is.
