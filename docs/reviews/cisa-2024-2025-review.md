# Review: CISA Year in Review 2024 to 2025

Internal review output for the change page at `/series/cisa-yir/2025/` (roadmap M2-3).
This file carries the work behind the draft page.

Status: the page is **draft**. Every finding and coverage row is unapproved. No quote, finding,
section match or absence claim has been checked by a person, no Our Take is drafted or approved,
and nothing on this page is authorized for deployment by this review.

## What was reviewed

| Edition | Source | Format | Text check |
|---|---|---|---|
| 2024 | `https://www.cisa.gov/about/2024YIR` | HTML | The complete official page was fetched and extracted locally. Main sections include the Letter from the Director, Election Security, CISA Goes Live, Secure by Design, Artificial Intelligence, Cybersecurity, Emergency Communications, Secure Our World, Target Rich, Mitigating Nation-State Threats, Forging Global Alliances, Regional Support, Reducing Risk Together and Conclusion |
| 2025 | `https://www.cisa.gov/about/2025YIR` | HTML | The complete official page was fetched and extracted locally. Main sections include the Introduction, Staying Ahead of the Threat, Hardening the Terrain, Real World Response, Securing America, Innovating to Fuel the Mission, Modernizing to Scale Security and Shrink Costs and Looking Ahead |
| 2025 release notice | `https://www.cisa.gov/news-events/news/cisas-2025-year-review-driving-security-and-resilience-across-critical-infrastructure` | Official HTML | Confirmed: the 2025 Year in Review was released February 11, 2026 |

The 2025 release notice confirms that the 2025 review was released on February 11, 2026.
The 2024 publication date remains unconfirmed. The CISA 2024 page was archived and no official
release date was established for it in this pass.

The HTML editions have no printed PDF page numbers. Findings cite exact text by section name.
Linked pages and the 2024-2025 live content are not substitutes for a full page-by-page HTML
review; the page itself remains draft.

## What the comparison found

Nine draft findings are currently recorded:

| ID | Topic | Classification | Draft result |
|---|---|---|---|
| changed-1 | Report structure | Structural | Program-area headings become mission-outcome headings |
| changed-2 | Vulnerability disclosure | Substantive | 2025 gives a detailed report-valid-remediation-bounty account |
| changed-3 | Threat visibility | Structural | 2025 gives named EDR, CyberSentry and KEV accounts |
| changed-4 | Malicious connections | Substantive | 2025 separates federal civilian and critical-infrastructure scopes |
| changed-6 | Exercises | Substantive | Election-security accumulation is replaced by a combined FY25 exercise count |
| changed-7 | Emergency communications | Substantive | 2024 subscriber growth becomes 2025 call and new-user usage |
| changed-8 | Secure by Design | Structural | 2024 pledge account becomes 2025 CPG and software-supply guidance |
| changed-9 | Artificial intelligence | Structural | 2024 dedicated heading becomes 2025 integrated mentions |
| changed-10 | Community resilience | Structural | 2024 regional-support framing becomes 2025 community, school and event accounts |

The initial draft deliberately does not claim 12 findings. The protocol's 12-finding target
depends on a full semantic topic inventory and at least ten independently supported findings.
This pair is a thin two-edition HTML series, and several candidate topics do not yet have
comparable measures across the editions.

## Candidate findings

### changed-1: Report structure

The 2024 edition uses program-area headings, while the 2025 edition uses mission-outcome headings.
The 2024 `Election Security` heading says "Ensuring the security and resilience of our nation's
election infrastructure." The 2025 `Staying Ahead of the Threat` heading says "Enhancing the
Threat Picture." This is an organization change, not evidence of a change in CISA's underlying
mission or threat assessment.

### changed-2: Vulnerability disclosure

The 2024 page reports that vulnerability researchers enabled agency remediation of over 861
vulnerabilities, 845 coordinated vulnerability disclosure cases and 427 vulnerability
advisories. The 2025 page reports more than 12,800 reports, more than 1,200 valid reports,
1,099 remediated findings and seven bug bounty programs. The 2025 report gives 90 percent
remediation of its valid-report measure.

These figures are not shown to use the same population or denominator. They are retained as a
substantive program-scale change only as a draft and require human confirmation.

### changed-3: Threat visibility

The 2025 edition reports endpoint detection across more than 60 agencies and over 500,000
endpoints, 42 CyberSentry critical-infrastructure partners and 238 high-risk KEV additions.
The 2024 page does not repeat those measures in matching panels. This is kept structural until
a full check establishes whether the accounts are new, ongoing or relocated.

### changed-4: Malicious connections

The 2024 page says protective DNS blocked 1.26 billion malicious connections targeting federal
agencies in FY24. The 2025 page says CISA blocked 2.62 billion malicious connections on the
federal civilian network and 371 million within critical infrastructure.

The two editions use different scopes: federal agencies versus federal civilian and critical
infrastructure. The figures are not directly comparable as one trend.

### changed-6: Exercises

The 2024 election-security section reports 200 tabletop exercises and more than 500 trainings
since January 2023, reaching more than 30,000 participants. The 2025 introduction reports 148
cyber and physical exercises with more than 10,000 participants. The scopes and windows differ,
so the totals are not directly comparable.

### changed-7: Emergency communications

The 2024 section reports 31,446 new GETS subscribers and 247,862 new WPS subscribers. The 2025
section reports more than two million priority calls and almost a quarter million new users.
Counts of calls, subscribers and new users describe different service activity.

### changed-8: Secure by Design

The 2024 page gives Secure by Design a dedicated section and reports more than 250 manufacturer
pledge signers. The 2025 page discusses CPG 2.0 and a software-bill-of-materials guide in its
hardening section. This finding records presentation and scope change, not a proof that
manufacturer commitments or pledge activity changed.

### changed-9: Artificial intelligence

The 2024 page has a dedicated AI section covering risk assessments, tabletop exercises, a Chief
AI Officer and security evaluations. The 2025 text has no matching standalone AI heading and
mentions AI inside broader vulnerability-disclosure context. The absence is not a dropped
program claim until the complete page and linked 2025 services are reviewed.

### changed-10: Community resilience

The 2024 page gives regional-support and emergency-communications accounts. The 2025 page adds
detailed sections for explosives training, school safety, active-shooter preparation,
conflict prevention, global events and infrastructure assessments. This is a change in section
detail and organization; it is not a complete claim about the underlying level of CISA activity.

## Topic coverage audit

| Topic | 2024 text | 2025 text | Result | Finding | Reviewed |
|---|---|---|---|---|---|
| Report structure | Program-area headings | Mission-outcome headings | Structural | changed-1 | No |
| Vulnerability disclosure | 861 remediations; 845 CVD cases; 427 advisories | 12,800 reports; 1,099 remediations; 7 bounties | Changed | changed-2 | No |
| Threat visibility | JCDC, protective DNS and incident reporting | EDR, CyberSentry and KEV metrics | Structural | changed-3 | No |
| Malicious connections | Protective DNS 1.26 billion federal-agency connections | 2.62 billion federal-civilian and 371 million critical-infrastructure connections | Changed | changed-4 | No |
| Ransomware and pre-ransomware notifications | 3,368 cumulative; 2,131 in 2024 | Not found in the extracted text reviewed | Not found | Not written up | No |
| Election security | 200 tabletop exercises and 500-plus trainings; 30,000-plus participants | No matching election-security mission section found | Not found | changed-6 | No |
| Emergency communications | GETS/WPS subscriber additions | 2 million-plus priority calls and new users | Changed | changed-7 | No |
| Secure by Design | Dedicated section and pledge | CPG 2.0 and supply-chain guidance | Structural | changed-8 | No |
| Artificial intelligence | Dedicated section | Mentioned in vulnerability disclosure | Structural | changed-9 | No |
| Community resilience | Regional support and emergency communications | Detailed community, school, event and assessment accounts | Structural | changed-10 | No |
| CISA Goes Live | Dedicated 2024 communications account | No matching 2025 heading found | Not found | Not written up | No |
| Secure Our World | Dedicated 2024 cybersecurity-awareness account | Not found in the extracted text reviewed | Not found | Not written up | No |
| Mitigating nation-state threats | Dedicated 2024 account | Threat and CyberSentry accounts; no matching heading | Structural | Not written up | No |
| Forging global alliances | Dedicated 2024 account | International partners mentioned in products and guides | Structural | Not written up | No |
| Innovation and modernization | 2024 program accounts | 2025 dedicated innovation and modernization sections | Structural | Not written up | No |

## Absence checks

Every absence claim in this draft is a result of a text match over the extracted HTML. It is
recorded as `not found by text match`, not as dropped or absent. A full linked-page and
live-content review is still required.

| Claim | 2024 check | 2025 check | What remains |
|---|---|---|---|
| Pre-ransomware metric | 2024 text has 3,368 and 2,131 | The 2025 extracted text was searched for the initiative name and ransomware | Human review of linked 2025 pages may find a continuation |
| Election-security mission section | 2024 has Election Security and Protect2024 | The 2025 extracted text was searched for election terms | Human review should confirm whether election work moved elsewhere or is not covered |
| CISA Goes Live | 2024 dedicated section | No matching 2025 heading found | Human review of current CISA page structure remains open |
| Secure Our World | 2024 dedicated section | No matching 2025 heading found | Human review should determine whether the work remains under another name |
| Artificial-intelligence heading | 2024 dedicated section | AI only appears in vulnerability and infrastructure context | Human review should search linked pages before classification |

## Open questions for Mike

1. Confirm whether 861 researcher-enabled remediations in 2024 and 1,099 valid remediations in
   2025 use comparable populations.
2. Confirm the scope of the 1.26 billion 2024 protective-DNS figure against the 2.62 billion
   2025 federal-civilian-network figure and the 371 million critical-infrastructure figure.
3. Confirm whether the election-security totals and the combined 2025 exercise count can be
   carried as a scale finding or should remain structural.
4. Decide whether 2025 community and global-event accounts are substantive additions or a
   reorganized continuation of 2024 regional-support work.
5. Confirm whether the pre-ransomware initiative, CISA Goes Live, Secure Our World and election
   security continue under other names or are not covered in 2025.
