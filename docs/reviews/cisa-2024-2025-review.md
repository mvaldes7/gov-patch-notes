# Review: CISA Year in Review 2024 to 2025

Internal review output for the change page at `/series/cisa-yir/2025/` (roadmap M2-3, V6-13).
This file carries the work behind the draft page.

Status: the page is **reviewed** (Mike's human review, Dec 20, 2026; see "Mike's human review (Dec 20,
2026)" at the end of this file). Every finding is `findingStatus: "reviewed"` and all 22 coverage rows are
`reviewed: true`. Five Our Takes are approved on Dec 20, 2026 (badges read "Approved by Team"; see "CISA impacts-1 Our Take and Approved by Team badges" at the end of this file). The sections below record the
draft history before that review. Marking the page reviewed does not authorize a deployment; every deploy
needs Mike's own OK.

## What was reviewed

| Edition | Source | Format | Text check |
|---|---|---|---|
| 2024 | `https://www.cisa.gov/about/2024YIR` | HTML | Fetched Dec 16, 2026 (HTTP 200). Main content extracted and searched. Main sections: Letter from the Director, Election Security, CISA Goes Live!, Secure by Design, Artificial Intelligence, Cybersecurity, Emergency Communications, Secure Our World, Target Rich, Cyber Poor Outreach, Mitigating Nation-State Threats, Forging Global Alliances, Regional Support, Reducing Risk Together and Conclusion |
| 2025 | `https://www.cisa.gov/about/2025YIR` | HTML | Fetched Dec 16, 2026 (HTTP 200). Main content extracted and searched. Main sections: Introduction from CISA Acting Director Gottumukkala, Staying Ahead of the Threat, Hardening the Terrain, Real World Response: Ready When You Need Us, Securing America, Innovating to Fuel the Mission, Modernizing to Scale Security and Shrink Costs and Looking Ahead |
| 2024 release notice | `https://www.cisa.gov/news-events/news/2024-year-review-highlights-cisas-achievements-reducing-risk-and-building-resilience-cybersecurity` | Official HTML | Fetched Dec 16, 2026. CISA press release marked "Released December 16, 2024": "Today, the Cybersecurity and Infrastructure Security Agency (CISA) released its 2024 Year in Review" |
| 2025 release notice | `https://www.cisa.gov/news-events/news/cisas-2025-year-review-driving-security-and-resilience-across-critical-infrastructure` | Official HTML | Re-fetched Dec 16, 2026. CISA press release marked "Released February 11, 2026": "The Cybersecurity and Infrastructure Security Agency (CISA) unveiled its 2025 Year in Review today" |
| 2025 linked pages | 38 official `www.cisa.gov` pages linked from the 2025 page (list below) | Official HTML | Fetched Dec 16, 2026, all HTTP 200. Main content extracted and searched for the absence checks below |

The HTML editions have no printed page numbers. Findings cite exact text by section heading.

Every quote on the page (old and new) was checked on Dec 16, 2026 against the main content of the
fetched HTML, with whitespace normalized. All quotes now match exactly. The result is in
`docs/reviews/cisa-2024-2025-quote-check.txt`.

Snapshots: the fetched HTML, the extracted text and the per-term search counts are kept on the
build box at `/workspace/gpn-cisa-2425-evidence/` (not committed). SHA-256 of the fetched pages:
2024 page `ac2587a215301242070cc40e31983c49e95575958a289043430a504d1fa9cf65`, 2025 page
`dbdc9762c5c071baf8e4f841fea04635debc15e2dc4dc8deb63c15b54145f968`.

## Release dates

| Edition | Result | Source | How it was checked |
|---|---|---|---|
| 2024 | **Confirmed: December 16, 2024** | CISA press release, `https://www.cisa.gov/news-events/news/2024-year-review-highlights-cisas-achievements-reducing-risk-and-building-resilience-cybersecurity` (fetched Dec 16, 2026) | The 2024 page itself has no date metadata: its HTML has no `article:published_time`, `dateCreated` or `<time>` element, and no "last updated" or "release date" text (searched Dec 16, 2026). The press release was found by a web search for "CISA 2024 Year in Review released site:cisa.gov" and then fetched from cisa.gov. It says "Released December 16, 2024" and "Today, ... (CISA) released its 2024 Year in Review", and links to `cisa.gov/about/2024YIR` |
| 2025 | Confirmed: February 11, 2026 | CISA press release (above), re-fetched Dec 16, 2026 | Already confirmed in the first pass; re-checked |

Both editions now carry `publishedLabel` and the press release as a second source in
`src/content/sample.ts`, and their date TODOs are removed.

## What the comparison found

18 draft findings: **11 Changed, 4 Added, 3 Dropped**. Before the Dec 16, 2026 pass the page had 9 Changed,
0 Added and 0 Dropped. That pass had 19 findings (11 Changed, 4 Added, 4 Dropped); on Dec 19, 2026
dropped-3 (CISA Live!) was moved to the coverage audit only and dropped as a standalone finding
(Mike: "Move dropped-3 (CISA Live!) to coverage-audit-only and drop it as a standalone finding",
relayed by Product Lead).

| ID | Topic | Block | Classification | Draft result |
|---|---|---|---|---|
| changed-1 | Report structure | Changed | Structural | Program-area headings become mission-outcome headings |
| changed-2 | Vulnerability disclosure | Changed | Substantive | 2025 gives a detailed report, valid-report, remediation and bounty account |
| changed-3 | Threat visibility | Changed | Structural | 2025 gives named EDR, CyberSentry and KEV accounts |
| changed-4 | Malicious connections | Changed | Substantive | 2025 separates federal civilian and critical-infrastructure scopes |
| changed-6 | Exercises | Changed | Substantive | Election-security accumulation is replaced by a combined FY25 exercise count |
| changed-7 | Emergency communications | Changed | Substantive | 2024 subscriber growth becomes 2025 calls and new users |
| changed-8 | Secure by Design | Changed | Structural | 2024 pledge account becomes 2025 CPG and software-supply guidance |
| changed-9 | Artificial intelligence | Changed | Structural | 2024 dedicated heading becomes 2025 integrated mentions |
| changed-10 | Community resilience | Changed | Structural | 2024 regional-support framing becomes 2025 community, school and event accounts |
| changed-11 | Mitigating nation-state threats | Changed | Structural | New: 2024 named-country section becomes a 2025 campaign-response account (Operation THUNDERSTRUCK) |
| changed-12 | Forging global alliances | Changed | Structural | New: 2024 international section becomes 2025 joint-product counts |
| added-1 | Unmanned aircraft systems | Added | Substantive | New: Be Air Aware drone guidance, November 2025 |
| added-2 | Incident response tools | Added | Substantive | New: Eviction Strategies Tool and Thorium, July 2025 |
| added-3 | Industry engagement | Added | Substantive | New: Industry Engagement Platform, December 4, 2025 |
| added-4 | Modernization | Added | Substantive | New: CISANet and CDM Dashboard-as-a-Service |
| dropped-1 | Ransomware (pre-ransomware notifications) | Dropped | Substantive | New: PRNI figures not found by text match in 2025 |
| dropped-2 | Election security | Dropped | Substantive | New: election-security section not found by text match in 2025 |
| dropped-3 | CISA Goes Live | Dropped | Structural | Removed as a standalone finding on Dec 19, 2026; kept in the coverage audit only |
| dropped-4 | Secure Our World | Dropped | Substantive | New: Secure Our World campaign not found by text match in 2025 |

No Changed finding was moved to another block. The nine existing Changed findings keep their
classification. One Top changes edit: the second Top changes block repeated changed-2, so it now
points at dropped-2 (election security). Top changes still rank substantive findings only.

Quote fixes in the existing findings (re-verification, Dec 16, 2026). Several quotes ended with a
period where the source sentence continues with a comma, or joined a heading and its subtitle with
a period that is not in the source. They are now cut at a word boundary with no added punctuation:
changed-1 (both quotes now quote the subtitle only), changed-2 (861 sentence), changed-3 (JCDC,
CyberSentry and KEV sentences), changed-4 (1.26 billion sentence), changed-6 (148 exercises),
changed-7 (GETS/WPS sentence, which also starts mid-sentence with a lowercase "the" as in the source), changed-8 (pledge sentence), changed-9 (2024 subtitle) and
changed-10 (1,057 courses). The changed-9 2025 quote left out part of a list ("information
technology, ... Internet of Things,") without marking it; it now quotes the full sentence.

The page still has fewer than the protocol's 12 substantive findings: 7 of the 18 are structural and 11 are substantive.
Mike accepted this on Dec 19, 2026: "Accept 11 substantive findings as valid without padding to 12" (relayed by Product Lead).
The limit is the source pair. These are agency scorecards with different section structures and
few comparable measures, so most differences are about organization rather than assessment.

## Candidate findings

### changed-1 to changed-10

Unchanged in substance from the first pass, apart from the quote fixes above. See the content
corpus for the full text of each finding.

### changed-11: Mitigating nation-state threats

The 2024 `Mitigating Nation-State Threats` section says: "Advanced Persistent Threat (APT)
actors—particularly those backed by the governments of China, Russia, North Korea, and Iran—are
well-resourced and engage in sophisticated malicious cyber activity that is targeted and aimed at
prolonged network and system intrusion." It also describes Volt Typhoon and Cyber Storm IX.

The 2025 `Real World Response` section says: "CISA led efforts to reduce risks of disruption and
espionage to U.S. government networks during Operation THUNDERSTRUCK, a global nation-state
adversary campaign targeting Cisco ASA devices." The named countries, Volt Typhoon and Cyber Storm
were not found by text match on the 2025 page. Structural: this records a change in presentation,
not in CISA's assessment of any actor.

### changed-12: Forging global alliances

The 2024 `Forging Global Alliances` section reports "45+ capacity development engagements with
more than 15 partner nations and over 150 international participants using over $400k in
interagency funds" and the first International Strategic Plan. The 2025 `Hardening the Terrain`
section reports "42 joint products with federal partners - including 23 with both federal and
international partners." Engagements and joint products are different measures. The strategic
plan, the Critical Five and the attaché were not found by text match in 2025.

### added-1: Unmanned aircraft systems

The 2025 `Innovating to Fuel the Mission` section: "While most Unmanned Aircraft System activity
is harmless, undetected flights can pose security risks." and "CISA published the Be Air Aware™
suite of security guides in November 2025 to help organizations detect, respond to, and safely
manage Unmanned Aircraft System threats." Searched the 2024 page for unmanned, drone, Be Air Aware
and airspace (case-insensitive): no match.

### added-2: Incident response tools

The 2025 `Innovating to Fuel the Mission` section: "In July, CISA launched the Eviction Strategies
Tool to help defenders quickly contain and evict cyber adversaries." and "In July, CISA launched
Thorium, an automated, scalable malware and forensic analysis platform ...". Searched the 2024 page
for eviction, Thorium, COUN7ER and playbook: no match for the first three; playbook matches only
the AI Cybersecurity Collaboration Playbook and an IRPF Playbook, which are different products.

### added-3: Industry engagement

The 2025 `Innovating to Fuel the Mission` section: "To accelerate innovation, CISA introduced the
Industry Engagement Platform." and "Launched on December 4, 2025, in its first month CISA approved
134 access requests." Searched the 2024 page for engagement platform (no match) and industry
engagement (one phrase about PRC threats, not the platform). The platform page on
`myservices.cisa.gov` is a sign-in service and was not fetched.

### added-4: Modernization

The 2025 `Modernizing to Scale Security and Shrink Costs` section describes CISANet ("Building on
lessons learned from the 2020 SolarWinds campaign, CISA embarked on an initiative to build its own
enterprise ecosystem, segmented from the rest of the federal government ecosystem.") and CDM ("54
agencies migrated to a Dashboard-as-a-Service model"). Searched the 2024 page for CISANet,
Continuous Diagnostics, CDM, dashboard, SolarWinds and moderniz: no match. The CDM program predates
2025, so this records an account new to the report, not a new program.

### dropped-1: Pre-ransomware notifications

The 2024 `Cybersecurity` section: "CISA has conducted 3,368 Pre-Ransomware Notifications since the
inception of the initiative 2 years ago, with 2,131 conducted this year as of November 2024."
Question: did the pre-ransomware notification work continue in 2025 under another name or in a
source not searched, and if not, why?

### dropped-2: Election security

The 2024 `Election Security` section: "Since the designation of election infrastructure as critical
infrastructure in 2017, CISA has proudly served as the lead federal government agency for the
subsector." and "Since January 2023, CISA conducted over 700 cyber assessments and nearly 1300
physical security assessments for election stakeholders across the country." The 2024 exercise and
training totals stay in changed-6. Question: is CISA's election-security work reported somewhere
other than the 2025 review, and if not, why is it not covered?

### dropped-3: CISA Goes Live (coverage audit only since Dec 19, 2026)

Moved to the coverage audit only and dropped as a standalone finding (Mike, Dec 19, 2026:
"Move dropped-3 (CISA Live!) to coverage-audit-only and drop it as a standalone finding", relayed by
Product Lead). The id dropped-3 is not reused. The absence check below is kept as the record for the
coverage row.

The 2024 `CISA Goes Live!` section: "CISA hosted 12 CISA Live! events in 2024, offering thousands of
live participants across LinkedIn, Facebook, X, and YouTube a chance to learn more about CISA's
mission and ask questions of key experts and leaders". Structural: an outreach account, not a
security assessment. Question: did the series continue in 2025, and if so, why is it not in the
review?

### dropped-4: Secure Our World

The 2024 `Secure Our World` section: "As part of CISA’s enduring cybersecurity awareness program
that promotes four easy steps to stay safe online, CISA unveiled We Can Secure Our World in May
2024, its second Public Service Announcement (PSA) designed to educate and empower individuals to
take proactive steps to keep them safe online." Question: does the program continue under another
name in 2025, and if not, why is it not covered?

## Topic coverage audit

| Topic | 2024 text | 2025 text | Result | Finding | Reviewed |
|---|---|---|---|---|---|
| Report structure | Program-area headings | Mission-outcome headings | Structural | changed-1 | No |
| Vulnerability disclosure | 861 remediations; 845 CVD cases; 427 advisories | 12,800 reports; 1,099 remediations; 7 bounties | Changed | changed-2 | No |
| Threat visibility | JCDC, protective DNS and incident reporting | EDR, CyberSentry and KEV metrics | Structural | changed-3 | No |
| Malicious connections | Protective DNS 1.26 billion federal-agency connections | 2.62 billion federal-civilian and 371 million critical-infrastructure connections | Changed | changed-4 | No |
| Ransomware and pre-ransomware notifications | 3,368 cumulative; 2,131 in 2024 | Not found by text match on the 2025 page or its linked pages | Dropped (question) | dropped-1 | No |
| Election security | Lead-agency role, #Protect2024, 700-plus cyber and nearly 1,300 physical assessments | Not found by text match on the 2025 page; linked pages mention it only in menus and resource notes | Dropped (question) | dropped-2 | No |
| Exercises | 200 tabletop exercises and 500-plus election trainings; 30,000-plus participants | 148 cyber and physical exercises; 10,000-plus participants | Changed | changed-6 | No |
| Emergency communications | GETS/WPS subscriber additions | 2 million-plus priority calls and new users | Changed | changed-7 | No |
| Secure by Design | Dedicated section and pledge | CPG 2.0 and supply-chain guidance | Structural | changed-8 | No |
| Artificial intelligence | Dedicated section | Mentioned in vulnerability disclosure | Structural | changed-9 | No |
| Community resilience | Regional support and emergency communications | Detailed community, school, event and assessment accounts | Structural | changed-10 | No |
| CISA Goes Live | 12 CISA Live! events | Not found by text match; menu item only on linked pages | Dropped (question), coverage audit only | None (dropped-3 removed Dec 19, 2026) | No |
| Secure Our World | Awareness program and second PSA | Not found by text match on the 2025 page or its linked pages | Dropped (question) | dropped-4 | No |
| Mitigating nation-state threats | Named countries, Volt Typhoon, Cyber Storm IX | Operation THUNDERSTRUCK; no named countries | Structural | changed-11 | No |
| Forging global alliances | 45+ engagements, strategic plan, Critical Five | 23 of 42 joint products with international partners | Structural | changed-12 | No |
| Innovation: unmanned aircraft systems | Not found by text match | Be Air Aware guides | Added | added-1 | No |
| Innovation: incident response tools | Not found by text match | Eviction Strategies Tool, Thorium | Added | added-2 | No |
| Innovation: industry engagement | Not found by text match (platform) | Industry Engagement Platform | Added | added-3 | No |
| Modernization | Not found by text match | CISANet, CDM Dashboard-as-a-Service | Added | added-4 | No |
| Target Rich, Cyber Poor Outreach | Water and wastewater, K-12 education, healthcare outreach | Section heading not found by text match (Dec 19, 2026); 2025 mentions K-12 education and water and wastewater sectors | Not found | None | No |
| Reducing Risk Together | Resilience planning, risk analysis, supply chains | Section heading not found by text match (Dec 19, 2026); 2025 mentions supply chains | Not found | None | No |
| CIRCIA | CIRCIA Notice of Proposed Rulemaking, April 4, 2024 | Not found by text match (Dec 19, 2026) | Not found | None | No |

The last three rows were added on Dec 19, 2026 after QA found that two top-level 2024 sections
(Target Rich, Cyber Poor Outreach and Reducing Risk Together) and the CIRCIA subsection had no
coverage row. The audit now has 22 rows, all `reviewed: false`.

The "Innovation and modernization" topic from the first pass is split into four rows (unmanned
aircraft systems, incident response tools, industry engagement, modernization), one per added
finding.

## Absence checks

Every absence claim in this draft comes from a text match. It is recorded as
`not found by text match`, not as dropped or absent, and each Dropped finding is a question.

Where and when: the main content of `https://www.cisa.gov/about/2025YIR`, the 38 linked
`www.cisa.gov` pages listed below and the 2025 release notice, all fetched Dec 16, 2026.
Searches are case-insensitive. Linked pages were fetched live and may differ from their state at
the February 11, 2026 release. Links to other sites (fda.gov, github.com, whitehouse.gov,
schoolsafety.gov) and the sign-in service `myservices.cisa.gov/iep` were not searched.

| Topic | Search terms | 2025 page | 2025 linked pages | Result |
|---|---|---|---|---|
| Pre-ransomware notifications | pre-ransomware, PRNI, ransomware, notification | No match for any term | ransomware only in the KEV Catalog field "Known To Be Used in Ransomware Campaigns?", a topic menu, a CPG 2.0 goal, an exercise-package description and a grant-program description; notification only in unrelated contexts | Not found by text match |
| Election security | election, Protect2024, vote, voting, ballot | No match for any term | election only in an "Election Security" topic menu (advisories page), a National Critical Functions note on "CISA’s ongoing efforts for Election Security", and the CISA Exercises page ("specific scenarios for elections infrastructure"); other hits are the word "selection" | Not found by text match (no 2025 section or figures) |
| CISA Goes Live | CISA Live, Goes Live, LinkedIn Live, cisa.gov/live, live event | No match for any term | "CISA Live!" only as a site menu item on the two emergency directive pages | Not found by text match |
| Secure Our World | Secure Our World, public service announcement, PSA, awareness month, four easy steps, four simple steps, Joan the Phone | No match for any term | PSA only as "Protective Security Advisors (PSAs)" on Find Help Locally, a different subject | Not found by text match |
| Nation-state threats (named actors) | nation-state, nation state, China, PRC, Russia, Iran, North Korea, Volt Typhoon, Cyber Storm, advanced persistent | nation-state 1 (Operation THUNDERSTRUCK); advanced persistent 1 (EDR); no other match | Country names only in an advisories filter list and a 2024 related-article title; Cyber Storm on the CISA Exercises page and a 2026 related-article title | Named actors not found by text match on the 2025 page |
| Global alliances | international, partner nation, Critical Five, Attaché, Attache, International Strategic Plan, capacity development | international 2 (joint products, SBOM guide); no other match | international in program descriptions and organization names; Attaché only in a 2022 related-article title | Strategic plan, Critical Five and engagement counts not found by text match |
| Artificial-intelligence heading | (first pass) | AI only appears in vulnerability and infrastructure context | Not re-searched in this pass | Open |

Linked pages searched (fetched Dec 16, 2026): incident detection, response and prevention;
national critical functions; CyberSentry Program; Known Exploited Vulnerabilities Catalog; SSVC;
cybersecurity advisories (products filter); Software Acquisition Guide tool; SBOM shared vision;
CPG 2.0; VDP Platform; CVD Program; ICS advisories ICSA-25-175-01, ICSA-25-191-10, ICSA-25-021-01
and ICSA-24-270-05; Securing Core Cloud Identity Infrastructure; ED 25-02; ED 25-03; emergency
communications; priority services; SAFECOM; NCSWIC; CISA Exercises; Find Help Locally; DHS
cyber-grant funding release; SLCGP; TCGP; C-IED training catalog; Empowered Trainer Program;
active shooter preparedness webinar; conflict prevention webinar series; Federal School Safety
Clearinghouse External Advisory Board; Sector Risk Management Agencies; Eviction Strategies Tool;
Be Air Aware; Thorium; About CISA; CDM Program.

Added findings were checked against the main content of the 2024 page only (search terms in each
finding's reviewer note). The 2024 page's linked pages were not searched.

## QA fixes and Mike's decisions (Dec 19, 2026)

QA Release Bot reviewed the draft on Dec 19, 2026 (`main` at `3011192`) and reported two MEDIUM
defects and wording items. Fixed in this PR:

- MEDIUM 1: changed-12's previous assessment said "the London attaché". The 2024 page says "CISA also
  maintains an Attaché to the United Kingdom", and "London" was not found by text match on the 2024
  page (re-fetched Dec 19, 2026, HTTP 200). It now says "the Attaché to the United Kingdom".
- MEDIUM 2: coverage rows added for Target Rich, Cyber Poor Outreach, Reducing Risk Together and
  CIRCIA (see the audit above). Both editions were re-fetched on Dec 19, 2026 (HTTP 200). On the
  2025 page, "target rich", "cyber poor", "reducing risk together", "CIRCIA", "Cyber Incident
  Reporting for Critical" and "incident reporting" were not found by text match. On the 38 linked
  cisa.gov pages fetched Dec 16, 2026, "incident reporting" appears only in CPG 2.0 practices.
- LOW 3: flat absence wording changed to "not found by text match" in added-3 and added-4
  (numericNote), changed-9 (summary and current assessment), changed-11 (current assessment),
  added-4 (significance) and the Artificial intelligence coverage row note.

Mike's decisions (Dec 19, 2026, relayed by Product Lead):

1. "Move dropped-3 (CISA Live!) to coverage-audit-only and drop it as a standalone finding"
2. "Keep added-4 (CISANet / CDM Dashboard-as-a-Service) as Added (substantive) with its existing caveat"
3. "Accept 11 substantive findings as valid without padding to 12"

The page stays `reviewStatus: "draft"`, every coverage row stays `reviewed: false`, and there is no
Our Take.

## Open questions for Mike

1. Confirm whether 861 researcher-enabled remediations in 2024 and 1,099 valid remediations in
   2025 use comparable populations.
2. Confirm the scope of the 1.26 billion 2024 protective-DNS figure against the 2.62 billion
   2025 federal-civilian-network figure and the 371 million critical-infrastructure figure.
3. Confirm whether the election-security totals and the combined 2025 exercise count can be
   carried as a scale finding or should remain structural.
4. Decide whether 2025 community and global-event accounts are substantive additions or a
   reorganized continuation of 2024 regional-support work.
5. The pre-ransomware initiative, CISA Goes Live, Secure Our World and election security were not
   found by text match on the 2025 page or its linked cisa.gov pages. Should a person check other
   CISA sources (for example the program pages themselves) before these stay as Dropped questions?
6. Should dropped-3 (CISA Live! events, an outreach account) stay on the page or move to the
   coverage audit only? **Decided Dec 19, 2026:** "Move dropped-3 (CISA Live!) to coverage-audit-only and drop it as a standalone finding".
7. Should added-4 stay Added, given the CDM program predates 2025 and only the account is new to
   the report? **Decided Dec 19, 2026:** "Keep added-4 (CISANet / CDM Dashboard-as-a-Service) as Added (substantive) with its existing caveat".
8. The page has 11 substantive findings, short of the protocol's 12-finding target. Is that
   acceptable for this pair? **Decided Dec 19, 2026:** "Accept 11 substantive findings as valid without padding to 12".

## Mike's human review (Dec 20, 2026)

Mike completed the human review of the CISA Year in Review 2024-2025 page. His approvals, verbatim,
Dec 20, 2026, relayed by Product Lead:

- "Approve all 5 CISA finding edits (drop changed-1 and changed-6, tighten changed-4, keep changed-12 with subheading, expand impacts-1) and mark CISA 2024-2025 reviewed once applied"
- "Approve CISA Our Take 1 (changed-10 Community resilience)"
- "Approve CISA Our Take 2 (changed-11 Nation-state threats)"
- "Approve CISA Our Take 3 (dropped-2 Election security)"
- "Approve CISA Our Take 4 (dropped-1 Ransomware)"

Finding edits applied:

1. changed-1 (report structure) is removed as a standalone finding. The page summary still says the 2025 review is organized around mission outcomes and the 2024 review around program areas, and the Report structure coverage row records the heading shift from program-area headings to mission-outcome headings. The row no longer points at a finding.
2. changed-6 (exercises) is removed as a Changed finding. The Exercises coverage row is now `not-applicable` with no finding, and notes that the 2024 election-specific trainings and the 2025 combined cyber and physical security exercises use unrelated scopes and are not compared as a change. The dropped-2 text that pointed at changed-6 now says the same.
3. changed-4 (malicious connections) is tightened. Its title, summary, change text and Top changes block now say the two editions report independent scopes: 1.26 billion protective-DNS blocks for federal agencies in 2024, and 2.62 billion on federal civilian networks plus 371 million within critical infrastructure in 2025. The earlier wording ("shifts scope", "gives a larger federal-network figure") is gone.
4. changed-12 is kept. The 2024 October 29 quote is now cited by its subheading, "Forging Global Alliances — CISA's First International Strategic Plan".
5. impacts-1 now quotes both 2025 sentences: "In response, CISA issued Emergency Directive 25-03, which required federal agencies to identify, analyze, and mitigate potential compromises immediately. As a result, 93% of more than 7,000 in-scope devices across 53 federal agencies were patched or disconnected within 54 days." Checked against the Dec 16, 2026 snapshot and the live 2025 page (Dec 20, 2026); see `cisa-2024-2025-quote-check.txt`.

Counts after the review: 16 findings, **9 Changed, 4 Added, 3 Dropped**; 10 substantive and 6 structural. 41 published quotes, all exact. 22 coverage rows, all `reviewed: true`. Five stated items: impacts-1 (no Our Take) and impacts-2 to impacts-5 (the four approved Our Takes).

Reviewed status: the page is `reviewStatus: "reviewed"`, every finding is `findingStatus: "reviewed"`, and all 22 coverage rows are `reviewed: true`, matching ODNI ATA 2025-2026.

Stale review prompts: reviewer notes and coverage notes that still asked for human review ("Human review should ...", "Human review required.", "A person should ...", "Confirm whether ...") were rewritten as reader-facing notes that describe what the two editions show. The internal attribution "(Mike, Dec 19, 2026: ...)" was removed from the public CISA Goes Live coverage row note; the decision stays recorded in this file.

Approved Our Takes (Impacts and risks section, `approved: true`, `approvedBy: "Mike Valdes"`, `approvedOn: "2026-12-20"`):

| Stated item | Topic (finding) | Kind | Source quote |
|---|---|---|---|
| impacts-2 | Community resilience (changed-10) | Impact | 2025, Securing America: "CISA delivered 1,057 counter-improvised explosive device and risk mitigation training courses to more than 25,000 participants" |
| impacts-3 | Nation-state threats (changed-11) | Impact | 2025, Real World Response: Ready When You Need Us: "CISA led efforts to reduce risks of disruption and espionage to U.S. government networks during Operation THUNDERSTRUCK, a global nation-state adversary campaign targeting Cisco ASA devices." |
| impacts-4 | Election security (dropped-2) | Risk | 2024, Election Security: "Since January 2023, CISA conducted over 700 cyber assessments and nearly 1300 physical security assessments for election stakeholders across the country." |
| impacts-5 | Ransomware (dropped-1) | Risk | 2024, Cybersecurity: "CISA has conducted 3,368 Pre-Ransomware Notifications since the inception of the initiative 2 years ago, with 2,131 conducted this year as of November 2024." |

The Our Take texts are Mike's approved wording, stored unchanged in the `reading` field of each stated item.

The IC3 2023-2024 and IC3 2024-2025 pages are not part of this review and stay `reviewStatus: "draft"`, with every coverage row `reviewed: false` and no Our Take.

## CISA impacts-1 Our Take and Approved by Team badges (Dec 20, 2026)

Approval, verbatim, Dec 20, 2026, relayed by Product Lead: Mike: "Approve the drafted Our Take for CISA impacts-1 (Emergency Directive 25-03), switch all badges to Approved by Team, and use MM/DD/YYYY (12/20/2026) American date format".

- impacts-1 ("Emergency directives can reach patching or disconnection targets") now has an approved Our Take, `approved: true`, `approvedBy: "Team"`, `approvedOn: "2026-12-20"`, stored unchanged: "Strong compliance on a concrete deadline, with a visible tail left unexplained. Patching or disconnecting 93% of more than 7,000 in-scope devices across 53 federal agencies in 54 days shows CISA's Emergency Directive authority can drive rapid federal remediation at scale. Still, the report does not say what happened to the remaining in-scope devices or how many were patched versus disconnected — details that matter for judging residual risk."
- The four Our Takes on impacts-2 to impacts-5 now also carry `approvedBy: "Team"`. Every published approval badge reads "Approved by Team".
- Approval dates stay ISO in content (`2026-12-20`) and display as MM/DD/YYYY (`12/20/2026`).

Approved Our Takes now: impacts-1, impacts-2, impacts-3, impacts-4 and impacts-5. The earlier line "Five stated items: impacts-1 (no Our Take) and impacts-2 to impacts-5 (the four approved Our Takes)" describes the state before this change.
