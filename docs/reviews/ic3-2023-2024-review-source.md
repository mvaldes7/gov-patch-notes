<!--
Source document, preserved as received. This is the review that the IC3 2023-2024
comparison was built from. It is kept here unchanged, below the separator, so the
published page can be traced back to the review it came from.

The rebuilt review output for the published page is
docs/reviews/ic3-2023-2024-review.md, and the audit of this document, with the
verification record and the corrections made to the earlier draft, is
docs/reviews/ic3-2023-2024-audit.md.

Three defects in the repository's earlier draft were found while integrating this
review and are corrected in that PR. The "Repository follow-up" section below
describes corrections that are not present in the repository as it stood; see the
audit for the detail.

CORRECTED (Dec 11, 2026, after QA review of PR 18): the sentences in this document that say the
repository "now uses" the table-supported ransomware count of 3,156 were false when written and are
kept unchanged below as received. The correction was made in PR 18, not before it. Each such
sentence carries a bracketed correction note. The source review's account of the 9% ransomware
figure as a "discrepancy" is also reframed on the published page: the introduction sentence is about
critical infrastructure and does not say which complaints the 9% counts.
-->

---
# Review: FBI IC3 Internet Crime Reports 2023 to 2024

Internal review output for the IC3 2024 change page (roadmap M2-2).

**Status: Draft.** The source PDFs and cited text have been checked in this agent pass. Mike's page-by-page quote and interpretation review remains open. No tracker reading is drafted or approved, and no absence claim is classified as a dropped finding.

## What was reviewed

| Edition | Official source | Length |
|---|---|---:|
| 2023 | [2023 Internet Crime Report](https://www.ic3.gov/AnnualReport/Reports/2023_IC3Report.pdf) | 34 PDF pages |
| 2024 | [2024 IC3 Annual Report](https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf) | 47 PDF pages |

Both official URLs returned HTTP 200 with `application/pdf`. Full text was extracted for every page; all 34 and 47 pages returned text, and the PDF page indexes match the printed page numbers. Table figures below were checked with table-aware extraction, and chart figures were checked against the PDF's accessibility descriptions. The review covered the reports' introductions, report structure, crime-type and loss tables, the ransomware and investment sections, the age and cryptocurrency sections, data-methodology appendices, definitions, and the relevant reporting context. The state and international tables, Recovery Asset Team outcomes, and individual public-service announcements were not compared entry by entry; those are left open in the coverage audit rather than treated as unchanged.

The reports use complaint-submission data, not a census of crime. Their appendices say crime-type and loss data can change as investigations and analysis proceed, that some complaints may be duplicates, and that complaint counts do not equal the number of people filing. Findings below therefore describe **reported IC3 figures**, not changes in real-world incidence.

## Candidate executive highlights

1. **Overall totals diverge:** 2024 reports fewer complaints than 2023, alongside higher reported losses (F-01).
2. **Investment fraud remains the largest loss category and grows in both reported counts and losses** (F-02); the crypto-investment subsection also reports higher losses (F-03).
3. **People aged 60+ account for more complaints and reported losses in 2024**; this population was already represented in 2023, while the 2024 report adds a dedicated elder-fraud section (F-14).

These are significance rankings for a reader, not claims about causation or actual crime prevalence. They are provisional pending Mike's review.

## Detailed findings

Each comparison below is classified as a change in reported scale. Exact table-row quotations preserve the reports' labels and units. The 2024 three-year tables repeat 2023 values; the same values were checked against the 2023 edition where available.

### F-01 — Overall complaint count and reported losses

**Result:** Changed — scale and trajectory. The 2023 report records 880,418 complaints and losses exceeding $12.5 billion. The 2024 report records 859,532 complaints and $16.6 billion in losses, and describes the loss increase as 33 percent. The report totals move in different directions; this does not establish a change in the underlying rate of crime.

**Evidence:** 2023 p. 3: “880,418 complaints were registered, with potential losses exceeding $12.5 billion.” 2024 p. 4: “In 2024, complaints totaled 859,532, with losses of $16.6 billion, representing a 33 percent increase from 2023.”

**Question:** How should the page distinguish a lower number of complaints from higher reported losses, given IC3's warning that its figures are conservative and complaint-based?

### F-02 — Investment fraud

**Result:** Changed — reported scale. The table counts rise from 39,570 to 47,919; losses rise from $4,570,275,683 to $6,570,639,864. The reports identify investment fraud as the largest loss category in both editions.

**Evidence:** 2023 p. 20: “Investment 39,570”; p. 21: “Investment $4,570,275,683.” 2024 p. 18: “Investment 47,919 39,570 30,529”; p. 19: “Investment $6,570,639,864 $4,570,275,683 $3,311,742,206.”

**Significance:** The category remains the largest reported loss total, so its growth is material to the reader. **Question:** Should the page include the share of total losses, or keep the comparison to source-reported category totals?

### F-03 — Cryptocurrency-related investment fraud

**Result:** Changed — reported losses. The 2023 report says investment fraud with a cryptocurrency reference accounted for $3.96 billion in 2023. The 2024 report's crypto-investment panel reports $5.8 billion in losses and says losses increased 47 percent from 2023.

**Evidence:** 2023 p. 12: “investment fraud with a reference to cryptocurrency rose from $2.57 billion in 2022 to $3.96 billion in 2023,”. 2024 p. 36: “41,557 Complaints; $5.8 Billion in Losses” and “47% Increase in Losses from 2023.”

**Question:** Does “investment fraud with a reference to cryptocurrency” in 2023 use the same inclusion rule as “Cryptocurrency Investment” in 2024? Keep the reported 47 percent as the 2024 report's statement unless the baseline is independently reconciled.

### F-04 — Extortion

**Result:** Changed — reported scale. Complaints rise from 48,223 to 86,415; reported losses rise from $74,821,835 to $143,185,736.

**Evidence:** 2023 p. 20: “Extortion 48,223”; p. 21: “Extortion $74,821,835.” 2024 p. 18: “Extortion 86,415 48,223 39,416”; p. 19: “Extortion $143,185,736 $74,821,835 $54,335,128.”

**Question:** Are any subtypes or reporting changes material to interpreting this category's increase? Do not infer a cause from these totals alone.

### F-05 — Personal data breach

**Result:** Changed — reported scale. Complaints rise from 55,851 to 64,882; reported losses rise from $744,219,879 to $1,453,296,303.

**Evidence:** 2023 p. 20: “Personal Data Breach 55,851”; p. 21: “Personal Data Breach $744,219,879.” 2024 p. 18: “Personal Data Breach 64,882 55,851 58,859”; p. 19: “Personal Data Breach $1,453,296,303 $744,219,879 $742,438,136.”

**Question:** Does the page need to distinguish personal-data breach from the separate “Data Breach” category? Keep the categories separate.

### F-06 — Phishing and spoofing

**Result:** Changed — reported scale. Complaints fall from 298,878 to 193,407, while reported losses rise from $18,728,550 to $70,013,036.

**Evidence:** 2023 p. 20: “Phishing/Spoofing 298,878”; p. 21: “Phishing/Spoofing $18,728,550.” 2024 p. 18: “Phishing/Spoofing 193,407 298,878 321,136”; p. 19: “Phishing/Spoofing $70,013,036 $18,728,550 $160,015,411.”

**Question:** How should this divergence be presented without implying more or fewer phishing incidents outside IC3's complaint data?

### F-07 — Employment fraud

**Result:** Changed — reported scale. Complaints rise from 15,443 to 20,044; reported losses rise from $70,234,079 to $264,223,271.

**Evidence:** 2023 p. 20: “Employment 15,443”; p. 21: “Employment $70,234,079.” 2024 p. 18: “Employment 20,044 15,443 14,946”; p. 19: “Employment $264,223,271 $70,234,079 $52,204,269.”

**Question:** Are the reports' category definitions and included loss adjustments unchanged for this comparison?

### F-08 — Tech support fraud

**Result:** Changed — reported scale. Complaints fall from 37,560 to 36,002; reported losses rise from $924,512,658 to $1,464,755,976.

**Evidence:** 2023 p. 20: “Tech Support 37,560”; p. 21: “Tech Support $924,512,658.” 2024 p. 18: “Tech Support 36,002 37,560 32,538”; p. 19: “Tech Support $1,464,755,976 $924,512,658 $806,551,993.”

**Question:** How should the page describe the opposing movement in complaints and losses without drawing conclusions about severity per victim?

### F-09 — Non-payment / non-delivery

**Result:** Changed — reported scale. Complaints are similar but lower in 2024 (50,523 to 49,572); reported losses rise from $309,648,416 to $785,436,888.

**Evidence:** 2023 p. 20: “Non-payment/Non-Delivery 50,523”; p. 21: “Non-payment/Non-Delivery $309,648,416.” 2024 p. 18: “Non-Payment/Non-Delivery 49,572 50,523 51,679”; p. 19: “Non-Payment/Non-Delivery $785,436,888 $309,648,416 $281,770,073.”

**Question:** Should the finding note the capitalization change only as vocabulary, not a category change?

### F-10 — Business email compromise

**Result:** Changed — reported scale, with complaints nearly level. Counts move from 21,489 to 21,442; reported losses move from $2,946,830,270 to $2,770,151,146.

**Evidence:** 2023 p. 20: “BEC 21,489”; p. 21: “BEC $2,946,830,270.” 2024 p. 18: “Business Email Compromise 21,442 21,489 21,832”; p. 19: “Business Email Compromise $2,770,151,146 $2,946,830,270 $2,742,354,049.”

**Question:** The 2023 report's narrative describes adjusted losses “over 2.9 billion” (p. 11), while the tables give a precise value. Use the table values for the numeric comparison and retain BEC's full name in the 2024 terminology.

### F-11 — Confidence / romance fraud

**Result:** Changed — reported scale. Counts rise from 17,823 to 17,910; reported losses rise from $652,544,805 to $672,009,052.

**Evidence:** 2023 p. 20: “Confidence/Romance 17,823”; p. 21: “Confidence/Romance $652,544,805.” 2024 p. 18: “Confidence Fraud/Romance 17,910 17,823 19,021”; p. 19: “Confidence Fraud/Romance $672,009,052 $652,544,805 $735,882,192.”

**Question:** Is the addition of “Fraud” to the label purely a vocabulary change? No substantive category change is inferred here.

### F-12 — Credit card / check fraud

**Result:** Changed — reported scale. Counts fall from 13,718 to 12,876; reported losses rise from $173,627,614 to $199,889,841.

**Evidence:** 2023 p. 20: “Credit Card/Check Fraud 13,718”; p. 21: “Credit Card/Check Fraud $173,627,614.” 2024 p. 18: “Credit Card/Check Fraud 12,876 13,718 22,985”; p. 19: “Credit Card/Check Fraud $199,889,841 $173,627,614 264,148,905.”

**Question:** The count and loss totals move in opposite directions; present the figures without treating them as a per-victim measure.

### F-13 — Ransomware

**Result:** Changed — reported scale; a source discrepancy remains. The three-year table reports 2,825 complaints in 2023 and 3,156 in 2024, while adjusted losses decline from $59,641,384 to $12,473,156.

**Evidence:** 2023 p. 20: “Ransomware 2,825”; p. 21: “Ransomware* $59,641,384.” 2024 p. 18: “Ransomware 3,156 2,825 2,385”; p. 19: “Ransomware $12,473,156 $59,641,384 $34,353,237.” The 2024 introduction instead says ransomware complaints were “rising 9% from 2023” (p. 3); the table values imply an 11.7% rise by arithmetic. The 2024 count of 3,156 is also confirmed on p. 9; 2,705 on that page belongs to Overpayment.

**Question:** Which figure should the tracker use for the prose claim? The current draft now uses the table-supported 3,156 and flags the 9% discrepancy for human review. **[Correction, Dec 11, 2026: "now uses" was false when this was written; the repository still carried 2,705 until PR 18 fixed it. The 9% is also not established as a discrepancy: the introduction's sentence is about critical infrastructure and does not say which complaints it counts.]** The ransomware loss footnotes in both editions caution that reported losses omit certain indirect costs and may be artificially low.

### F-14 — Complainants aged 60+

**Result:** Changed — age-group scale; presentation also changes. The 60+ age group rises from 101,068 complaints and $3.4 billion in reported losses to 147,127 complaints and $4.8 billion. The 2024 report adds a dedicated elder-fraud section, but the topic and age group are already present in 2023.

**Evidence:** 2023 p. 17: “60+ 101,068 Complaints, $3.4 Billion losses.” 2024 p. 8: “60+: 147,127 complaints, $4.8 billion in losses.” The 2024 report also states that “those over the age of 60 suffered the most losses and submitted the most complaints” (p. 3).

**Question:** Should the finding use the 60+ cohort totals or the narrower 2024 elder-fraud analysis? They are not interchangeable. The reports exclude complaints without an associated age range from these tables.

## Structural and scope findings

These are not ranked as substantive additions. A new section or grouping does not establish that the underlying topic is new.

| ID | Result | Observation and evidence | Reviewer note |
|---|---|---|---|
| S-01 | Structural / scope | The 2024 report introduces a **Cyber-Enabled Fraud** aggregate: “333,981” complaints and “$13.7 Billion” in losses, described as “83% of 2024 Losses” (p. 11). The 2023 report reports the component crime types separately (pp. 20–21). | No equivalent 2023 aggregate was identified in the searchable full report. This is a new presentation/aggregation, not proof the fraud topics are new. Confirm whether the included category set is comparable before any year-over-year comparison. |
| S-02 | Structural / scope | The 2024 report defines a **Cyber Threats** aggregate covering ransomware, malware, data breaches, DoS and other attack vectors; it reports 263,455 complaints, $1.571 billion in losses and 4,878 critical-infrastructure complaints (p. 12). The 2023 report gives a ransomware-specific figure and 1,193 complaints from critical-infrastructure organizations affected by ransomware (p. 13). | These denominators and scopes differ. Do not compare the cyber-threat aggregate to the 2023 ransomware totals as if they were the same measure. |
| S-03 | Structural | The 2024 report gives dedicated sections to **Elder Fraud** (pp. 26–33) and **Cryptocurrency Fraud** (pp. 34–40). The 2023 report includes 60+ age-group figures (p. 17), cryptocurrency descriptors (pp. 20–21), and cryptocurrency-related investment losses (p. 12). | Sections are new; the underlying topics are not. F-03 and F-14 address the comparable parts. |
| S-04 | Structural / scope | The 2023 ransomware-variant ranking is specifically for variants affecting a critical-infrastructure member (p. 14). The 2024 report labels its ranking “Top Five Ransomware Variants by IC3 Complaints” (p. 12). | The stated scope differs; do not describe the change in rankings as a change in which variants threaten critical infrastructure without checking the underlying chart populations. |
| S-05 | Methodology continuity | The 2023 appendix says “Crime Types and losses can be variable and can evolve” (p. 33). The 2024 appendix says complaint descriptors “is variable and can evolve” (p. 44), and both editions warn about duplicate complaints and the limits of complaint counts. | Preserve these caveats alongside any findings. Do not characterize complaint statistics as total crime incidence. |

## Cryptocurrency loss callout

Do not treat the headline cryptocurrency-loss figures as a settled year-over-year comparison. The 2023 report lists **$3,809,090,856** for the Cryptocurrency descriptor (p. 21). The 2024 report's Cryptocurrency Fraud section reports **$9.3 billion** and a **66% increase** (p. 35). The 2024 report also gives a narrower crypto-investment figure of $5.8 billion and a 47% increase (p. 36), which is the more directly comparable subject in F-03. The total descriptor and the crypto-investment subset are different measures; the reported 66% statement does not reconcile to the 2023 descriptor total without a definition or revised baseline.

**Question for Mike:** Does IC3's 66% use a revised 2023 comparison value, a broader cryptocurrency scope, or another basis? Until verified, keep the 66% attributed to the 2024 report and do not compute a cross-edition change from the descriptor totals.

## Topic coverage audit

“Reviewed by Mike?” remains **No** for every row. `Present` means located in the searchable report; it does not mean the underlying claim has human approval. Open rows have no comparison conclusion.

| Topic | 2023 pages | 2024 pages | Agent-pass result | Reviewed by Mike? / note |
|---|---:|---:|---|---|
| Overall complaints and reported losses | 3, 7, 16 | 3–4, 7 | Changed (F-01) | No — exact quote/page confirmation pending |
| Investment fraud | 12, 20–21 | 9–10, 18–19 | Changed (F-02) | No — category definitions pending confirmation |
| Cryptocurrency-related investment fraud | 12 | 35–38 | Changed (F-03) | No — inclusion rule needs review |
| Extortion | 20–21 | 9–10, 18–19 | Changed (F-04) | No |
| Personal data breach | 20–21 | 9–10, 18–19 | Changed (F-05) | No — distinguish from Data Breach |
| Phishing / spoofing | 20–21 | 9–10, 18–19 | Changed (F-06) | No |
| Employment | 20–21 | 9–10, 18–19 | Changed (F-07) | No |
| Tech support | 15, 20–21 | 9–10, 18–19 | Changed (F-08) | No |
| Non-payment / non-delivery | 20–21 | 9–10, 18–19 | Changed (F-09) | No |
| Business email compromise | 11, 20–21 | 9–10, 15, 18–19, 47 | Changed (F-10) | No — BEC label expanded |
| Confidence / romance | 20–21 | 9–10, 18–19 | Changed (F-11) | No — label differs |
| Credit card / check fraud | 20–21 | 9–10, 18–19 | Changed (F-12) | No |
| Ransomware | 13–14, 20–21 | 3, 9–10, 12, 15, 18–19 | Changed; source discrepancy (F-13) | No — reconcile 9% prose with tables |
| Age groups / complainants aged 60+ | 17 | 8, 26–33 | Changed; new section is structural (F-14, S-03) | No — age range excludes unknowns |
| Cyber-enabled fraud aggregate | Components in 11–15, 20–21 | 11 | Structural / scope (S-01) | No — category basket not yet reconciled |
| Cyber threats / critical infrastructure | 13–14 | 12, 15 | Structural / scope (S-02) | No — denominator differs |
| Cryptocurrency complaint/loss descriptor | 12, 20–21 | 9–10, 34–40 | Not directly comparable; open callout | No — reconcile aggregate and 66% baseline |
| Recovery Asset Team / financial-fraud response | 9–10 | 13–15 | Present in both; detailed comparison open | No — outcome measures not compared |
| State and international complaint geography | 18–29 | 16, 20–23, 32–33, 39–40 | Present in both; detailed comparison open | No — rankings and denominators not compared |
| Definitions and data limitations | 30–33 | 41–44 | Structural / methodology continuity (S-05) | No — full wording review pending |
| Public-service announcements / educational material | 34 | 45–47 | Present in both; detailed comparison open | No — individual entries not compared |

This pass contains **14 candidate substantive, report-statistic findings**, exceeding the protocol's dozen-finding coverage target without using it as a quota. It is not a complete review of every topic and table: the open geography, Recovery Asset Team, and PSA rows must be resolved before claiming full report coverage or marking the page reviewed. No added or dropped substantive topic is claimed.

## Questions and handoff

1. Reconcile the 2024 introduction's 9% ransomware increase with the 3,156 / 2,825 values in the 2024 three-year table; confirm the correct source wording and whether a revision explains it.
2. Confirm the basis for the 2024 report's 66% cryptocurrency-loss increase against the 2023 report's $3.809 billion Cryptocurrency descriptor. Keep the 2024 claim attributed until resolved.
3. Confirm that the crypto-investment categories in F-03 use comparable inclusion rules across reports.
4. Decide whether to retain F-10's near-stable BEC totals as a detailed finding; its change is primarily in reported losses, not complaint volume.
5. Complete a row-by-row review of geographic tables, Recovery Asset Team measures, and PSA/educational material if they are in scope for the change page.
6. Mike to verify every quote and page against the PDFs, confirm the structural classifications and the three provisional highlights, and decide whether any tracker reading is warranted. No tracker reading is included here.

## Repository follow-up

**[Correction, Dec 11, 2026: the claim in this paragraph that the repository "now uses" the corrected figure and that the dependent call sites "were corrected" was false when written. Neither correction existed in the repository until PR 18 made them.]** The existing draft had the 2024 ransomware count as 2,705, which the report assigns to Overpayment. It now uses the table-supported ransomware count of 3,156; the adjacent 2024–2025 draft's 2024 baseline and ransomware loss-page reference were corrected as dependent call sites. The 9% prose/table discrepancy remains open above. Both change pages remain drafts and no deployment is authorized or requested by this review.
