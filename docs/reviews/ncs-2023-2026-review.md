# Source Analysis: 2023 National Cybersecurity Strategy → March 2026 Cyber Strategy (V1-4 / M2-4)

**Status:** Draft source analysis (read-only; no code changes, no Our Takes, nothing marked reviewed).
**Repo & HEAD verified:** `mvaldes7/gov-patch-notes` `main` at `9be3b92fa29cda4a8919b15617fd9ce9e63d2376` (matches expected `9be3b92`).
**Date of analysis:** December 23, 2026 (America/Los_Angeles).

> **Page-numbering note:** Every page citation below uses the **PDF page number** (1-indexed, matching `pdftotext -f N -l N`). For the 2023 PDF, printed body page numbers start at 1 on PDF p. 5 (a +4 offset from PDF page to printed page); both are shown for 2023 citations (e.g., `2023 PDF p. 12 / printed p. 8`). For the 2026 PDF, printed page numbers match PDF page numbers (pp. 2–6; p. 1 cover and p. 7 back cover are unnumbered, though `pdftotext` extracts a stray `2` on p. 7).
>
> **Calculated-figure footnote:** `* Our calculation from the printed figures; the report does not state it.` Every calculated figure in this document carries `*`.

---

## 1. Source Verification

Both official URLs match the edition records in `src/content/sample.ts` (`national-cyber-strategy-2023` at lines 189–204 and `national-cyber-strategy-2026` at lines 206–221) and returned HTTP 200 `application/pdf` with no redirects or fetch blocks.

| Field | 2023 Edition | 2026 Edition |
|---|---|---|
| **Repo Edition ID** | `national-cyber-strategy-2023` | `national-cyber-strategy-2026` |
| **Official URL** | `https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/03/National-Cybersecurity-Strategy-2023.pdf` | `https://www.whitehouse.gov/wp-content/uploads/2026/03/president-trumps-cyber-strategy-for-america.pdf` |
| **HTTP Status & Size** | HTTP 200, 600,458 bytes | HTTP 200, 790,608 bytes |
| **SHA256** | `47cc9092790e309eae9405f11e5b02178204c5a11baf88ab7e3df4f70191ad06` | `ea1ef5d8617cace166b87aaf8887172cc91e25b1bb46c6cac34e3ae2bf330e38` |
| **PDF Page Count (`pdfinfo`)** | 39 pages (matches `sample.ts` `pageCount: 39`) | 7 pages (matches `sample.ts` `pageCount: 7`) |
| **Cover Title & Date** | *National Cybersecurity Strategy* — MARCH 2023 (PDF p. 1) | *President Trump's Cyber Strategy for America* — MARCH 2026 (PDF p. 1) |
| **Publication / Letter Date** | March 1, 2023 (President Biden's letter, PDF p. 2); PDF CreationDate `2023-03-01 09:19:12 PST` | March 2026 on cover (no exact day printed in document); PDF CreationDate `2026-03-06 11:05:00 PST` |
| **Text-Layer Quality** | 39/39 pages have text layers (45 chars on p. 1 cover; 155 chars on p. 32 / printed p. 28, which is a 2-line overflow page visually confirmed; 635–3,456 chars on all other pages). Note: small-caps headings extract with spaces (e.g., `S TRATEGIC O BJECTIVE`). | **6/7 pages usable; 1 image-only content page.** PDF p. 1 (cover, 60 chars), **PDF p. 2 (50 chars — embedded full-page 665×903 image of President Trump's signed introductory letter with NO body text layer)**, PDF pp. 3–6 (2,631–3,174 chars each, full text layer), PDF p. 7 (back cover, 50 chars + White House illustration). |
| **Total Word Count** | 14,764 words* (all 39 PDF pages) | 1,687 words* (text layer only) / **1,918 words*** (including visually transcribed p. 2 letter) |

### Visual Inspection of Low-Text / Image-Only Pages (`pdftoppm` + `Read`)
- **2023 PDF p. 1:** Cover page (*NATIONAL CYBERSECURITY STRATEGY / MARCH 2023 / THE WHITE HOUSE WASHINGTON*).
- **2023 PDF p. 32 (printed p. 28):** Not an image-only page; contains 2 overflow lines ending Objective 4.6 ("organization with an unfilled position plays a part in training the next generation of cybersecurity talent.").
- **2026 PDF p. 1:** Cover page (*President Trump's / CYBER STRATEGY / for America / MARCH 2026*).
- **2026 PDF p. 2 (IMAGE-ONLY CONTENT PAGE):** Embedded scan of President Trump's signed White House introductory letter (4 paragraphs + signature). Because `pdftotext` extracts only the running header and page number (`PRESIDENT TRUMP'S CYBER STRATEGY FOR AMERICA / 2`), any text-only search silently skips this letter. Full visual transcription verified from `/workspace/qa-gpn-ncs-v1-4/renders/ncs2026-p-2.png`:
  - Paragraph 1: "Over the past year, the United States has shown the entire world that we have the most powerful, sophisticated, and technologically advanced military on earth—and it is not even close. This includes not only our overwhelming conventional military strength, but also our unparalleled non-kinetic powers."
  - Paragraph 2: "The National Cyber Strategy outlines my priorities for ensuring that America remains unrivaled in cyberspace. It calls for unprecedented coordination across government and the private sector to invest in the best technologies and continue world-class innovation, and to make the most of America's cyber capabilities for both offensive and defensive missions."
  - Paragraph 3: "Our cyber tools and operators are the best in the world—and we are empowering them to defend America by disrupting and disorienting our adversaries, and denying them a safe haven. The United States has capabilities that the rest of the world can only begin to imagine. Our warriors in cyberspace are working everyday to ensure that anyone who would seek to harm America will pay the steepest and most terrible price."
  - Paragraph 4: "This strategy is about defending the safety, security, and prosperity of the American People. As we approach the 250th anniversary of American Independence, the strategy laid out in this document will help ensure that America remains the strongest, freest, and greatest country in the history of the world, long into the future. American Power will finally stand up in cyberspace."
- **2026 PDF p. 7:** Back cover (navy background with White House illustration and "THE WHITE HOUSE / WASHINGTON").

---

## 2. Method & `AGENTS.md` Comparative Analysis Protocol Checklist

- [x] **Full page-by-page reading:** All 39 pages of 2023 and all 7 pages of 2026 (including visual inspection of 2026 p. 2) were read in full.
- [x] **Topic-level inventory first:** Built across all 5 pillars / 27 strategic objectives + Intro + Implementation (2023) and all 6 policy pillars + Letter + Intro + Moving Forward + Conclusion (2026), matched semantically across headings.
- [x] **Explicit change dimensions:** Each finding identifies the dimension(s) that changed (policy framing, actor/intent, capabilities/methods, geography/targets, policy mechanism, or structure).
- [x] **Evidence on both sides:** Every `Changed` finding cites verbatim quotes and PDF page numbers from both 2023 and 2026. Every `Added` and `Dropped` finding records exact word-boundary search terms and all pages searched (including the transcribed 2026 p. 2 letter) and uses `"not found by text match"`.
- [x] **Neutral question framing:** Because 2026 is 82.1%* shorter in pages (39 → 7) and explicitly defers operational details to "follow-on policy vehicles" (2026 PDF p. 3), every finding frames differences—especially absences—as neutral questions rather than conclusions.
- [x] **Substantive vs. structural separation:** Structural changes (document length/governance, agency/statute naming, title/format) are explicitly labeled `structural` and separated from substantive findings.
- [x] **Independent quote verification:** Every verbatim quote in this document was verified by script (`/workspace/qa-gpn-ncs-v1-4/verify-quotes.mjs`, output in `/workspace/qa-gpn-ncs-v1-4/quote-check.txt`) against its cited PDF page.
- [x] **No Our Takes, no `reviewed: true`, no repo edits.**

---

## 3. Topic Inventory

### 2023 Edition Structure (39 PDF pages; printed pp. 1–35)
- **Front Matter (PDF pp. 1–4):** Cover (p. 1), President Biden's letter dated March 1, 2023 (pp. 2–3), Table of Contents (p. 4).
- **Introduction (PDF pp. 5–10 / printed pp. 1–6):** Affirmative values-driven digital vision; Emerging Trends (AI complexity, NotPetya spillover, personal data, OT/IoT/space); Malicious Actors (PRC, Russia, Iran, DPRK, criminal ransomware syndicates); Two Fundamental Shifts (Rebalance Responsibility off end users; Realign Incentives for long-term investments); Building on Existing Policy (SolarWinds, Microsoft Exchange, NSC/ONCD, EO 14028, NSM-5, NSM-8, BIL/IRA/CHIPS).
- **Pillar One — Defend Critical Infrastructure (PDF pp. 11–17 / printed pp. 7–13):**
  - 1.1 Establish Cybersecurity Requirements (mandatory sector regulation, harmonization, affordability)
  - 1.2 Scale Public-Private Collaboration (CISA, SRMAs, ISACs/ISAOs, machine-to-machine sharing)
  - 1.3 Integrate Federal Cybersecurity Centers (JCDC, NCIJTF, CTIIC, ETAC, DCISE, NSA CCC)
  - 1.4 Update Federal Incident Response Plans and Processes (PPD-41, NCIRP, CIRCIA, CSRB)
  - 1.5 Modernize Federal Defenses (FCEB collective defense, zero trust, cloud, SBOMs, legacy removal in a decade, NSS/NSM-8)
- **Pillar Two — Disrupt and Dismantle Threat Actors (PDF pp. 18–22 / printed pp. 14–18):**
  - 2.1 Integrate Federal Disruption Activities (DOJ, DoD "defending forward," CYBERCOM, NCIJTF)
  - 2.2 Enhance Public-Private Operational Collaboration to Disrupt Adversaries (nonprofit hubs like NCFTA, temporary cells)
  - 2.3 Increase Speed and Scale of Intelligence Sharing and Victim Notification (NSA CCC, JCDC, FBI, declassification/clearances)
  - 2.4 Prevent Abuse of U.S.-Based Infrastructure (IaaS, cloud, registrars, EO 13984)
  - 2.5 Counter Cybercrime, Defeat Ransomware (4 lines of effort, CRI, JRTF, illicit crypto exchanges, AML/CFT/KYC, EO 14067, discourage ransom payments)
- **Pillar Three — Shape Market Forces to Drive Security and Resilience (PDF pp. 23–26 / printed pp. 19–22):**
  - 3.1 Hold the Stewards of Our Data Accountable (federal privacy legislation, data minimization, NIST)
  - 3.2 Drive Development of Secure IoT Devices (IoT Cybersecurity Improvement Act, IoT security labeling)
  - 3.3 Shift Liability for Insecure Software Products and Services (software liability legislation, safe harbor, SBOMs, memory-safe languages, open-source software)
  - 3.4 Use Federal Grants and Other Incentives (BIL, IRA, CHIPS, RD&D)
  - 3.5 Leverage Federal Procurement to Improve Accountability (EO 14028 contracts, DOJ Civil Cyber-Fraud Initiative / False Claims Act)
  - 3.6 Explore a Federal Cyber Insurance Backstop (catastrophic cyber insurance assessment)
- **Pillar Four — Invest in a Resilient Future (PDF pp. 27–32 / printed pp. 23–28):**
  - 4.1 Secure the Technical Foundation of the Internet (BGP, encrypted DNS, IPv6, multistakeholder SDOs)
  - 4.2 Reinvigorate Federal R&D for Cybersecurity (NSF, DOE Labs, FFRDCs; computing/AI/quantum, biotech, clean energy)
  - 4.3 Prepare for Our Post-Quantum Future (NSM-10, quantum-resistant cryptography)
  - 4.4 Secure Our Clean Energy Future (distributed energy resources, EV chargers, zero-emission transit, DOE CECA / Energy Cyber Sense)
  - 4.5 Support Development of a Digital Identity Ecosystem (NIST CHIPS program, mobile driver's licenses, fraud/COVID relief)
  - 4.6 Develop a National Strategy to Strengthen Our Cyber Workforce (ONCD strategy, NICE, CyberCorps, apprenticeships, diversity/equity)
- **Pillar Five — Forge International Partnerships to Pursue Shared Goals (PDF pp. 33–37 / printed pp. 29–33):**
  - 5.1 Build Coalitions to Counter Threats (DFI, Freedom Online Coalition, Quad, IPEF, APEP, TTC, AUKUS, Christchurch Call, European Cybercrime Centre)
  - 5.2 Strengthen International Partner Capacity (DOJ, DoD, State)
  - 5.3 Expand U.S. Ability to Assist Allies and Partners (Costa Rica, Albania, Montenegro, NATO virtual cyber incident support)
  - 5.4 Build Coalitions to Reinforce Global Norms of Responsible State Behavior (UN peacetime norms, joint attribution, consequences)
  - 5.5 Secure Global Supply Chains for ICT/OT (5G/Open RAN, NTIA, Build America Buy America, IPEF/Quad/TTC, EO 13873, EO 14034)
- **Implementation (PDF pp. 38–39 / printed pp. 34–35):** ONCD/OMB/NSC oversight, published implementation plan, annual effectiveness reporting to President and Congress, CSRB Log4j lessons learned, annual ONCD/OMB cybersecurity budget guidance.

### 2026 Edition Structure (7 PDF pages)
- **Cover (PDF p. 1):** *President Trump's Cyber Strategy for America*, March 2026.
- **Signed Presidential Letter (PDF p. 2, image-only):** Overwhelming conventional and non-kinetic military power; offensive and defensive cyber missions; disrupting/disorienting adversaries and denying safe haven; "warriors in cyberspace"; 250th anniversary of American Independence.
- **Introduction (PDF p. 3):** Cyberspace born in America; "America first in cyberspace" supporting National Security Strategy; critique of prior administrations ("tinker at the edges"); individual practical steps alongside government support; threats to families, small businesses, farmers, first responders, patients, seniors, healthcare, banking, food supply, water treatment; three claimed operations ($15B online scammers seizure, Iran nuclear infrastructure, Nicolas Maduro); six policy pillars to guide "follow-on policy vehicles."
- **Moving Forward (PDF p. 4):** Proactive disruption; non-cyber responses; fight curtailment of free speech; outcompete "low cost" AI/digital tech with embedded censorship, surveillance, and ideological bias; sanction lawless foreign hacking companies; unveil espionage, propaganda, influence operations, and cultural subversion; remove burdensome regulations; modernize systems; international engagement through diplomacy, commerce, and operations.
- **Pillars of Action (PDF pp. 4–6):**
  - **1. Shape Adversary Behavior (pp. 4–5):** Full suite of defensive and offensive cyber operations; unleash private sector with incentives to identify and disrupt adversary networks; counter surveillance state; uproot cybercrime/IP theft infrastructure and deny financial exit/safe haven; fair distribution of cost and responsibility across U.S. and allies.
  - **2. Promote Common Sense Regulation (p. 5):** Avoid "costly checklist"; streamline cyber and data regulations to reduce compliance burdens, address liability, align regulators globally; emphasize right to privacy for Americans and American data.
  - **3. Modernize and Secure Federal Government Networks (p. 5):** Post-quantum cryptography, zero-trust architecture, cloud transition; elevate cyber in government leadership and the board room; constant testing and threat hunting; prioritize National Security Systems; adopt AI-powered cybersecurity solutions; competitive procurement removing barriers to entry.
  - **4. Secure Critical Infrastructure (p. 5):** Harden critical infrastructure and IT/OT supply chains (defense critical infrastructure, energy grid, financial, telecom, data centers, water utilities, hospitals); move away from adversary vendors toward U.S. technologies; deny initial access and recover quickly; galvanize SLTT authorities as "a complement to—not a substitute for—our national cybersecurity efforts."
  - **5. Sustain Superiority in Critical and Emerging Technologies (p. 6):** Privacy from design to deployment; support security of cryptocurrencies and blockchain; post-quantum cryptography and secure quantum computing; secure AI technology stack including data centers; AI-enabled cyber tools to detect/divert/deceive; rapidly adopt agentic AI for defense and disruption; cyber diplomacy for generative and agentic AI; counter foreign AI platforms that censor, surveil, and mislead.
  - **6. Build Talent and Capacity (p. 6):** Cyber workforce as "strategic asset"; pragmatic, accessible pipeline across academia, vocational/technical schools, corporations, and venture capital; eliminate roadblocks across industry, academia, government, and military.
- **Conclusion (PDF p. 6) & Back Cover (PDF p. 7).**

---

## 4. Draft Findings Inventory

**Summary counts:** 23 total findings — **20 substantive** (11 Changed, 4 Added, 5 Dropped/absence-candidates) and **3 structural** (3 Changed-structural).

### A. Changed — Substantive (11)

#### `changed-1` (Substantive) — Regulatory posture shifts from mandatory sector requirements to deregulation and streamlining
- **Dimensions:** Policy framing; regulatory mechanism.
- **2023 assessment:** Concludes voluntary approaches have been insufficient and commits to mandatory, performance-based cybersecurity regulations across critical infrastructure sectors, seeking new statutory authorities from Congress where gaps exist (while also calling to harmonize duplicative rules).
  > "While voluntary approaches to critical infrastructure cybersecurity have produced meaningful improvements, the lack of mandatory requirements has resulted in inadequate and inconsistent outcomes." (2023 PDF p. 12 / printed p. 8)
  > "Where Federal departments and agencies have gaps in statutory authorities to implement minimum cybersecurity requirements or mitigate related market failures, the Administration will work with Congress to close them." (2023 PDF p. 12 / printed p. 8)
- **2026 assessment:** Frames regulation primarily as a compliance burden to cut and streamline, with no mention of new mandatory sector rules or new statutory regulatory authorities.
  > "We will remove burdensome, ineffective regulations so that our industry partners innovate quickly in emerging technologies." (2026 PDF p. 4)
  > "Cyber defense should not be reduced to a costly checklist that delays preparedness, action, and response. We will streamline cyber regulations to reduce compliance burdens, address liability, and better align regulators and industry globally." (2026 PDF p. 5)
- **Neutral question:** Will follow-on policy vehicles roll back existing sector-specific cybersecurity mandates (such as TSA pipeline/rail/aviation or EPA water rules), or focus mainly on harmonizing overlapping compliance checklists?

#### `changed-2` (Substantive) — Responsibility and software liability shift from vendor-liability legislation to individual practical steps and regulatory streamlining
- **Dimensions:** Policy framing; allocation of responsibility.
- **2023 assessment:** Makes "rebalancing responsibility" away from individuals and small organizations one of two fundamental shifts, and calls for Congressional legislation shifting liability onto software makers with an adaptable safe harbor.
  > "Our collective cyber resilience cannot rely on the constant vigilance of our smallest organizations and individual citizens." (2023 PDF p. 8 / printed p. 4)
  > "The Administration will work with Congress and the private sector to develop legislation establishing liability for software products and services. Any such legislation should prevent manufacturers and software publishers with market power from fully disclaiming liability by contract, and establish higher standards of care for software in specific high-risk scenarios." (2023 PDF p. 25 / printed p. 21)
- **2026 assessment:** Expects citizens to take practical self-protection steps alongside government action, and mentions "address liability" only once in the context of streamlining regulations. Software liability legislation, safe harbor, and duty of care are not found by text match (searched `software liability`, `safe harbor`, `duty of care`, `disclaim liability`, `shift liability`, `rebalance` across all 7 PDF pages including p. 2 visual letter).
  > "Every American should take practical steps to protect themselves and their families in cyberspace, but America’s citizens do not stand alone." (2026 PDF p. 3)
  > "We will streamline cyber regulations to reduce compliance burdens, address liability, and better align regulators and industry globally." (2026 PDF p. 5)
- **Neutral question:** Does "address liability" in Pillar 2 mean limiting corporate cyber liability (e.g., for incident-sharing or defensive disruption) rather than expanding software-vendor liability as 2023 proposed?

#### `changed-3` (Substantive) — Offensive cyber posture and private-sector disruption expand beyond "defending forward" and nonprofit collaboration hubs
- **Dimensions:** Capabilities and methods; public-private operational roles.
- **2023 assessment:** Emphasizes DOJ/NCIJTF law enforcement and DoD "defending forward," with private-sector operational collaboration channeled through nonprofit hubs (such as NCFTA) supporting Federal agencies that hold the authorities to act.
  > "The Department of Defense’s strategic approach of defending forward has helped generate insights on threat actors, identify and expose malware, and disrupt malicious activity before it could affect its intended targets." (2023 PDF p. 18 / printed p. 14)
  > "Private sector partners are encouraged to come together and organize their efforts through one or more nonprofit organizations that can serve as hubs for operational collaboration with the Federal Government, such as the National Cyber-Forensics and Training Alliance (NCFTA)." (2023 PDF p. 19 / printed p. 15)
- **2026 assessment:** Explicitly highlights offensive cyber operations, non-kinetic military powers, non-cyber retaliation, and creating incentives to "unleash the private sector" to identify and disrupt adversary networks directly.
  > "It calls for unprecedented coordination across government and the private sector to invest in the best technologies and continue world-class innovation, and to make the most of America's cyber capabilities for both offensive and defensive missions." (2026 PDF p. 2 [image-only page; visually verified])
  > "We will not confine our responses to the “cyber” realm." (2026 PDF p. 4)
  > "We will deploy the full suite of U.S. government defensive and offensive cyber operations. We will unleash the private sector by creating incentives to identify and disrupt adversary networks and scale our national capabilities." (2026 PDF p. 4)
- **Neutral question:** What legal authorities or guardrails will follow-on policy vehicles set for private-sector incentives to "identify and disrupt adversary networks"?

#### `changed-4` (Substantive) — Artificial intelligence moves from emerging risk and R&D topic to an operational pillar featuring agentic AI and AI-stack security
- **Dimensions:** Capabilities and methods; strategic priority.
- **2023 assessment:** Treats AI primarily as a driver of system complexity/risk and as one component of Federal cybersecurity RD&D.
  > "The widespread introduction of artificial intelligence systems—which can act in ways unexpected to even their own creators—is heightening the complexity and risk associated with many of our most important technological systems." (2023 PDF p. 6 / printed p. 2)
  > "Departments and agencies will direct RD&D projects to advance cybersecurity and resilience in areas such as artificial intelligence, operational technologies and industrial control systems, cloud infrastructure, telecommunications, encryption, system transparency, and data analytics used in critical infrastructure." (2023 PDF p. 28 / printed p. 24)
- **2026 assessment:** Makes AI central to federal network defense, active disruption, infrastructure protection, and cyber diplomacy, explicitly naming generative AI, agentic AI, and the AI technology stack.
  > "We will work to adopt AI-powered cybersecurity solutions to defend federal networks and deter intrusions at scale." (2026 PDF p. 5)
  > "And we will secure the AI technology stack—including our data centers—and promote innovation in AI security. We will swiftly implement AI-enabled cyber tools to detect, divert, and deceive threat actors. We will rapidly adopt and promote agentic AI in ways that securely scale network defense and disruption." (2026 PDF p. 6)
- **Neutral question:** How will agencies operationalize and govern "agentic AI" for network defense and disruption while managing the unexpected-behavior risks flagged in 2023?

#### `changed-5` (Substantive) — Cryptocurrency and blockchain shift from illicit-finance threat vector to supported technology
- **Dimensions:** Threat vs. policy framing.
- **2023 assessment:** References cryptocurrency exclusively in the context of DPRK revenue generation, ransomware extortion, illicit exchanges, and enforcing AML/CFT and KYC controls under EO 14067.
  > "Our approach will also include targeting the illicit cryptocurrency exchanges on which ransomware operators rely and improving international implementation of standards for combatting virtual asset illicit finance." (2023 PDF p. 21 / printed p. 17)
  > "Over the long term, the United States will support implementation of international AML/CFT standards globally to mitigate the use of cryptocurrencies for illicit activities that undermine our national interest as part of our efforts to implement EO 14067, “Ensuring Responsible Development of Digital Assets.”" (2023 PDF p. 22 / printed p. 18)
- **2026 assessment:** Positions cryptocurrencies and blockchain under Pillar 5 as technologies whose security the U.S. will support. Terms `AML`, `CFT`, `KYC`, `know-your-customer`, `virtual currency`, and `virtual asset` are not found by text match across all 7 PDF pages (including p. 2 visual letter).
  > "We will build secure technologies and supply chains that protect user privacy from design to deployment, including supporting the security of cryptocurrencies and blockchain technologies." (2026 PDF p. 6)
- **Neutral question:** Does the 2026 framing signal a shift in Federal priority from AML/CFT enforcement on digital assets toward securing crypto/blockchain infrastructure, or do illicit-finance efforts continue in separate Treasury/DOJ vehicles?

#### `changed-6` (Substantive) — International strategy shifts from multilateral coalitions, UN norms, and human rights to "America First" diplomacy and allied burden-sharing
- **Dimensions:** Policy framing; international partnerships.
- **2023 assessment:** Dedicates Pillar 5 (5 objectives) to multilateral coalitions (DFI, Freedom Online Coalition, UN peacetime norms, Budapest Convention, Quad, IPEF, APEP, TTC, AUKUS, NATO), partner capacity-building, and human-rights-anchored Internet freedom.
  > "We must ensure the Internet remains open, free, global, interoperable, reliable, and secure—anchored in universal values that respect human rights and fundamental freedoms." (2023 PDF p. 3)
  > "We have used multilateral processes such as the United Nations (UN) Group of Governmental Experts and Open-Ended Working Group to develop a framework that includes a set of peacetime norms and confidence-building measures, which all UN member states have affirmed in the UN General Assembly." (2023 PDF p. 33 / printed p. 29)
- **2026 assessment:** Drops the standalone international pillar, frames cyber policy as "putting America first in cyberspace," and emphasizes fair cost- and responsibility-sharing with allies. Named multilateral bodies (`United Nations`, `UN`, `NATO`, `DFI`, `Declaration for the Future`, `Freedom Online`, `Budapest`, `Quad`, `IPEF`, `APEP`, `AUKUS`, `TTC`, `Christchurch`) and `human rights` are not found by text match across all 7 PDF pages (including p. 2 visual letter).
  > "This strategy is a continuation of President Trump’s actions, and directly supports the National Security Strategy by putting America first in cyberspace." (2026 PDF p. 3)
  > "Defending cyberspace and safeguarding freedom is a collective effort—the distribution of cost and responsibility must be fair across the U.S. and allies who share our democratic values." (2026 PDF p. 5)
- **Neutral question:** Will U.S. cyber diplomacy continue participating in existing multilateral coalitions (such as NATO cyber defense, the Quad, or UN cyber processes) under a stricter allied burden-sharing standard, or shift primarily to bilateral arrangements?

#### `changed-7` (Substantive) — Technology supply chains shift from allied "trusted vendors" diversification to explicit replacement of adversary vendors with U.S. technologies
- **Dimensions:** Policy framing; supply-chain scope.
- **2023 assessment:** Calls for developing critical components "at home or in close coordination with allies and partners" and shifting supply chains to "partner countries and trusted vendors" (citing Open RAN, IPEF, Quad, TTC, and Build America, Buy America).
  > "Critical inputs, components, and systems must increasingly be developed at home or in close coordination with allies and partners who share our vision of an open, free, global, interoperable, reliable, and secure Internet." (2023 PDF p. 36 / printed p. 32)
- **2026 assessment:** Explicitly emphasizes moving away from adversary vendors toward U.S. technologies and securing American technology dominance.
  > "We must move away from adversary vendors and products, promoting and employing U.S. technologies." (2026 PDF p. 5)
- **Neutral question:** How will follow-on supply-chain rules balance "employing U.S. technologies" against allied-vendor sourcing in sectors like telecom and critical-infrastructure OT?

#### `changed-8` (Substantive) — Federal procurement shifts from compliance enforcement (False Claims Act / CCFI) to competitive procurement and removing barriers to entry
- **Dimensions:** Policy mechanism.
- **2023 assessment:** Uses Federal contracting as a compliance and enforcement lever, highlighting EO 14028 contract standards and DOJ's Civil Cyber-Fraud Initiative (CCFI) under the False Claims Act.
  > "The Civil Cyber-Fraud Initiative (CCFI) uses DOJ authorities under the False Claims Act to pursue civil actions against government grantees and contractors who fail to meet cybersecurity obligations." (2023 PDF p. 26 / printed p. 22)
- **2026 assessment:** Focuses procurement reform on speed, competition, and lowering barriers to entry. `False Claims` and `Civil Cyber-Fraud` / `CCFI` are not found by text match across all 7 PDF pages (including p. 2 visual letter).
  > "Working across the government to modernize and create competitive procurement processes, we will remove barriers to entry so that the government can buy and use the best technology." (2026 PDF p. 5)
- **Neutral question:** Will removing procurement barriers to entry ease existing Federal cybersecurity contracting requirements (such as EO 14028 attestations or FedRAMP), or run alongside continued False Claims Act enforcement?

#### `changed-9` (Substantive) — Cyber workforce elevates to a standalone pillar shifting from diversity/equity and Federal programs to vocational schools and venture capital
- **Dimensions:** Policy framing; talent-pipeline channels.
- **2023 assessment:** Places workforce as Objective 4.6 under Pillar 4, tasking ONCD with a National Cyber Workforce and Education Strategy built on NICE, CyberCorps, and apprenticeships, and emphasizing diversity and underrepresented communities.
  > "Women, people of color, first-generation professionals and immigrants, individuals with disabilities, and LGBTQI+ individuals are among the communities which are underrepresented in the field. Addressing systemic inequities and overcoming barriers that inhibit diversity in the cyber workforce is both a moral necessity and a strategic imperative." (2023 PDF p. 31 / printed p. 27)
- **2026 assessment:** Elevates workforce to standalone Pillar 6 ("Build Talent and Capacity") and broadens named channels to vocational/technical schools, corporations, and venture capital. Terms `diversity`, `diversify`, `equitable`, `equity`, `inclusive`, `underrepresented`, `women`, `people of color`, `LGBTQI`, and `disabilities` are not found by text match across all 7 PDF pages (including p. 2 visual letter).
  > "It must be pragmatic and accessible—reconciling and taking advantage of existing avenues within academia, vocational and technical schools, corporations, and venture capital opportunities—to educate and train our existing cyber workforce across industries and occupations, and to recruit the next generation to design and deploy exquisite cyber technologies and solutions." (2026 PDF p. 6)
- **Neutral question:** What concrete role is envisioned for "venture capital opportunities" and vocational/technical schools in building the public and private cyber workforce?

#### `changed-10` (Substantive) — State, local, Tribal, and territorial (SLTT) role reframed as an explicit "complement, not a substitute"
- **Dimensions:** Policy framing; federal–SLTT division of labor.
- **2023 assessment:** Integrates SLTT governments across collaborative defense, incident response, JRTF ransomware support, federal grant programs, and clean-energy deployment, noting their limited resources.
  > "When incidents occur, Federal response efforts must be coordinated and tightly integrated with private sector and State, local, Tribal, and territorial (SLTT) partners." (2023 PDF p. 11 / printed p. 7)
- **2026 assessment:** Addresses SLTT authorities in one sentence under Pillar 4, explicitly bounding their role relative to national efforts.
  > "We will galvanize the role of state, local, Tribal, and territorial authorities as a complement to—not a substitute for—our national cybersecurity efforts." (2026 PDF p. 5)
- **Neutral question:** Does the "complement, not a substitute" framing foreshadow Federal preemption of divergent state cyber/data regulations (linking to Pillar 2) or changes in Federal SLTT cybersecurity grant programs?

#### `changed-11` (Substantive) — Named threat actors shift from China, Russia, Iran, North Korea, and ransomware syndicates to generic "adversaries" plus Iran, Maduro, and online scammers
- **Dimensions:** Actor and intent; threat framing.
- **2023 assessment:** Names and profiles the PRC ("broadest, most active, and most persistent threat"), Russia (NotPetya, 2022 Ukraine invasion), Iran, DPRK, and criminal ransomware syndicates.
  > "The People’s Republic of China (PRC) now presents the broadest, most active, and most persistent threat to both government and private sector networks and is the only country with both the intent to reshape the international order and, increasingly, the economic, diplomatic, military, and technological power to do so." (2023 PDF p. 7 / printed p. 3)
  > "Russia remains a persistent cyber threat as it refines its cyber espionage, attack, influence, and disinformation capabilities to coerce sovereign countries, harbor transnational criminal actors, weaken U.S. alliances and partnerships, and subvert the rules-based international system." (2023 PDF p. 7 / printed p. 3)
- **2026 assessment:** Refers to unnamed "adversaries and cybercriminals" and "lawless foreign hacking companies" throughout the pillars; the only named foreign state or individual is in an introductory passage citing three U.S. operations (scammers, Iran's nuclear infrastructure, and Nicolas Maduro). `China`, `PRC`, `Beijing`, `Russia`, `Russian`, `Moscow`, `Ukraine`, `North Korea`, `DPRK`, and `ransomware` are not found by text match across all 7 PDF pages (including p. 2 visual letter).
  > "Whether destroying online scammers’ networks and seizing $15 billion of their stolen money, supporting a globe-spanning operation to obliterate Iran’s nuclear infrastructure, or leaving our adversaries blind and uncomprehending during a flawless military operation to bring international narco-terrorist Nicolas Maduro to justice, adversaries are on notice that America’s cyber operators and tools are the best in the world and can be swiftly and effectively deployed to defend America’s interests." (2026 PDF p. 3)
- **Neutral question:** Does omitting China, Russia, and North Korea by name reflect a deliberate diplomatic choice in a short public strategy, or will country-specific threat priorities appear in classified or follow-on policy vehicles?

---

### B. Added — Substantive (4)

#### `added-1` (Substantive) — Data centers explicitly added to critical infrastructure and AI technology stack protection
- **Dimensions:** Geography and targets; infrastructure scope.
- **2026 assessment:** Names data centers both in Pillar 4's list of critical infrastructure to harden and in Pillar 5's AI technology stack commitment.
  > "We will identify, prioritize, and harden America’s critical infrastructure and secure its supply chains, including defense critical infrastructure and adjacent vendors, private companies, networks, and services—such as the energy grid, financial and telecommunication systems, data centers, water utilities, and hospitals—securing information and operational technology supply chains." (2026 PDF p. 5)
  > "And we will secure the AI technology stack—including our data centers—and promote innovation in AI security." (2026 PDF p. 6)
- **2023 absence check:** `data center`, `data centers`, `datacenter` — **not found by text match** across all 39 PDF pages of 2023. (2023 discusses "cloud computing industry" and "cloud infrastructure" on pp. 13, 20, 28, but never names data centers.)
- **Neutral question:** Will follow-on policy vehicles designate AI data centers as a distinct critical infrastructure subsector or apply tailored physical and cyber supply-chain standards to them?

#### `added-2` (Substantive) — Countering foreign AI platforms, embedded ideological bias, and "cultural subversion"
- **Dimensions:** Threat framing; information environment.
- **2026 assessment:** Introduces a new strategic focus on fighting curtailment of free speech, outcompeting "low cost" foreign AI platforms with embedded censorship/surveillance/ideological bias, and unveiling "cultural subversion."
  > "We will fight the curtailment of free speech. We will outcompete adversaries who sell “low cost” AI and digital technologies that carry embedded censorship, surveillance, and ideological bias." (2026 PDF p. 4)
  > "We will unveil and embarrass online espionage, destructive propaganda and influence operations, and cultural subversion." (2026 PDF p. 4)
  > "We will secure the data, infrastructure, and models that underpin U.S. leadership in AI and we will call out and frustrate the spread of foreign AI platforms that censor, surveil, and mislead their users." (2026 PDF p. 6)
- **2023 absence check:** `foreign AI`, `low cost`, `ideological`, `cultural subversion` — **not found by text match** across all 39 PDF pages of 2023. (2023 addresses disinformation, influence campaigns, and autocratic censorship/surveillance of the Internet on pp. 5, 7, 28, but not foreign AI platforms, ideological bias, or cultural subversion.)
- **Neutral question:** Which tools (export controls, procurement bans, diplomacy, or public attribution) will be used to "call out and frustrate the spread of foreign AI platforms"?

#### `added-3` (Substantive) — Elevating cybersecurity in the corporate "board room"
- **Dimensions:** Policy framing; private-sector governance.
- **2026 assessment:** Explicitly adds corporate board-level elevation alongside government leadership under Pillar 3.
  > "We will work to elevate the importance of cyber in government leadership and in the board room." (2026 PDF p. 5)
- **2023 absence check:** `board room`, `boardroom`, `board of directors` — **not found by text match** across all 39 PDF pages of 2023.
- **Neutral question:** Will elevating cyber in the board room rely on voluntary executive engagement, or revisit governance/disclosure mechanisms while Pillar 2 streamlines compliance rules?

#### `added-4` (Substantive) — Operational deterrence claims: $15B scammer seizure, Iran nuclear infrastructure, and Nicolas Maduro
- **Dimensions:** Capabilities and methods; deterrence messaging.
- **2026 assessment:** Leads the strategy with three named operational claims—seizing $15 billion from online scammers, supporting an operation against Iran's nuclear infrastructure, and blinding adversaries during a military operation targeting Nicolas Maduro—to signal U.S. cyber capability and willingness to act.
  > "Whether destroying online scammers’ networks and seizing $15 billion of their stolen money, supporting a globe-spanning operation to obliterate Iran’s nuclear infrastructure, or leaving our adversaries blind and uncomprehending during a flawless military operation to bring international narco-terrorist Nicolas Maduro to justice, adversaries are on notice that America’s cyber operators and tools are the best in the world and can be swiftly and effectively deployed to defend America’s interests." (2026 PDF p. 3)
- **2023 absence check:** `scammer`, `scammers`, `$15 billion`, `Maduro`, `Venezuela`, `narco-terrorist` — **not found by text match** across all 39 PDF pages of 2023. (2023 cites defensive/law-enforcement examples like SolarWinds, Microsoft Exchange, Emotet, Log4j, and Shields Up.)
- **Neutral question:** Does highlighting offensive/military cyber operations in a public strategy signal a broader shift toward public deterrence messaging rather than quiet disruption?

---

### C. Dropped / Absence Candidates — Substantive (5)

> **Editorial note for Mike:** Because the 2026 strategy is only 7 PDF pages (82.1%* shorter) and defers operational detail to "follow-on policy vehicles" (2026 PDF p. 3), each item below is an **absence candidate** verified as **not found by text match** across all 7 PDF pages (including the visually transcribed p. 2 letter). Mike should decide whether to keep these 5 as `Dropped` findings (with neutral question framing) or move any of them to coverage-only rows.

#### `dropped-1` (Substantive — absence candidate) — Ransomware strategy, Counter-Ransomware Initiative (CRI), and Joint Ransomware Task Force (JRTF)
- **2023 assessment:** Dedicates Objective 2.5 to a four-line-of-effort ransomware campaign naming the 30+ country CRI, the CISA/FBI-led JRTF, and strong discouragement of ransom payments.
  > "Given ransomware’s impact on key critical infrastructure services, the United States will employ all elements of national power to counter the threat along four lines of effort: (1) leveraging international cooperation to disrupt the ransomware ecosystem and isolate those countries that provide safe havens for criminals; (2) investigating ransomware crimes and using law enforcement and other authorities to disrupt ransomware infrastructure and actors; (3) bolstering critical infrastructure resilience to withstand ransomware attacks; and (4) addressing the abuse of virtual currency to launder ransom payments." (2023 PDF p. 21 / printed p. 17)
- **2026 absence check:** `ransomware`, `Counter-Ransomware`, `CRI`, `JRTF`, `ransom` — **not found by text match** across all 7 PDF pages (including p. 2 visual letter). (2026 addresses "cybercrime" and "uproot criminal infrastructure and deny financial exit and safe haven" broadly on pp. 4–5.)
- **Neutral question:** Are the Counter-Ransomware Initiative, JRTF, and ransom-payment policy being folded into broader anti-cybercrime disruption, or retired?

#### `dropped-2` (Substantive — absence candidate) — Software-security tooling (SBOMs, memory-safe languages, open-source software), IoT labeling, and cyber insurance backstop
- **2023 assessment:** Dedicates Pillar 3 objectives to IoT security labeling (3.2), SBOMs, memory-safe languages, and open-source software security (3.3), and exploring a Federal catastrophic cyber insurance backstop (3.6).
  > "Through the expansion of IoT security labels, consumers will be able to compare the cybersecurity protections offered by different IoT products, thus creating a market incentive for greater security across the entire IoT ecosystem." (2023 PDF p. 24 / printed p. 20)
  > "The Administration will assess the need for and possible structures of a Federal insurance response to catastrophic cyber events that would support the existing cyber insurance market." (2023 PDF p. 26 / printed p. 22)
- **2026 absence check:** `SBOM`, `SBOMs`, `Bill of Material`, `memory-safe`, `open-source`, `open source`, `secure-by-design`, `IoT`, `Internet of Things`, `labeling`, `insurance`, `backstop` — **not found by text match** across all 7 PDF pages (including p. 2 visual letter).
- **Neutral question:** Are market-shaping programs like IoT labeling, SBOMs, memory-safe language adoption, and a catastrophic cyber insurance backstop continuing at the agency level, or deprioritized under Pillar 2's regulatory streamlining?

#### `dropped-3` (Substantive — absence candidate) — Clean energy grid cybersecurity (EV chargers, distributed energy resources, decarbonization)
- **2023 assessment:** Dedicates Objective 4.4 ("Secure Our Clean Energy Future") to securing distributed energy resources, smart grid systems, EV chargers, zero-emission transit, and DOE's CECA and Energy Cyber Sense programs.
  > "The Administration is coordinating the work of stakeholders across the Federal Government, industry, and SLTT to deploy a secure, interoperable network of electric vehicle chargers, zero-emission fueling infrastructure, and zero-emission transit and school buses." (2023 PDF p. 30 / printed p. 26)
- **2026 absence check:** `clean energy`, `renewable`, `decarboniz*`, `electric vehicle`, `smart grid`, `zero-emission` — **not found by text match** across all 7 PDF pages (including p. 2 visual letter). (2026 p. 5 lists "the energy grid" as critical infrastructure without clean-energy framing.)
- **Neutral question:** Does replacing "clean energy future" with "the energy grid" reflect a policy shift away from clean-energy-specific cyber programs, or simply concise high-level wording?

#### `dropped-4` (Substantive — absence candidate) — Internet technical foundation cleanup (BGP, DNS, IPv6, SDOs) and digital identity ecosystem
- **2023 assessment:** Dedicates Objective 4.1 to mitigating BGP, unencrypted DNS, and slow IPv6 adoption alongside multistakeholder SDOs, and Objective 4.5 to building a privacy-preserving digital identity ecosystem (including mobile driver's licenses).
  > "We must take steps to mitigate the most urgent of these pervasive concerns such as Border Gateway Protocol vulnerabilities, unencrypted Domain Name System requests, and the slow adoption of IPv6." (2023 PDF p. 28 / printed p. 24)
  > "The Federal Government will encourage and enable investments in strong, verifiable digital identity solutions that promote security, accessibility and interoperability, financial and social inclusion, consumer privacy, and economic growth." (2023 PDF p. 30 / printed p. 26)
- **2026 absence check:** `BGP`, `Border Gateway`, `DNS`, `Domain Name System`, `IPv6`, `SDO`, `Standards Developing`, `digital identity`, `mobile driver`, `credential` — **not found by text match** across all 7 PDF pages (including p. 2 visual letter).
- **Neutral question:** Will Federal work on Internet routing/protocol security (BGP/DNS/IPv6) and digital identity standards continue through NIST and technical agencies despite not appearing in the 7-page strategy?

#### `dropped-5` (Substantive — absence candidate) — Federal incident-response architecture (CIRCIA, CSRB, NCIRP) and BIL/IRA/CHIPS grant-linked cybersecurity
- **2023 assessment:** Dedicates Objective 1.4 to CIRCIA mandatory incident reporting, codifying the Cyber Safety Review Board (CSRB), and updating the NCIRP ("a call to one is a call to all"), and Objective 3.4 to tying cybersecurity into BIL, IRA, and CHIPS grant programs.
  > "CIRCIA will require covered entities in critical infrastructure sectors to report covered cyber incidents to CISA within hours." (2023 PDF p. 16 / printed p. 12)
  > "The Administration will work with Congress to pass legislation to codify the CSRB within DHS and provide it the authorities it needs to carry out comprehensive reviews of significant incidents." (2023 PDF p. 16 / printed p. 12)
- **2026 absence check:** `CIRCIA`, `CSRB`, `Cyber Safety Review Board`, `NCIRP`, `PPD`, `Bipartisan Infrastructure`, `Inflation Reduction`, `CHIPS`, `grant`, `grants` — **not found by text match** across all 7 PDF pages (including p. 2 visual letter). (2026 p. 5 states generally: "in the event of an incident, we must be able to recover quickly.")
- **Neutral question:** How will CIRCIA incident-reporting rulemaking, post-incident review bodies, and Federal infrastructure grant conditions be handled under Pillar 2's push to streamline cyber regulations?

---

### D. Structural / Editorial Changes (3)

#### `changed-12` (Structural) — Document length, pillar count, and implementation governance compress from 39 pages / 27 objectives to 7 pages / 6 pillars deferring to "follow-on policy vehicles"
- **2023 structure:** 39 PDF pages (35 printed body pages, 14,764 words*), 5 Pillars, 27 Strategic Objectives, and a dedicated Implementation section assigning ONCD, OMB, and NSC to publish an implementation plan, report annually to the President and Congress, and issue annual budget guidance.
  > "Under the oversight of NSC staff and in coordination with OMB, ONCD will coordinate implementation of this strategy. ONCD will work with interagency partners to develop and publish an implementation plan to set out the Federal lines of effort necessary to implement this strategy." (2023 PDF p. 38 / printed p. 34)
- **2026 structure:** 7 PDF pages (4 printed body pages + 1 image-only signed letter + covers, 1,918 words* including p. 2 letter — an 82.1%* reduction in pages and 87.0%* reduction in words*), 6 Policy Pillars, zero sub-objectives, and no Implementation section.
  > "It explains the Administration’s priorities, summarized in six policy pillars, which will guide action and resourcing through the follow-on policy vehicles." (2026 PDF p. 3)
- **Neutral question:** When will the "follow-on policy vehicles" be published, and which office will coordinate implementation and public progress reporting?

#### `changed-13` (Structural) — Specific federal agencies, operational centers, statutes, and executive orders are omitted by name in 2026
- **2023 structure:** Explicitly names ONCD, CISA, OMB, NIST, NSA, FBI, DOJ, DHS, DOE, DoD, U.S. Cyber Command, State, Treasury, NSF, NTIA, SRMAs, JCDC, NCIJTF, CTIIC, ISACs/ISAOs, EO 14028, NSM-5, NSM-8, NSM-10, CIRCIA, BIL, IRA, and CHIPS across 29 of 39 pages.
  > "CISA is the national coordinator for critical infrastructure security and resilience. In this role, CISA coordinates with Sector Risk Management Agencies (SRMAs) to enable the Federal Government to scale its coordination with critical infrastructure owners and operators across the United States." (2023 PDF p. 14 / printed p. 10)
- **2026 structure:** Refers generically to "the U.S. government," "regulators," "government leadership," and "the military." None of those named agencies, centers, statutes, or executive orders are found by text match across all 7 PDF pages (including p. 2 visual letter).
- **Neutral question:** Is omitting agency names simply a stylistic choice for a 7-page presidential vision document, or does it leave interagency lead roles open to reorganization in follow-on orders?

#### `changed-14` (Structural) — Title, presidential branding, and image-only introductory letter format
- **2023 structure:** Titled *National Cybersecurity Strategy* (March 2023); President Biden's signed letter (PDF pp. 2–3, dated March 1, 2023) has a searchable text layer.
- **2026 structure:** Titled *President Trump's Cyber Strategy for America* (March 2026; internal letter on p. 2 also refers to "The National Cyber Strategy"); President Trump's signed letter on PDF p. 2 is an embedded image with no searchable body text layer.
  > "The National Cyber Strategy outlines my priorities for ensuring that America remains unrivaled in cyberspace." (2026 PDF p. 2 [image-only page; visually verified])
- **Neutral question:** None (purely structural/accessibility observation; flagged so researchers and automated tools do not silently skip p. 2).

---

## 5. Topic Coverage Audit (Both Editions)

Every major section, pillar, and strategic objective of both the 2023 (39-page) and 2026 (7-page) editions is mapped below. All rows remain `reviewed: false`.

| # | Topic | 2023 PDF Pages | 2026 PDF Pages | Result | Finding ID | Note |
|---|---|---|---|---|---|---|
| 1 | Strategic vision, length, pillars & implementation governance | 1–5, 8–10, 38–39 | 1–4, 6 | `changed` | `changed-12`, `changed-14` | Structural: 39 pp. / 5 pillars / 27 objectives / ONCD-OMB-NSC implementation vs. 7 pp. / 6 pillars / "follow-on policy vehicles". 2026 p. 2 is image-only. |
| 2 | Critical infrastructure regulation & harmonization (Obj. 1.1 / Pillar 2) | 11–13 | 4–5 | `changed` | `changed-1` | Mandatory sector regulations & new statutory authority vs. removing burdensome regulations & "common sense" streamlining. |
| 3 | Responsibility allocation & software liability (Shift 1, Obj. 3.3 / Pillar 2) | 8–9, 23–25 | 3, 5 | `changed` | `changed-2` | Rebalancing off end users + software liability legislation & safe harbor vs. individual practical steps + "address liability" via streamlining. |
| 4 | Core critical infrastructure sectors (energy, finance, water, healthcare, food, telecom) | 6–8, 11–13 | 3, 5 | `no-material-change` | — | Both prioritize protecting energy, finance, water, healthcare/hospitals, food supply, and telecom/OT. (Data centers added in `added-1`; regulatory shift in `changed-1`.) |
| 5 | Data centers & AI infrastructure as critical infrastructure (Pillar 4 & 5) | — | 5, 6 | `added` | `added-1` | `data center(s)` not found by text match in 2023 (39 pp. searched). |
| 6 | Public-private collaboration & federal cyber centers (Obj. 1.2, 1.3) | 14–15 | 2, 4 | `changed` | `changed-13` | Structural: both call for deep public-private coordination, but CISA, SRMAs, ISACs/ISAOs, JCDC, NCIJTF, CTIIC are not found by text match in 2026. |
| 7 | Federal incident response (NCIRP, CIRCIA, CSRB) (Obj. 1.4) | 15–16, 38 | — | `not-found` | `dropped-5` | `CIRCIA`, `CSRB`, `NCIRP`, `PPD` not found by text match in 2026 (7 pp. incl. visual p. 2). 2026 p. 5 notes fast incident recovery generally. |
| 8 | Federal network modernization: zero trust, cloud & National Security Systems (Obj. 1.5 / Pillar 3) | 11, 16–17 | 5 | `no-material-change` | — | Both prioritize zero-trust architecture, cloud transition, legacy modernization, and NSS security. (2026 adds AI-powered defense in `changed-4`, board room in `added-3`, and competitive procurement in `changed-8`.) |
| 9 | Corporate "board room" cyber governance (Pillar 3) | — | 5 | `added` | `added-3` | `board room` / `boardroom` / `board of directors` not found by text match in 2023 (39 pp. searched). |
| 10 | Offensive cyber, non-cyber response & private-sector disruption (Obj. 2.1, 2.2 / Pillar 1) | 18–19 | 2, 4 | `changed` | `changed-3` | Shifts from DoD "defending forward" + NCFTA nonprofit hubs to explicit offensive cyber, non-kinetic/non-cyber response, and incentives unleashing private-sector disruption. |
| 11 | Threat intelligence sharing, victim notification & U.S. infrastructure abuse (Obj. 2.3, 2.4) | 20–21 | 4–5 | `open` | — | 2023 details JCDC/NSA CCC intelligence sharing, clearances, and EO 13984 IaaS abuse rules; 2026 refers broadly to detecting/confronting adversaries before breach and uprooting criminal infrastructure without naming these mechanisms. Needs human call on whether subsumed or absent. |
| 12 | Named state & criminal threat actors (Intro / Moving Forward) | 6–8 | 3–4 | `changed` | `changed-11` | China/PRC, Russia/Ukraine, North Korea/DPRK, and ransomware not found by text match in 2026; 2026 names Iran, Maduro, and online scammers in operational claims. |
| 13 | Operational deterrence claims ($15B scammers, Iran nuclear, Maduro) (Intro) | — | 3 | `added` | `added-4` | `scammer(s)`, `$15 billion`, `Maduro`, `narco-terrorist` not found by text match in 2023 (39 pp. searched). |
| 14 | Ransomware, CRI & JRTF (Obj. 2.5) | 7–8, 21–22, 34 | — | `not-found` | `dropped-1` | `ransomware`, `Counter-Ransomware`, `CRI`, `JRTF`, `ransom` not found by text match in 2026 (7 pp. incl. visual p. 2). |
| 15 | Cryptocurrency & blockchain (Obj. 2.5 / Pillar 5) | 7, 18, 21–22 | 6 | `changed` | `changed-5` | Shifts from illicit-finance/ransomware AML/CFT vector (EO 14067) to supporting the security of cryptocurrencies and blockchain. |
| 16 | Personal data privacy (Obj. 3.1 / Pillars 2 & 5) | 23–24 | 5, 6 | `no-material-change` | — | Both affirm strong privacy protections ("right to privacy for Americans and American data", 2026 p. 5; "protect user privacy from design to deployment", 2026 p. 6). Note: 2023 calls for federal data-minimization legislation; 2026 does not name legislation. |
| 17 | IoT security labeling, SBOMs, memory-safe languages, open-source & cyber insurance backstop (Obj. 3.2, 3.3, 3.6) | 17, 24–26 | — | `not-found` | `dropped-2` | `IoT`, `labeling`, `SBOM`, `memory-safe`, `open-source`, `insurance`, `backstop` not found by text match in 2026 (7 pp. incl. visual p. 2). |
| 18 | Federal grants & RD&D (BIL, IRA, CHIPS, NSF, DOE Labs) (Obj. 3.4, 4.2) | 25–29 | 4 | `not-found` | `dropped-5` | `BIL`, `IRA`, `CHIPS`, `grant(s)`, `NSF`, `National Lab` not found by text match in 2026; 2026 p. 4 cites leveraging "our private sector research base". |
| 19 | Federal procurement & accountability (Obj. 3.5 / Pillar 3) | 26 | 5 | `changed` | `changed-8` | Shifts from EO 14028 compliance & DOJ False Claims Act / CCFI enforcement to competitive procurement and removing barriers to entry. |
| 20 | Internet technical foundation (BGP, DNS, IPv6, SDOs) & digital identity (Obj. 4.1, 4.5) | 27–28, 30–31 | — | `not-found` | `dropped-4` | `BGP`, `DNS`, `IPv6`, `SDO`, `digital identity`, `mobile driver`, `credential` not found by text match in 2026 (7 pp. incl. visual p. 2). |
| 21 | Artificial intelligence & agentic AI (Intro, Obj. 4.2 / Pillars 3 & 5) | 6, 27–29 | 4, 5, 6 | `changed` | `changed-4` | Expands from emerging risk & RD&D topic to AI-powered defense, AI-enabled disruption, agentic/generative AI, and AI stack security. |
| 22 | Foreign AI platforms, free speech, ideological bias & cultural subversion (Moving Forward, Pillar 5) | 5, 7, 28 | 4, 6 | `added` | `added-2` | `foreign AI`, `low cost`, `ideological`, `cultural subversion` not found by text match in 2023 (39 pp. searched). |
| 23 | Post-quantum cryptography & quantum computing (Obj. 4.3 / Pillars 3 & 5) | 27, 29 | 5, 6 | `no-material-change` | — | Both prioritize post-quantum / quantum-resistant cryptography adoption across federal systems and quantum security. |
| 24 | Clean energy grid cybersecurity (Obj. 4.4) | 5, 9, 29–30 | — | `not-found` | `dropped-3` | `clean energy`, `renewable`, `decarboniz*`, `electric vehicle`, `smart grid`, `zero-emission` not found by text match in 2026 (7 pp. incl. visual p. 2). |
| 25 | Cyber workforce & talent pipeline (Obj. 4.6 / Pillar 6) | 31–32 | 6 | `changed` | `changed-9` | Elevated to standalone Pillar 6; adds vocational/technical schools and venture capital; `diversity`/`equity`/underrepresented-group framing not found by text match in 2026. |
| 26 | International coalitions, norms, partner capacity & human rights (Obj. 5.1–5.4 / Intro, Pillar 1) | 3, 5, 33–36 | 3–6 | `changed` | `changed-6` | Shifts from named multilateral bodies (UN, NATO, DFI, Quad, AUKUS, Budapest) & human rights to "America first" diplomacy and fair allied burden-sharing. |
| 27 | ICT/OT supply chains & vendor sourcing (Obj. 5.5 / Pillar 4) | 36–37 | 4, 5, 6 | `changed` | `changed-7` | Shifts from domestic + allied "trusted vendors" (Open RAN, IPEF/Quad/TTC) to moving away from adversary vendors toward U.S. technologies. |
| 28 | State, local, Tribal & territorial (SLTT) role (Pillar 1, 3, 4 / Pillar 4) | 2, 8, 11, 21, 25, 30 | 5 | `changed` | `changed-10` | Reframed as "a complement to—not a substitute for—our national cybersecurity efforts." |

---

## 6. Calculated Figures Inventory

Every calculated figure in this analysis carries `*` and the repo's standard footnote: `* Our calculation from the printed figures; the report does not state it.`

| Figure | Derivation | Source Figures |
|---|---|---|
| `14,764 words*` | Word count of `pdftotext` output across all 39 PDF pages of 2023 | 2023 PDF pp. 1–39 |
| `1,687 words*` | Word count of `pdftotext` output across all 7 PDF pages of 2026 (excluding image-only p. 2 body) | 2026 PDF pp. 1–7 |
| `1,918 words*` | Word count of 2026 text layer plus visually transcribed p. 2 letter (231 words*) | 2026 PDF pp. 1–7 + visual p. 2 |
| `82.1%*` (page reduction) | `(39 - 7) / 39 = 82.05%` (5.57x* ratio) | 2023: 39 PDF pp.; 2026: 7 PDF pp. |
| `87.0%*` (word reduction) | `(14,764 - 1,918) / 14,764 = 87.01%` | 2023 vs. 2026 (incl. p. 2 visual letter) |

---

## 7. Open Questions for Mike

1. **Dropped / absence candidates (`dropped-1` through `dropped-5`):** Because 2026 is a 7-page presidential vision document that explicitly defers detail to "follow-on policy vehicles" (p. 3), should we keep these 5 major absent 2023 programs (ransomware/CRI/JRTF; IoT labeling/SBOMs/insurance backstop; clean energy; BGP/DNS/IPv6 & digital identity; CIRCIA/CSRB/grants) as `Dropped` findings with neutral question framing, or move some/all of them to coverage-only `not-found` rows so the change page focuses strictly on the 15 head-to-head `Changed` + `Added` substantive findings?
2. **2026 PDF p. 2 image-only quote handling:** Two quotes in this analysis (`changed-3` and `changed-14`) come from President Trump's signed introductory letter on 2026 PDF p. 2, which is an embedded image with no searchable text layer. Should the published change page include a short source note on p. 2 (similar to the IC3 p. 4 image-text note) and cite p. 2 visually, or restrict published quotes to searchable text pages (pp. 3–6)?
3. **Executive "Top changes" (3-block summary) selection:** When Builder implements the draft page, my recommended top 3 substantive shifts to highlight are: (a) `changed-1` (mandatory regulation → deregulation / "common sense" streamlining), (b) `changed-3` (defending forward / nonprofit hubs → explicit offensive cyber & unleashing private-sector disruption), and (c) `changed-4` (AI from risk/R&D → agentic AI, AI-powered defense, and AI-stack/data-center security). Confirm if Mike prefers a different top 3 (e.g., `changed-6` international/America First or `changed-2` software liability).
4. **2026 exact publication date:** The 2026 cover prints `MARCH 2026` with no day; PDF metadata CreationDate is `Fri Mar 6 11:05:00 2026 PST`. Confirm keeping `publishedLabel: "March 2026"` as already set in `src/content/sample.ts:209`.

---

## 8. NOT CHECKED (and Why)

- **Follow-on 2026 policy vehicles or White House press releases / fact sheets:** Not fetched or analyzed; scope was the two official strategy PDFs named in `src/content/sample.ts`.
- **2023 National Cybersecurity Strategy Implementation Plan (July 2023 / Version 2 May 2024):** Not part of the edition records in `sample.ts`; excluded from this edition-to-edition comparison.
- **External verification of 2026 p. 3 operational claims** ($15B scammer seizure, Iran nuclear infrastructure operation, Nicolas Maduro operation): Not fact-checked against outside news/DOJ/DoD records; quoted strictly as claims made by the 2026 strategy itself.
- **Codebase build/tests/UI:** Not run because this task is a read-only source analysis with zero repo edits.
