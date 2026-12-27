# Review: FBI IC3 Internet Crime Reports 2024 to 2025

Internal review output for the IC3 2025 change page at `/series/fbi-ic3/2025/` (roadmap V1-2, M2-2).
The published page carries the findings; this file carries the work behind them.

**Status: Reviewed** (Mike's human review, Dec 27, 2026; see "Mike's human review (Dec 27, 2026)" at the end of this file). Every finding is `findingStatus: "reviewed"` and all 49 coverage rows are `reviewed: true`. Both official PDFs (2024: 47 PDF pages; 2025: 66 PDF pages) have full text layers with zero empty pages. In the draft review pass, findings, quotes, and numbers were verified against the extracted PDF text, including corrections to the `pdftotext` table-row alignment trap described in C-01. No Our Take is drafted or approved, and no topic is classified as dropped. The sections below record the draft history before that review. Marking the page reviewed does not authorize a deployment; every deploy needs Mike's own OK.

## Sources and review limits

| Edition | Official source | Length | Text layer check |
|---|---|---:|---|
| 2024 | [2024 IC3 Annual Report](https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf) | 47 PDF pages | 47 of 47 pages returned text (0 empty) |
| 2025 | [2025 IC3 Annual Report](https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf) | 66 PDF pages | 66 of 66 pages returned text (0 empty) |

Both PDFs loaded from the official IC3 report URLs. The comparison covers introductions, summary
statistics, crime-type and loss tables, cyber-enabled fraud and cyber-threat sections, recovery and
positive-impact reporting, age-group and elder-fraud material, AI, cryptocurrency, definitions, data
notes, and the publication lists.

This is a topic-level comparison, not a row-by-row re-audit of every state and country, every
crime-type-by-age cell, every success story, or every PSA and industry alert. Those items are marked
open in the coverage audit rather than presumed unchanged. The source URLs are confirmed, and the
IC3 publication dates are recorded: the 2023 report was released March 6, 2024, the 2024 report
April 23, 2025, and the 2025 report April 6, 2026 (C-04). The CISA Year in Review 2024 and 2025
publication dates are also recorded: 2024 released December 16, 2024, and 2025 released
February 11, 2026 (CISA press releases), so roadmap L-2 is done.

IC3 describes these statistics as complaint-based data. Its 2025 appendix says descriptive data can
evolve with investigation or analysis, some complainants may file more than once, and age-range
tables exclude complaints without reported age information (2025 p. 62; 2024 p. 44). The figures below
are reported IC3 complaints and losses, not a census of crime or a measure of real-world prevalence.

## Verification note on `pdftotext` table alignment

Multi-column crime-type tables in both IC3 PDFs produce vertically shifted rows under plain
`pdftotext` extraction (for example, `Lottery/Sweepstakes/Inheritance` wraps onto two lines on 2024
p. 9, and the columns after `Other` shift vertically on 2024 p. 18 and 2025 p. 25). All table counts
cited below were checked against the PDF row alignment rather than raw horizontal text proximity.
This also matches the PR #18 correction in `origin/main` (`src/content/sample.ts`, `ic3DraftPage`
`changed-2`), which now uses `3,156` (2024 p. 18) and `$12,473,156` (2024 p. 10).

## Candidate executive highlights

1. **Reported complaints and losses both rise in 2025:** IC3 reports 1,008,597 complaints and $20.877
   billion in losses, following 859,532 complaints and $16.6 billion in 2024 (F-01).
2. **Cryptocurrency-related reports grow, including the investment-fraud subset:** the 2025 report
   states 21% more cryptocurrency-reference complaints and 22% more losses overall, and 48% more
   cryptocurrency-investment complaints and 25% more losses (F-07, F-08).
3. **The 60+ group reports substantially more complaints and losses:** the elder-fraud section gives
   201,266 complaints and $7.748 billion in losses for 2025, with reported increases of 37% and 59%
   (F-06).

These are provisional significance rankings, not claims about actual crime rates or causation. The
candidate highlights need Mike's review.

## Detailed findings

Summary counts: **14 substantive findings** (F-01 to F-13, F-15), **1 structural/operational reporting
comparison** (F-14), and **5 distinct structural/scope observations** (S-01 to S-05; prior S-06 merged
into F-04 to avoid duplicate topic coverage).

### F-01 — Overall complaints and reported losses

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Overall reported crime / `scale`.
- **Finding:** The 2024 report records 859,532 complaints and $16.6 billion in losses. The 2025 report
  records 1,008,597 complaints and $20.877 billion in losses, and states losses increased 26% from
  2024. The complaint count and reported losses are IC3 report totals; they do not establish the
  prevalence or severity of crime outside the reporting system.
- **Evidence:** 2024 p. 4: “complaints totaled 859,532, with losses of $16.6 billion”; 2025 p. 6:
  “1,008,597 complaints; $20.877 billion in losses; 26% increase in losses from 2024”.
- **Numeric note:** Unit = IC3 complaints and nominal USD reported losses; time window = calendar year;
  self-reported, complaint-based data.
- **Question:** How should the page distinguish report totals from changes in underlying criminal
  activity, given IC3's data limitations?

### F-02 — Investment fraud

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Investment fraud / `scale`.
- **Finding:** Investment-fraud losses rise from $6,570,639,864 in 2024 to $8,648,617,756 in 2025;
  complaints rise from 47,919 to 72,984. The 2025 report says investment-related fraud was again the
  largest component of reported losses. The 2024 table also ranks Investment first by reported losses.
- **Evidence:** 2024 p. 9: “Investment 47,919”; p. 10: “Investment $6,570,639,864”; 2025 p. 7:
  “Investment 72,984”; p. 8: “Investment $8,648,617,756”; 2025 p. 3: “Investment-related fraud was
  once again the largest component of these losses”.
- **Numeric note:** Unit = IC3 complaints and nominal USD adjusted losses; single crime-type
  classification (each complaint has one crime type). Keep distinct from the cryptocurrency-investment
  subset (F-08).
- **Question:** Should the page include the complaint count as well as losses?

### F-03 — Business email compromise

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Business email compromise / `scale`.
- **Finding:** BEC complaints rise from 21,442 in 2024 to 24,768 in 2025; reported losses rise from
  $2,770,151,146 to $3,046,598,558. The 2025 report continues to identify BEC among the largest
  reported loss categories.
- **Evidence:** 2024 p. 9: “Business Email Compromise 21,442”; p. 10: “Business Email Compromise
  $2,770,151,146”; 2025 p. 7: “Business Email Compromise 24,768”; p. 8: “Business Email Compromise
  $3,046,598,558”.
- **Numeric note:** Unit = IC3 complaints and nominal USD adjusted losses; not a per-victim measure.
  The 2025 appendix notes BEC counts may include complaints filed by someone aged 60+ on behalf of a
  business (p. 62).

### F-04 — Tech/customer support fraud

- **Classification:** Substantive (`changed`) — also records the table-label expansion (prior S-06
  merged here to avoid duplicate topic entries).
- **Canonical topic / dimension:** Tech/customer support fraud / `scale` (with vocabulary note).
- **Finding:** The 2025 report's Tech/Customer Support category has 47,794 complaints and
  $2,134,675,818 in reported losses, compared with 36,002 complaints and $1,464,755,976 in the 2024
  report's Tech Support table row. The table label is expanded in 2025, though 2024 prose already uses
  “Tech/Customer Support” on p. 14 (call-center fraud), and both editions' definitions refer to a
  subject posing as technical or customer support/service.
- **Evidence:** 2024 p. 9: “Tech Support 36,002”; p. 10: “Tech Support $1,464,755,976”; p. 14: “Two
  categories of call center fraud reported to the IC3 are Tech/Customer Support and Government
  Impersonation”; 2025 p. 7: “Tech/Customer Support 47,794”; p. 8: “Tech/Customer Support
  $2,134,675,818”; definitions 2024 p. 43 and 2025 p. 60.
- **Numeric note:** Unit = IC3 complaints and nominal USD adjusted losses; calendar year.
- **Question:** Confirm the table-label expansion does not reflect a revised coding rule before
  presenting it as a directly comparable series.

### F-05 — Call-center fraud

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Call-center fraud / `scale`.
- **Finding:** The 2024 report describes call-center fraud through the Tech/Customer Support and
  Government Impersonation categories and reports 53,369 complaints and $1.9 billion in losses. The
  2025 report says those two categories received more than 80,000 complaints and more than $2.9
  billion in losses. Both reports identify the same two categories as call-center fraud.
- **Evidence:** 2024 p. 11: “53,369 complaints; $1.9 billion in losses”; p. 14: “Two categories of
  call center fraud reported to the IC3 are Tech/Customer Support and Government Impersonation”;
  2025 p. 21: “In 2025, the number of complaints totaled more than 80,000, with losses exceeding
  $2.9 billion” and names the same categories.
- **Numeric note:** 2025 values are rounded and phrased as “more than” / “exceeding”; do not replace
  them with derived sums from individual category tables.

### F-06 — Complainants aged 60+

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Complainants aged 60+ / `scale`.
- **Finding:** The 2024 elder-fraud section reports 147,127 complaints and $4.885 billion in losses
  for complainants aged 60+. The 2025 report reports 201,266 complaints and $7.748 billion, and states
  increases of 37% and 59%, respectively. This group was covered in both editions; the 2025 report
  retains a dedicated section.
- **Evidence:** 2024 p. 27: “147,127 Complaints” and “$4.885 Billion in Losses”; 2025 p. 44: “201,266
  Complaints”, “$7.748 Billion in Losses”, “37% FROM 2024”, and “59% FROM 2024”.
- **Numeric note:** Age-range tables exclude complaints without reported age information (2025 p. 62).
  Keep the 60+ cohort distinct from all-complainant age bands and from the narrower FFKC elder-fraud
  subset.

### F-07 — Complaints involving cryptocurrency

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Cryptocurrency descriptor / `scale`.
- **Finding:** The broad cryptocurrency-reference measure rises from 149,686 complaints and
  $9,322,335,911 in 2024 to 181,565 complaints and $11.366 billion in 2025. The 2025 report states
  the increases as 21% in complaints and 22% in losses. Both reports describe cryptocurrency as a
  descriptor/reference attached to complaints, not a mutually exclusive crime type.
- **Evidence:** 2024 pp. 9–10: “Cryptocurrency 149,686” and “Cryptocurrency $9,322,335,911”; 2025
  p. 52: “181,565 Complaints”, “$11.366 Billion in Losses”, “21% FROM 2024”, and “22% FROM 2024”;
  2025 p. 61 defines the descriptor as information containing “some reference to virtual currency”.
- **Numeric note:** Descriptor total overlaps crime-type rows; do not add to crime-type totals or
  combine with F-08.

### F-08 — Cryptocurrency investment fraud

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Cryptocurrency investment fraud / `scale`.
- **Finding:** The dedicated cryptocurrency-investment figures rise from 41,557 complaints and $5.8
  billion in reported losses in 2024 to 61,559 complaints and $7.228 billion in 2025. The 2025 report
  states increases of 48% and 25%, respectively.
- **Evidence:** 2024 p. 36: “41,557 Complaints; $5.8 Billion in Losses”; 2025 p. 53: “61,559
  Complaints; $7.228 billion”, “48% Increase in Complaints from 2024”, and “25% Increase in Losses
  from 2024”.
- **Numeric note:** Subset of cryptocurrency-referencing complaints; keep separate from F-07.

### F-09 — Ransomware

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Ransomware / `scale`.
- **Finding:** The 2025 report lists 3,611 ransomware complaints and $32,320,105 in reported losses,
  compared with 3,156 complaints and $12,473,156 in 2024 (consistent across 2024 p. 9, 2024 p. 18,
  and 2025 p. 25 once table rows are properly aligned; see C-01). Both reports caution that ransomware
  loss figures omit indirect costs and may be artificially low.
- **Evidence:** 2024 p. 9 and p. 18: Ransomware row = `3,156`; p. 10: “Ransomware * $12,473,156”;
  2025 p. 7: “Ransomware 3,611”; p. 8: “Ransomware $32,320,105”; 2025 p. 14: “more than 3,600
  complaints” and “losses exceeding $32 million”.
- **Numeric note:** Adjusted losses exclude indirect costs (lost business, time, wages, files,
  equipment, third-party remediation) and direct FBI field-office reporting (2024 p. 10; 2025 p. 62).

### F-10 — Extortion

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Extortion / `scale`.
- **Finding:** Extortion complaints rise from 86,415 in 2024 to 89,129 in 2025, while reported losses
  fall from $143,185,736 to $122,499,133.
- **Evidence:** 2024 p. 9: “Extortion 86,415”; p. 10: “Extortion $143,185,736”; 2025 p. 7:
  “Extortion 89,129”; p. 8: “Extortion $122,499,133”.
- **Numeric note:** Present count and loss movements separately; do not infer changes in typical loss
  or underlying incidence.

### F-11 — Personal data breach

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Personal data breach / `scale`.
- **Finding:** Personal Data Breach complaints rise from 64,882 in 2024 to 67,456 in 2025, while
  reported losses fall modestly from $1,453,296,303 to **$1,314,923,988**. _(Correction: an earlier
  draft misread the adjacent `Other` row of `$512,146,819` from `pdftotext` as Personal Data Breach.)_
  The reports separately list “Data Breach” (`$435,240,992` in 2025); keep these crime types distinct.
- **Evidence:** 2024 p. 9: “Personal Data Breach 64,882”; p. 10: “Personal Data Breach
  $1,453,296,303”; 2025 p. 7: “Personal Data Breach 67,456”; p. 8 (verified via `pypdf`):
  “Personal Data Breach $1,314,923,988”.
- **Question:** Verify category definitions and any adjustment changes before treating the loss
  movement as a direct change in impact.

### F-12 — Phishing and spoofing

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Phishing and spoofing / `scale`.
- **Finding:** Phishing/Spoofing complaints are close in count: 193,407 in 2024 and 191,561 in 2025.
  Reported losses rise from $70,013,036 to $215,843,126.
- **Evidence:** 2024 p. 9: “Phishing/Spoofing 193,407”; p. 10: “Phishing/Spoofing $70,013,036”; 2025
  p. 7: “Phishing/Spoofing 191,561”; p. 8: “Phishing/Spoofing $215,843,126”.
- **Question:** How should this count/loss divergence be described without implying a change in
  phishing prevalence or average victim loss?

### F-13 — Non-payment / non-delivery

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Non-payment / non-delivery / `scale`.
- **Finding:** Non-Payment/Non-Delivery complaints rise from 49,572 in 2024 to 56,478 in 2025, while
  reported losses fall from $785,436,888 to $503,373,587.
- **Evidence:** 2024 p. 9: “Non-Payment/Non-Delivery 49,572”; p. 10: “Non-Payment/Non-Delivery
  $785,436,888”; 2025 p. 7: “Non-Payment/Non-Delivery 56,478”; p. 8: “Non-Payment/Non-Delivery
  $503,373,587”.
- **Question:** Confirm the category's coding and loss methodology remained comparable before drawing
  a conclusion from the opposite movement.

### F-14 — Financial Fraud Kill Chain activity

- **Classification:** Structural / operational reporting change (`structural`, `category: "scope"`);
  some measures are not directly comparable.
- **Canonical topic / dimension:** Recovery Asset Team / FFKC / `policy`, `scale`.
- **Finding:** The 2024 report describes 3,020 FFKC complaints, $848.4 million in attempted theft,
  domestic and international frozen amounts of $469.1 million and $92.5 million, and a 66% success
  rate. The 2025 report describes 3,900 incidents, $1,163,919,846 attempted theft, $679,013,183 frozen,
  and a 58% success rate. It also describes extending domestic requests beyond the initial recipient
  bank to “second hop” transactions, and a rise in Tech Support and Account Takeover initiations.
- **Evidence:** 2024 p. 13: “3,020 Complaints”, “$848.4 Million”, “66% Success Rate”; 2025 p. 17:
  “3,900 Incidents”, “$1,163,919,846 Attempted Theft”, “$679,013,183 Frozen”, “58% Success Rate”, and
  description of “second hop” transactions.
- **Reviewer note:** The report changes the count label from “complaints” to “incidents” and describes
  a process expansion. Do not present the rate or volume as a clean like-for-like performance trend
  without confirming definitions and denominators.

### F-15 — Operation Level Up

- **Classification:** Substantive (`changed`).
- **Canonical topic / dimension:** Operation Level Up / `policy`, `scale`.
- **Finding:** The 2024 report says Operation Level Up notified 4,323 cryptocurrency-investment-fraud
  victims, 76% of whom were unaware they were being scammed, with estimated savings of $285,639,989
  and 42 referrals for suicide intervention. The 2025 report lists 3,780 victims notified, 78%
  unaware, estimated savings of $225,871,319, and 38 referrals. It separately reports cumulative
  totals since launch (January 2024) of more than 8,000 victims notified and $500 million in savings.
- **Evidence:** 2024 p. 14: “4,323 victims”, “76%”, “$285,639,989”, and “42 victims”; 2025 p. 20:
  “3,780 victims”, “78%”, “$225,871,319”, and “38 victims”; same page says “Since its launch” the
  operation surpassed 8,000 victims and $500 million in savings.
- **Question:** Clearly distinguish annual figures from 2025 cumulative figures. Keep the report's
  “estimated” savings label and do not infer that a lower annual figure means the operation became
  less effective.

## Structural and scope findings

| ID | Classification | Observation and evidence | Reviewer note |
|---|---|---|---|
| S-01 | Structural / reporting scope (`structure`) | The 2025 report adds a dedicated **Artificial Intelligence (AI) Used in Cybercrime** section and an “AI Related” descriptor, reporting 22,364 complaints and $893,346,472 in losses (2025 pp. 39–42). The 2024 report already discussed generative AI in public-service announcements (2024 pp. 45–46). | The standalone section and descriptor are new reporting structure, not proof that AI-enabled crime began in 2025. The existing `origin/main` draft (`ic3DraftPage`, `added-1`) currently labels this as `added`; reclassify as `structural` before finalizing. |
| S-02 | Structural / population scope (`scope`) | The 2025 report adds a standalone section for complainants 17 or younger, with 13,168 complaints and $12,988,892 losses (2025 pp. 34–38). The 2024 report already has an Under 20 age band and a Crimes Against Children crime type (2024 pp. 8–9). | The 2025 17-and-younger cohort is not directly comparable with the 2024 Under 20 age band. Do not call this population or harm newly present. |
| S-03 | Structural / metric scope (`scope`) | The 2024 report presents a cyber-threat aggregate of 263,455 complaints, $1.571 billion in losses, and 4,878 critical-infrastructure complaints (p. 12). The 2025 report presents a cyber-threat distribution and more ransomware/critical-infrastructure analysis, including 63 new variants identified (pp. 13–16). | Do not compare the 2024 aggregate with 2025 chart percentages or variant counts as if they were the same measure. |
| S-04 | Structural / scope (`structure`) | The 2024 report lists its “Top Five Ransomware Variants by IC3 Complaints” on p. 12. The 2025 report lists the “Top 10 Reported Variants” and the sectors most impacted on p. 14. | Ranking size and sector framing differ. A change in the listed variants does not by itself establish a change in the threat to critical infrastructure. |
| S-05 | Structural / publication format (`structure`) | The 2024 report lists PSAs and educational materials (pp. 45–47); the 2025 report lists PSAs and adds a distinct Industry Alerts appendix (pp. 63–66). | This is a change in report contents. The individual publication entries were not compared and should not be summarized as a change in threat assessment. |

_(Prior observation S-06 on the Tech Support → Tech/Customer Support label change was merged into
F-04 to avoid duplicate topic entries under `validateProtocolPage`.)_

## Source callouts and questions

### C-01 — Resolved: 2024 ransomware table alignment (no 3,156 vs. 2,705 conflict)

An earlier pass flagged a conflict between 2024 p. 9 (`2,705`) and the three-year tables (`3,156`).
Direct inspection shows **no conflict between the tables**: `pdftotext` shifts the right-hand table
column vertically because `Lottery/Sweepstakes/Inheritance` wraps onto two lines on 2024 p. 9, and
similarly shifts columns after `Other` on 2024 p. 18 and 2025 p. 25.

| Crime type (aligned) | 2024 p. 9 | 2024 p. 18 (2024 / 2023 / 2022) | 2025 p. 25 (2025 / 2024 / 2023) |
|---|---:|---|---|
| Overpayment | 2,705 | 2,705 / 4,144 / 6,183 | 2,194 / 2,705 / 4,144 |
| Ransomware | 3,156 | 3,156 / 2,825 / 2,385 | 3,611 / 3,156 / 2,825 |

The **only** remaining discrepancy is between the 2024 introduction's prose statement that
ransomware complaints were “rising 9% from 2023” (2024 p. 3) and the table ratio `3,156 / 2,825`
(+11.7%). The existing `origin/main` draft (`src/content/sample.ts`, `ic3DraftPage` `changed-2`)
already uses the aligned `3,156` count as of PR #18 (`5fce254`).

### C-02 — 2025 elder-fraud table inconsistencies (verified)

Two 2025 60+ tables disagree by **one complaint and $149,200** shifted between `Tech/Customer
Support` and `Threats of Violence`:

| Category | 2025 pp. 45–46 (single-year) | 2025 pp. 47–48 (three-year) | Difference |
|---|---|---|---|
| Tech/Customer Support | 21,333 / $1,040,730,043 | 21,334 / $1,040,879,243 | +1 / +$149,200 |
| Threats of Violence | 349 / $394,040 | 348 / $244,840 | −1 / −$149,200 |

These are genuine source-table discrepancies inside the 2025 PDF, not comparison findings.
**Question for Mike:** which table should be the citation baseline, and should the change page omit
this crime-specific 60+ comparison until clarified?

### C-03 — 2025 cryptocurrency and crypto-investment measures

The overall cryptocurrency descriptor and the cryptocurrency-investment subset are separate
measurements. The 2025 report reports 181,565 complaints and $11.366 billion for complaints involving
cryptocurrency (p. 52), versus 61,559 complaints and $7.228 billion for cryptocurrency investment
(p. 53). Keep both measures separate; do not add them together.

### C-04 — Publication dates

The reports loaded from their official URLs. The publication dates are recorded in the edition
source records: the 2023 report was released March 6, 2024 (IC3 notice I-031824-PSA), the 2024 report
April 23, 2025, and the 2025 report April 6, 2026 (FBI press releases). The IC3 edition `todos` are
empty. The CISA Year in Review 2024 and 2025 publication dates are also recorded: 2024 released
December 16, 2024, and 2025 released February 11, 2026 (CISA press releases), so roadmap L-2 is done.

## Topic coverage audit

“Reviewed by Mike?” is **No** for every row. `Present` means located in the searchable PDF text; it
does not mean the underlying statement has human approval.

| Topic | 2024 pages | 2025 pages | Agent-pass result | Reviewed by Mike? / open item |
|---|---:|---:|---|---|
| Overall complaints and reported losses | 3–7 | 3–6 | Changed (F-01) | No — verify quote and limits |
| Crime-type counts and losses | 9–10, 18–19 | 7–8, 25–26 | Changed for selected categories (F-02–04, F-09–13); full row inventory open | No — confirm category definitions; note C-01 prose vs. table % |
| Investment fraud | 9–10, 36 | 7–8, 11–12, 53 | Changed (F-02, F-08) | No — keep crypto subset distinct |
| Business email compromise | 9–10, 13, 18–19 | 7–8, 17, 25–26 | Changed (F-03); operational role also discussed in F-14 | No — check BEC count caveat |
| Tech/customer support | 9–10, 11, 14 | 7–8, 11–12, 17, 21, 25–26 | Changed (F-04); label expansion noted | No — confirm label/coding continuity |
| Call-center fraud | 11, 14 | 21 | Changed (F-05) | No — 2025 totals are rounded and use “more than” |
| Ransomware | 3, 9–10, 12, 15, 18–19 | 7–8, 13–16, 22, 25–26, 65–66 | Changed (F-09); variant presentation structural (S-04) | No — note 2024 p. 3 prose (9%) vs. table (+11.7%) |
| Cyber threats / critical infrastructure | 12, 15 | 13–16, 18, 22, 65–66 | Structural / metric scope (S-03) | No — aggregate definitions differ |
| Recovery Asset Team / FFKC | 13–15 | 17–18, 23 | Structural / operational metrics (F-14) | No — confirm definitions, denominator and second-hop scope |
| Operation Level Up | 14 | 3, 20 | Changed (F-15) | No — distinguish annual and cumulative figures |
| Call-center investigations and enforcement | 14 | 21 | Present in both; detailed comparison open | No — outcomes are not identical measures |
| Complainants aged 60+ | 8, 26–33 | 6, 18, 44–50 | Changed (F-06); source conflict (C-02) | No — confirm age exclusions and disputed table values |
| Complainants under 20 / 17 or younger | 8, 24–25, 42, 45 | 6, 34–38 | Added (structural cohort scope, S-02; added-2 since Dec 20, 2026) | No — Under 20 is not 17 or younger |
| AI and AI-related fraud | 45–46 | 39–42, 61 | Added (structural reporting scope, S-01; added-1 since Dec 20, 2026) | No — 2024 has AI PSAs |
| Cryptocurrency descriptor | 9–10, 35 | 52, 54–55, 61 | Changed (F-07) | No — descriptor, not a crime type |
| Cryptocurrency investment fraud | 12, 36–38 | 11–12, 20, 53–55 | Changed (F-08) | No — check category and loss comparability |
| Country/state geography | 16–23, 32–33, 39–40 | 24, 27–31, 37–38, 49–50, 56–57 | Present in both; detailed comparison open | No — rankings, denominators, and tables not reconciled |
| Definitions and data limitations | 41–44 | 58–62 | Methodology continuity with additions | No — verify all relevant language and category changes |
| PSAs, educational materials, and industry alerts | 45–47 | 63–66 | Added (structural publication scope, S-05; added-4 since Dec 20, 2026) | No — no item-by-item comparison |

## Questions and handoff

1. Keep the aligned 2024 ransomware count (`3,156`, already fixed in PR #18) when rebuilding
   `ic3DraftPage` in `src/content/sample.ts`, and note the 2024 p. 3 prose (9%) vs. table (+11.7%)
   discrepancy.
2. Resolve the 2025 elder-fraud `Tech/Customer Support` / `Threats of Violence` single-complaint
   ($149,200) shift between pp. 45–46 and pp. 47–48 (C-02).
3. Confirm whether the 2024 and 2025 Tech Support / Tech/Customer Support table labels use the same
   coding scope.
4. Reclassify the AI section and 17-or-younger section as structural/scope changes in
   `src/content/sample.ts` rather than `added` findings.
5. Complete any in-scope review of geography, full crime-type tables, PSAs, industry alerts, and
   positive-impact case examples.
6. The IC3 reports' publication dates are recorded (C-04): the 2023 report was released March 6, 2024,
   the 2024 report April 23, 2025, and the 2025 report April 6, 2026. The CISA Year in Review 2024 and
   2025 publication dates are recorded too (December 16, 2024, and February 11, 2026), so roadmap L-2 is done.
7. Mike to verify all quotations, page references, measurement comparability, and the three
   provisional highlights. No tracker reading is included here.

## QA cleanup of the IC3 2023-2025 drafts (Dec 19, 2026)

QA Release Bot reviewed the IC3 2023-2024 and 2024-2025 drafts on Dec 19, 2026, and Mike approved the
cleanup PR with three product decisions (card `t113s691`, relayed by Product Lead). Mike, verbatim:
"Add a structural finding in IC3 2024-2025 for the new 2025 Charity crime type and Crimes Against Children moving to a descriptor, plus coverage rows";
"Keep the disputed 2025 elder-fraud sub-table cells (C-02) out of quotes and keep the caveat on headline totals";
"Lead with the 2024 FBI prose figures (9% ransomware, 66% crypto) and keep 11.7%* and 145%* as starred calculation notes";
"Have Builder open the IC3 2023-2025 QA cleanup PR now with these decisions".
The page stays `reviewStatus: "draft"`, every coverage row stays `reviewed: false`, and no Our Take is drafted. The page keeps the default quote layout (`quoteLayout: "rows"` stays on IC3 2023-2024 only) and its Artificial intelligence topic tag.

Changes on this page:

- MEDIUM 1: the coverage rows "Call-center investigations and enforcement" and "Country/state geography" were marked `not-found` although both topics are present in both editions. The first is now `changed` and linked to changed-6: the 2024 report gives over 215 arrests through 11 joint operations (p. 14), and the 2025 report gives approximately 175 arrests through 13 joint operations in 2025 (p. 21); the outcomes and time windows are not identical measures. The second is now `changed`: the printed top-10 state leaders differ (2024 p. 17: California 96,265, Texas 62,347; 2025 p. 27: California 116,414, Texas 97,912), and the remaining tables were not reconciled entry by entry.
- MEDIUM 2 and Mike's decision 1: the coverage audit is expanded to the 2023-2024 standard. New rows: the structural taxonomy row for changed-21, Charity, Crimes against children, Cyber-enabled fraud aggregate (2024 p. 11; 2025 pp. 9-12), Positive impacts (2024 pp. 14-15; 2025 pp. 19-23), Crime types by age groups (2024 pp. 24-25; 2025 pp. 32-33), Top 10 states (2024 p. 17; 2025 p. 27, under Complaints by State), and the 17 crime types that had no row: Confidence and romance fraud, Credit card and check fraud, Employment fraud, Government impersonation, Identity theft, Data breach, Real estate fraud, Advanced fee fraud, Lottery, sweepstakes and inheritance, Harassment and stalking, Overpayment, SIM swap, Malware, Botnet, Threats of violence, Intellectual property, copyright and counterfeit, and Other crime types. Each crime-type row gives the 2024 and 2025 complaint and loss figures from the tables, checked against the PDFs.
- Mike's decision 1: new structural finding **changed-21**, "Charity is a crime type in 2025, and Crimes Against Children is listed as a descriptor". Evidence: 2024 p. 9 "Crimes Against Children 4,472", p. 10 "Crimes Against Children $519,424", p. 42 the 2024 crime-type definition; 2025 p. 7 "Charity 662", p. 8 "Charity $7,907,609", p. 25 "Charity 662 * *", "Crimes Against Children * 4,472 2,361" and the footnote "* Crime Type or Descriptor was not captured in these years.", p. 59 the Charity definition, p. 61 the Crimes Against Children descriptor definition. The 2025 descriptor rows on pp. 7 and 8 (Crimes Against Children: 7,239 complaints; $6,694,350 in losses) wrap the label around the figure, so they are described in the assessment rather than quoted. Absence check: all 47 pages of the 2024 report and all 34 pages of the 2023 report were searched for "charity". Not found by text match: charity on any page of either report. The word "charity" appears on 17 pages of the 2025 report; p. 63 also has "Charitable" in a PSA title. The page now has 21 findings: 14 substantive and 7 structural.
- MEDIUM 3: internal draft and workflow notes were moved out of the user-facing `significance` of changed-5 (S-06 merge), changed-7 and changed-9 (provisional highlights), changed-11 (pdftotext draft error) and changed-16 (V6 reclassification) into each finding's `reviewerNote`, and the significance fields now carry reader-facing text.
- MEDIUM 4: the calculated figures +11.7% (changed-2 reviewer note and Ransomware coverage row) and $149,200 (changed-7 reviewer note and 60+ coverage row) now carry the asterisk and the footnote "* Our calculation from the printed figures; the report does not state it."
- MEDIUM 5: changed-16 `previousAssessment` no longer says the 2024 report "does not have" an AI section or descriptor; it says an AI section or an AI descriptor was not found by text match in the 2024 report. Absence check, recorded in the changed-16 reviewer note: all 47 pages of the 2024 report were searched for "artificial intelligence", "generative" and "AI" as a whole word. Not found by text match: an AI section or an AI descriptor. The only hits are two PSA titles in Appendix D, pp. 45 and 46.
- LOW 7: the 13 imperative `question` fields (changed-5, -6, -8 to -11, -13 to -15, -17 to -20) are rewritten as neutral questions.
- LOW 10: coverage rows "IC3's role and core functions" (2024 pp. 5-6; 2025 p. 5, one combined contents entry) and "Appendix F: IC3 QR codes" (2025 p. 66) are added, both `structural`. Absence check for the QR-code appendix: all 47 pages of the 2024 report were searched for "QR"; the only hit is a cryptocurrency chart label on p. 36.
- Mike's decision 2: the disputed C-02 sub-table cells stay out of the quotes; changed-7 quotes only the headline 60+ panels (2024 p. 27; 2025 p. 44). The caveat about the C-02 discrepancy stays in the changed-7 numeric note, reviewer note and coverage row.
- Mike's decision 3: the changed-2 reviewer note and the Ransomware coverage row lead with the 2024 p. 3 prose figure (9%) and keep +11.7%* as a starred calculation note.

Text-layer note: the 2025 PDF pages 43 and 51 are section divider images ("2025 Elder Fraud" and "2025 Cryptocurrency Fraud"); their only text is the running header. They carry no findings or table data.

The coverage audit now has 49 rows, none reviewed. Quote check, re-run on Dec 19, 2026 with `scripts/verify-quotes/verify_ic3_quotes.py`: 159 quotes across both IC3 pages match their cited pages, and one image-text quote is listed for a person to check.

## Added reclassification and public reviewer-note cleanup (Dec 20, 2026)

Mike approved this cleanup on Dec 20, 2026, relayed by Product Lead (`t116u`). Mike, verbatim: "yes".
The page stays `reviewStatus: "draft"`, every coverage row stays `reviewed: false`, and no Our Take is
drafted. The page keeps the default quote layout (`quoteLayout: "rows"` stays on IC3 2023-2024 only) and
its Artificial intelligence topic tag. V1-2 and M2-2 stay In review, draft pending Mike's human review
and Our Takes.

### Four new 2025 report additions moved from Changed to Added

On Dec 12, 2026 the AI section was reclassified from `added-1` to structural `changed-16`, and handoff
question 4 above asked for the AI and 17-or-younger sections to be structural/scope changes rather than
`added` findings. On Dec 20, 2026 Mike approved moving the genuinely new 2025 report additions into
Added. Each one keeps `classification: "structural"` and a neutral category, and its reviewer note says
that the report section, category or appendix is new, not the underlying crime or activity. This matches
how the CISA 2024-2025 Added findings carry a caveat that the account is new to the report, not that the
underlying program is new. Quotes are unchanged.

| Old id | New id | Finding | Why it is Added (structural) |
|---|---|---|---|
| changed-16 | added-1 | AI receives a dedicated section and descriptor in 2025 | The 2025 report adds the standalone "Artificial Intelligence (AI) Used in Cybercrime" section (pp. 39-42) and the "AI Related" descriptor. An AI section or an AI descriptor was not found by text match in the 2024 report; the recorded absence check stays in the reviewer note, including the two 2024 Appendix D generative AI PSA titles (pp. 45-46). What is new is the report section and descriptor, not AI-related crime itself. |
| changed-17 | added-2 | Minors 17 or younger receive a standalone section in 2025 | The 2025 report adds the standalone "Complainants 17 Years Old or Younger" section (pp. 34-38). The 2024 report had only an Under 20 age-group row (p. 8). What is new is the report section, not crimes against minors. |
| changed-21 | added-3 | Charity is a crime type in 2025, and Crimes Against Children is listed as a descriptor | The 2025 crime-type tables list Charity as a crime type (p. 7: 662 complaints; p. 8: $7,907,609 in losses; defined in Appendix B, p. 59). A Charity crime type was not found by text match in the 2024 report. Crimes Against Children appears in both editions and moves from a crime type in 2024 to a descriptor in 2025. What is new is the Charity crime type in the report, not charity fraud itself. |
| changed-20 | added-4 | Industry Alerts appear as a distinct appendix in 2025 | The 2025 report adds "Appendix E: Industry Alerts Published in 2025" (p. 65, continued on p. 66). The 2024 report had "Appendix E: Educational Materials Published" (p. 47) instead. What is new is the distinct appendix, not the alerts themselves. |

The four findings now sit at the end of the page's findings list, in that order, and render in the Added
section. Because the structural grouping on the page applies to the Changed section only, each Added item
shows its own "Structural change" tag.

Coverage rows updated (the coverage table does not display row notes):

- "AI and AI-related fraud": `structural` / changed-16 becomes `added` / added-1.
- "Complainants under 20 / 17 or younger": `structural` / changed-17 becomes `added` / added-2.
- "Crime-type taxonomy: Charity and Crimes Against Children" and "Charity": `structural` / changed-21 become `added` / added-3.
- "Crimes against children": stays `structural`, because Crimes Against Children is present in both editions and only its classification changes; it now links to added-3.
- "PSAs, educational materials, and industry alerts": `structural` / changed-20 becomes `added` / added-4.

The page still has 21 findings: 17 in Changed (14 substantive and 3 structural) and 4 in Added (all
structural), so 14 substantive and 7 structural overall. The coverage audit still has 49 rows, none
reviewed. The three Top changes are unchanged and still point at substantive Changed findings.

History kept here, removed from the public reviewer note: added-3 was added on Dec 19, 2026 as structural
finding changed-21. Mike: "Add a structural finding in IC3 2024-2025 for the new 2025 Charity crime type
and Crimes Against Children moving to a descriptor, plus coverage rows" (relayed by Product Lead).

### Internal workflow notes removed from public reviewer notes

`reviewerNote` renders on the page as "Reviewer note:", so internal workflow and draft notes were removed
from it. They are kept here:

- changed-1: "Provisional highlight #1 pending Mike's review."
- changed-3: "Check with Mike whether to display both counts and losses." (the note is now omitted)
- changed-4: "Preserve full category name." (the note is now omitted)
- changed-5: "Confirm coding continuity with Mike. The prior S-06 label observation is merged here to avoid duplicate topic entries."
- changed-7: "Provisional highlight #3 pending Mike's review." The C-02 caveat and the starred $149,200* calculation footnote stay.
- changed-9: "Confirm whether the page should cite the 2025 exact single-year figure or rounded panel headline." (the note is now omitted)
- changed-11: "This corrects an earlier pdftotext draft error that misread the 'Other' loss row ($512,146,819) as Personal Data Breach." The verification of the $1,314,923,988 figure stays.
- changed-16 (now added-1): "Reclassified from added-1 to structural changed-16 per AGENTS.md comparative analysis protocol section 4. Reclassifies the earlier draft's 'added' block as a structural reporting-scope change under V6 rules." The recorded 2024 absence check stays.
- changed-21 (now added-3): the Dec 19, 2026 approval sentence quoted above.

Spot-check of the other draft pages:

- IC3 2023-2024 (`/series/fbi-ic3/2024/`): changed-13's reviewer note said "A figure of 2,705 that an earlier draft used for this category belongs to the Overpayment row on the same page." That draft-history sentence was removed. No other workflow chatter was found there.
- CISA 2024-2025 (`/series/cisa-yir/2025/`): one reviewer note said "Not found in the 2024 body draft"; "body draft" is now "review text". Several CISA reviewer notes say "Human review should ..." or "Human review required." These are open review questions for a person, not workflow or draft chatter, and were left as they are.

Quote check, re-run on Dec 20, 2026 with `scripts/verify-quotes/verify_ic3_quotes.py`: 159 quotes across
both IC3 pages match their cited pages, and one image-text quote is listed for a person to check.

## Layout and copy cleanup (Dec 20, 2026)

Mike's approvals, verbatim, Dec 20, 2026, relayed by Product Lead (card `t122s755`): "Remove max-width: 40rem on .item .summary, .block-head .sub, and .group-sub (full 880px column site-wide; leave header .lede and .exec-summary as-is)"; "Use older-to-newer order on Changed, Dropped, and Top-changes cards, and let Added findings lead with the newer edition (line 1 new, line 2 prior year)"; "Have Builder open one PR now covering M1-M3, all 5 low polish items (side-by-side quotes, strip remaining internal notes, style consistency, empty Dropped copy, coverage wrapping), and the 124a8a2f deploy log".

On `/series/fbi-ic3/2025/`:

- Summaries and Top-changes cards: Changed summaries and the three Top-changes cards now read 2024 first and 2025 second. Added summaries lead with 2025 on line 1 and give the 2024 baseline on line 2 (added-4 was reordered for this). Each two-edition summary is split into one line per edition. The compact "from X in 2024 to Y in 2025" summaries (changed-3, 4, 8, 9, 10, 11, 12 and 13) are rewritten as "2024: ..." and "2025: ..." lines with the same figures.
- Side-by-side quotes: `quoteLayout: "rows"` is set on the changed findings except changed-18, and on added-1, added-2 and added-4. Findings whose quotes were stored as all 2024 quotes followed by all 2025 quotes are reordered so each row pairs the same figure (changed-2, 3, 4, 5, 7, 8, 10, 11, 12, 13, 14 and 15). changed-15 now reads: 3,020 Complaints beside 3,900 Incidents; 66% Success Rate beside 58% Success Rate; then the 2025 Attempted Theft and Frozen labels alone. changed-18 and added-3 stay stacked, because their quotes do not pair one to one.
- Empty Dropped section: now says "No dropped topics are recorded for this comparison between the 2024 and 2025 editions."
- Internal wording removed from public fields, kept here:
  - changed-1 reviewer note: "(roadmap L-2)" after the publication dates. L-2 is the roadmap item for confirming publication dates, done in PR #26.
  - changed-2 reviewer note: "(Mike, Dec 19, 2026)" after "which the FBI states in prose". Mike's Dec 19, 2026 decision: "Lead with the 2024 FBI prose figures (9% ransomware, 66% crypto) and keep 11.7%* and 145%* as starred calculation notes".
  - changed-7 numbers note: "Note C-02 internal table discrepancy for Tech/Customer Support on 2025 pp. 45–48." is now a reader-facing caveat. C-02 is the review's source callout for the 2025 elder-fraud table inconsistencies.
  - changed-7 reviewer note: "Source conflict C-02 verified" and "Mike decided on Dec 19, 2026: keep the disputed 2025 elder-fraud sub-table cells (C-02) out of quotes and keep the caveat on headline totals" are replaced with reader-facing wording. Mike's decision, verbatim: "Keep the disputed 2025 elder-fraud sub-table cells (C-02) out of quotes and keep the caveat on headline totals".
  - changed-7 and changed-9 significance: "one of the three candidate highlights for the executive summary". See "Candidate executive highlights" above.
  - added-4 significance: "individual alert contents remain open in the coverage audit".
  - changed-15 and changed-18 reviewer notes, and added-3 reviewer note: "not ranked in Top changes". The changed-18 note held only that sentence and is removed.
  - Finding ids in public notes and questions: changed-3 numbers note "(changed-9)", changed-9 numbers note "(changed-8)" and "(changed-3)", changed-9 question "in changed-8", changed-8 numbers note "includes changed-9", changed-19 reviewer note "changed-2 (Ransomware scale)".
  - changed-11 reviewer note: "Verified against pypdf extraction" is now "Checked against the 2025 report tables".
  - added-1 reviewer note: "A person should confirm." removed.
- Style: prose now writes "percent" instead of "%" (quoted report text keeps "%"), "60 and older" instead of "60+", "versus" instead of "vs", and "$848.4 million", "$469.1 million" and "$92.5 million" instead of "$848.4M", "$469.1M" and "$92.5M". Terse or imperative significance notes are rewritten as complete reader-facing sentences. The coverage topic "Complainants aged 60+" is now "Complainants aged 60 and older".
- The page executive summary is a headline about the 2025 edition and is unchanged apart from "60 and older".

The page stays `reviewStatus: "draft"`, every coverage row stays `reviewed: false`, and there is no Our Take.

## Mike's human review (Dec 27, 2026)

Mike confirmed that he checked the PDFs and that both FBI IC3 comparison pages can be marked reviewed. His words, verbatim, Dec 27, 2026, relayed by Product Lead:

- "I did check the pdfs for builder can mark those reviewed. He can also remove the banner up top that states the site is under review"

This answered Product Lead's message: "If you consider your earlier review complete, you don't need to start over. I can have Builder prepare a PR that marks both pages reviewed, once you confirm you've checked the quotes against the PDFs."

Reviewed status: the FBI IC3 2024-2025 page is `reviewStatus: "reviewed"`, all 21 findings are `findingStatus: "reviewed"`, and all 49 coverage rows are `reviewed: true`, following the CISA 2024-2025 human review (PR #32). No finding, quote, page number or classification changed. No Our Take is added or approved.

The existing caveat on headline totals remains, and the disputed 2025 elder-fraud sub-table cells are still not quoted.

Stale review prompts: reviewer notes and coverage notes that still asked for human review were removed or rewritten as reader-facing notes that preserve the source limitations. Internal attributions to Mike's earlier decisions were removed from the public coverage notes; those decisions remain recorded in the earlier sections of the IC3 review files.

The other FBI IC3 page was marked reviewed in the same change; see [`ic3-2023-2024-review.md`](ic3-2023-2024-review.md). The National Cybersecurity Strategy page is not part of this review and stays `reviewStatus: "draft"`.
