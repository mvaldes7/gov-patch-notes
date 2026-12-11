# Review: ODNI Annual Threat Assessment 2025 to 2026

Internal review output for the change page at `/series/odni-ata/2026/` (roadmap V6-3, V6-6).
The published page carries the findings; this file carries the work behind them.

Status: the page is **reviewed** as of Mike's card-by-card review (Dec 10-11, 2026): 33 cards, 30
approved, 3 flagged and resolved (changed-5, added-4 and dropped-3). No tracker reading is published and
none is drafted; each reading needs Mike's own approval later. The three remaining absence claims were
re-searched for synonyms in the review and are listed below.

## What was reviewed

| Edition | Source | Pages | Information cutoff |
|---|---|---|---|
| 2025 | `https://archive.dni.gov/files/ODNI/documents/assessments/ATA-2025-Unclassified-Report.pdf` (ODNI) | 31 | 18 March 2025 |
| 2026 | `https://www.dni.gov/files/ODNI/documents/assessments/ATA-2026-Unclassified-Report.pdf` (ODNI), copy at the Senate Select Committee on Intelligence | 34 | 14 March 2026 |

Both documents were read page by page, not sampled: introductions, forewords, every section and
subsection, tables of contents, and the footnotes and attribution that affect an assessment. The
text layer of each PDF was extracted to a page-marked text file, and every quote published on the
page was checked as an exact substring against that text, so the page number in the corpus is the
page the quote is printed on. Where the PDF's text layer breaks a word across a line, the quote on
the page carries the clean word.

The two editions were compared topic by topic, not line by line. The 2025 edition is organized by
actor (nonstate transnational criminals and terrorists, then major state actors, then adversarial
cooperation). The 2026 edition is organized by region and domain (Homeland, Technological
challenges, Diverse threat vectors, Regional challenges). Topics were matched semantically across
those headings: China, Russia, Iran and North Korea appear in both, but as country profiles in one
and as regional sections in the other, and cyber, AI, quantum computing, migration and arms control
move between levels.

## What the comparison found

32 findings in total: 27 substantive (17 changed, 7 added, 3 dropped) and 5 structural.

After the review, two findings moved: added-4 (North Korea's foreign currency revenue) is now changed-21, because both editions cover the topic, and dropped-3 (China's economic espionage) is now changed-22, because the 2026 report keeps a general cyber espionage statement on page 21. The changed-5 quote now carries the full 2026 sentence, and the finding records that the core judgment is consistent across editions.

| Result | Count | Findings |
|---|---|---|
| Changed | 17 | China's AI position; the synthetic opioid death toll; fentanyl precursor supply after the October 2025 agreement; migration encounters and surge risk; the most likely domestic attack scenario; China and Russia in space; adversary cooperation and its limits; the timing judgment on Taiwan; the Arctic as a region; Russia's intent in Ukraine; Iran's weapons status after Operation Epic Fury; Iran's cyber intent; North Korea's cyber revenue and insider access; ransomware pace; counterspace and escalation risk; North Korea's foreign currency revenue; China's economic espionage (narrowed) |
| Added | 7 | Quantum computing and the CRQC threat; the 16,000-missile projection; al-Qaida and ISIS membership estimates; the scale of global armed conflict; proliferation to states without WMD; Russia's arms control behavior; the Golden Dome and adversaries' reading of U.S. missile defense plans |
| Dropped, pending review | 3 | The COVID-19 origins assessment; malign influence activities as a per-actor assessment; China's biotechnology and genetic data posture |
| Structural | 5 | The report is organized by region and domain; cyber is one section instead of four; AI and quantum move out of the China profile; migration becomes its own subsection; arms control gets its own subsection |

The three executive-summary items rank the Taiwan timing judgment, Iran's weapons status after
Operation Epic Fury, and the reframing of adversary cooperation, in that order of significance to a
reader. The structural findings are listed apart from them and are never ranked in the summary.

## Absence claims, and how they were checked

Keyword absence alone cannot establish a removal, so each absence claim below records where and how
the 2026 document was searched. The three remaining claims stay open until a person confirms them as removals. The fourth, China's economic espionage, is now changed-22 (see below).

| Claim | How the 2026 edition was searched | Where a related point survives |
|---|---|---|
| The COVID-19 origins assessment | All 34 pages, for COVID, coronavirus, pandemic, vaccine, Wuhan, biosecurity, laboratory, disease, pathogen, origin | COVID appears once, on page 26, describing Europe's COVID-era fiscal policies. Page 19 keeps a general point about dual-use biotechnology |
| Malign influence activities per actor | All 34 pages, for malign, malign influence, influence activities, influence operations, disinformation, information operations, propaganda, social media | Influence operations appear once, on page 27, inside a list of Russia's gray zone tools. Propaganda appears in the terrorism discussion |
| China's economic espionage (now changed-22) | First search of the dni.gov copy: espionage appeared only as foreign intelligence. That note was wrong: page 21 has no text layer in the dni.gov PDF, so the search skipped it. Re-checked on the Senate Select Committee copy, which has a text layer | Page 21 says China has shown its ability to compromise U.S. infrastructure through formidable cyber capabilities for both espionage and strategic advantage in the event of a conflict. The 2025 intellectual property and 80 percent specifics have no match in the 2026 text |
| China's biotechnology and genetic data | All 34 pages, for biotechnology, biotech, genetic data, gene bank, health data, biomanufacturing, genetic sequencing | Biotechnology appears once, on page 19, as a dual-use risk in the WMD section |

Two more absences are recorded in the coverage audit rather than published as findings, because a
topic is present in the 2026 edition but no finding has been written for it yet: Europe's
migration, integration and defense spending, and the Middle East after Operation Epic Fury. They are
marked with notes and left for review.

## Open questions for the reviewer

1. Are the three absence claims removals, relocations, or the same assessment in different words?
2. The 2025 edition assesses that Iran is not building a nuclear weapon. The 2026 edition does not
   restate that judgment, and says it is monitoring Iran's weapons-related capabilities. Is that a
   change in the report's view, or a suspension of the judgment while the topic is being monitored?
3. The 2026 edition states that Chinese leaders do not currently plan an invasion of Taiwan in 2027.
   Should the tracker publish that as a dated judgment to be revisited, and if so at what point?
4. Should the sections the 2026 edition adds without a 2025 counterpart (Europe, Africa, India and
   Pakistan, Latin America) be in scope for the v1 series, or held back like X-3?
5. Two figures cannot be compared without more detail: the 16,000-missile projection does not say
   which systems are counted, and the 42 Russian icebreakers are given without a fleet definition.
   Does the reviewer want these left as they are, with the caveat on the page?

## Pages without a text layer

The dni.gov 2026 PDF has no text layer on pages 1, 21, 24, 29, 32 and 34 (reported in Mike's review). The
first absence searches used that text layer and silently skipped those pages. After the review, the dropped
claims were re-checked against the Senate Select Committee copy, which has a text layer on pages 2 to 33
(page 1 is the cover and page 34 the back cover, both graphics). The re-check found no new matches for the
COVID-19, malign influence and biotechnology claims. The rule is now in `AGENTS.md`: search a copy with a full
text layer or OCR, and record which pages were searchable. The 2026 quote on page 24 (North Korea revenue)
is cited to the Senate copy.

## What is not here

- No tracker reading is drafted or published. The impacts and risks card still shows the report's own
  words only.
- No deploy. The site is unchanged until Mike's own OK for a production deploy, one deploy per OK.
- The IC3 and CISA Year in Review comparisons have not been rebuilt with this protocol; only the ATA
  pair has.
