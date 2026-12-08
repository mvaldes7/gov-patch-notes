import type { ChangeItem, ChangePage, Edition, Quote, Series, SourceLink, TopChange } from "./types";

// The ODNI 2025-2026 and IC3 2023-2025 change pages are drafts based on checked source quotes.
// Other change pages remain placeholders until their reports are reviewed.

const CHECKED = "2026-12-08";

const link = (
  label: string,
  url: string,
  kind: SourceLink["kind"],
  format: SourceLink["format"],
  verifiedVia: SourceLink["verifiedVia"] = "curl",
): SourceLink => ({ label, url, kind, format, verifiedOn: CHECKED, verifiedVia });

export const series: Series[] = [
  {
    id: "odni-ata",
    title: "Annual Threat Assessment of the U.S. Intelligence Community",
    shortTitle: "Annual Threat Assessment",
    publisher: "Office of the Director of National Intelligence (ODNI)",
    publisherShort: "ODNI",
    cadence: "annual",
    cadenceNote: "Annual, usually March",
    kind: "Threat assessment",
    formatNote: "PDF, with page numbers",
    purpose: "The Intelligence Community's yearly public assessment of threats to the United States.",
    classificationNote: "Unclassified public version",
    topics: ["china", "russia", "iran", "north-korea", "ransomware", "artificial-intelligence", "quantum-computing"],
    topicsArePlaceholder: false,
  },
  {
    id: "fbi-ic3",
    title: "Internet Crime Report",
    shortTitle: "Internet Crime Report",
    publisher: "FBI Internet Crime Complaint Center (IC3)",
    publisherShort: "FBI IC3",
    cadence: "annual",
    cadenceNote: "Annual",
    kind: "Complaint counts and losses",
    formatNote: "PDF, with page numbers",
    purpose: "Yearly counts and losses from internet crime complaints sent to the FBI. Self-reported by victims.",
    topics: ["fraud-and-scams", "ransomware", "artificial-intelligence"],
    topicsArePlaceholder: true,
  },
  {
    id: "cisa-yir",
    title: "Year in Review",
    shortTitle: "Year in Review",
    publisher: "Cybersecurity and Infrastructure Security Agency (CISA)",
    publisherShort: "CISA",
    cadence: "annual",
    cadenceNote: "Annual",
    kind: "Agency scorecard",
    formatNote: "Web pages, cited by heading",
    purpose: "How CISA describes its own year. Web pages only, with no page numbers.",
    topics: ["critical-infrastructure"],
    topicsArePlaceholder: true,
  },
  {
    id: "national-cyber-strategy",
    title: "National cyber strategy",
    shortTitle: "National cyber strategy",
    publisher: "The White House",
    publisherShort: "The White House",
    cadence: "irregular",
    cadenceNote: "Irregular, so each new edition is an event",
    kind: "Policy statement",
    formatNote: "PDF, with page numbers",
    purpose: "The administration's statement of cyber policy. Not annual, so each new edition is an event.",
    topics: ["federal-cyber-policy", "critical-infrastructure"],
    topicsArePlaceholder: true,
  },
];

export const editions: Edition[] = [
  {
    id: "odni-ata-2025",
    seriesId: "odni-ata",
    label: "2025",
    publishedLabel: "March 2025",
    pageCount: 31,
    previousEditionId: null,
    sources: [
      link(
        "PDF, ODNI",
        "https://archive.dni.gov/files/ODNI/documents/assessments/ATA-2025-Unclassified-Report.pdf",
        "official",
        "pdf",
      ),
    ],
    todos: [],
  },
  {
    id: "odni-ata-2026",
    seriesId: "odni-ata",
    label: "2026",
    publishedLabel: "March 2026",
    pageCount: 34,
    previousEditionId: "odni-ata-2025",
    sources: [
      link(
        "PDF, ODNI",
        "https://www.dni.gov/files/ODNI/documents/assessments/ATA-2026-Unclassified-Report.pdf",
        "official",
        "pdf",
        "fetch-tool",
      ),
      link(
        "PDF, Senate Select Committee on Intelligence copy",
        "https://www.intelligence.senate.gov/wp-content/uploads/2026/03/ATA-2026-unclassified-16-Mar-FINAL.pdf",
        "mirror",
        "pdf",
      ),
    ],
    todos: [],
  },
  {
    id: "fbi-ic3-2023",
    seriesId: "fbi-ic3",
    label: "2023",
    publishedLabel: null,
    pageCount: null,
    previousEditionId: null,
    sources: [link("PDF, FBI IC3", "https://www.ic3.gov/AnnualReport/Reports/2023_IC3Report.pdf", "official", "pdf")],
    todos: ["TODO: confirm the release date for the 2023 report."],
  },
  {
    id: "fbi-ic3-2024",
    seriesId: "fbi-ic3",
    label: "2024",
    publishedLabel: null,
    pageCount: 47,
    previousEditionId: "fbi-ic3-2023",
    sources: [link("PDF, FBI IC3", "https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf", "official", "pdf")],
    todos: ["TODO: confirm the release date for the 2024 report."],
  },
  {
    id: "fbi-ic3-2025",
    seriesId: "fbi-ic3",
    label: "2025",
    publishedLabel: null,
    pageCount: 66,
    previousEditionId: "fbi-ic3-2024",
    sources: [link("PDF, FBI IC3", "https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf", "official", "pdf")],
    todos: ["TODO: confirm the release date for the 2025 report."],
  },
  {
    id: "cisa-yir-2024",
    seriesId: "cisa-yir",
    label: "2024",
    publishedLabel: null,
    pageCount: null,
    previousEditionId: null,
    sources: [link("Web page, CISA", "https://www.cisa.gov/about/2024YIR", "official", "html")],
    todos: ["TODO: confirm the publication date of the 2024 Year in Review."],
  },
  {
    id: "cisa-yir-2025",
    seriesId: "cisa-yir",
    label: "2025",
    publishedLabel: null,
    pageCount: null,
    previousEditionId: "cisa-yir-2024",
    sources: [link("Web page, CISA", "https://www.cisa.gov/about/2025YIR", "official", "html")],
    todos: ["TODO: confirm the publication date of the 2025 Year in Review."],
  },
  {
    id: "national-cyber-strategy-2023",
    seriesId: "national-cyber-strategy",
    label: "2023",
    publishedLabel: "March 2023",
    pageCount: 39,
    previousEditionId: null,
    sources: [
      link(
        "PDF, White House archive",
        "https://bidenwhitehouse.archives.gov/wp-content/uploads/2023/03/National-Cybersecurity-Strategy-2023.pdf",
        "official",
        "pdf",
      ),
    ],
    todos: [],
  },
  {
    id: "national-cyber-strategy-2026",
    seriesId: "national-cyber-strategy",
    label: "2026",
    publishedLabel: "March 2026",
    pageCount: 7,
    previousEditionId: "national-cyber-strategy-2023",
    sources: [
      link(
        "PDF, White House",
        "https://www.whitehouse.gov/wp-content/uploads/2026/03/president-trumps-cyber-strategy-for-america.pdf",
        "official",
        "pdf",
      ),
    ],
    todos: [],
  },
];

// Change pages. EXAMPLE TEXT ONLY: every title, summary, quote slot, question, reading and "Top changes" block below is a
// layout placeholder written for the design. Nothing here comes from a report, and no document has been reviewed.
// Placeholder items keep their quote and page null. The validator requires the "[Example" label on every placeholder.

const quote = (side: Quote["side"]): Quote => ({ side, text: null, page: null });
const evidence = (side: Quote["side"], text: string, page: number): Quote => ({ side, text, page });
const sectionEvidence = (side: Quote["side"], text: string, section: string): Quote => ({ side, text, page: null, section });

const item = (
  block: ChangeItem["block"],
  n: number,
  title: string,
  summary: string,
  extra: Partial<ChangeItem> = {},
): ChangeItem => ({
  id: `${block}-${n}`,
  block,
  title: `[Example title] ${title}`,
  summary: `[Example summary] ${summary}`,
  category: null,
  quotes: [],
  terms: [],
  question: null,
  placeholder: true,
  ...extra,
});

const topChanges = (): TopChange[] => [
  {
    kind: "changed",
    title: "[Example title] A topic is organized differently",
    text: "[Example text] One or two plain sentences on the most important difference, written for layout only.",
    anchor: "changed-1",
    placeholder: true,
  },
  {
    kind: "added",
    title: "[Example title] A new section appears",
    text: "[Example text] One or two plain sentences on something the newer edition adds. Not a finding.",
    anchor: "added-1",
    placeholder: true,
  },
  {
    kind: "dropped",
    title: "[Example title] A term no longer matches",
    text: "[Example text] One or two plain sentences on something with no text match in the newer edition. Not a finding.",
    anchor: "dropped-1",
    placeholder: true,
  },
];

const ataDraftPage: ChangePage = {
  editionId: "odni-ata-2026",
  themes: ["china", "russia", "iran", "north-korea", "ransomware", "artificial-intelligence", "quantum-computing"],
  summary: "The 2026 assessment reorganizes the report, consolidates cyber assessments, and gives AI and quantum computing a dedicated section.",
  topChanges: [
    {
      kind: "changed",
      title: "Report structure differs by edition",
      text: "The 2025 table of contents includes a Major state actors section; the 2026 table of contents begins its main sections with Homeland.",
      anchor: "changed-1",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Cyber coverage has a shared section in 2026",
      text: "The 2025 China profile describes the PRC as the most active and persistent cyber threat; the 2026 Cyber section opens by naming four countries and ransomware groups.",
      anchor: "changed-2",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "AI and quantum get separate subsections in 2026",
      text: "The 2025 discussion mentions AI and quantum information science in China's technology priorities; the 2026 table of contents lists separate AI and Quantum Computing subsections under Technological challenges.",
      anchor: "changed-3",
      placeholder: false,
    },
  ],
  changes: [
    {
      id: "changed-1",
      block: "changed",
      title: "The report's organization changes",
      summary: "The 2025 table of contents includes a Major state actors section. The 2026 table of contents begins its main sections with Homeland.",
      category: "structure",
      quotes: [
        evidence("previous", "MAJOR STATE ACTORS", 3),
        evidence("current", "HOMELAND", 3),
      ],
      terms: [],
      question: "How does the organization affect which subjects readers compare directly?",
      placeholder: false,
    },
    {
      id: "changed-2",
      block: "changed",
      title: "Cyber coverage is grouped differently",
      summary: "The 2025 China profile describes the PRC as the most active and persistent cyber threat. The 2026 Cyber section opens with an overview naming China, Russia, Iran, North Korea, and ransomware groups.",
      category: "structure",
      quotes: [
        evidence("previous", "The PRC remains the most active and persistent cyber threat to U.S. government, private-sector, and critical infrastructure networks.", 11),
        evidence("current", "Cyber actors from China, Russia, Iran, North Korea, and ransomware groups will continue to pose critical threats to U.S. networks and critical infrastructure.", 16),
      ],
      terms: [],
      question: "How should readers compare the 2025 country-specific cyber subsections with the 2026 cross-actor overview?",
      placeholder: false,
    },
    {
      id: "changed-3",
      block: "changed",
      title: "AI and quantum have a different place in the assessment",
      summary: "The 2025 report mentions AI and quantum information science in China's Technology discussion. The 2026 contents lists a Technological challenges section, with separate AI and Quantum Computing subsections.",
      category: "structure",
      quotes: [
        evidence("previous", "Beijing has prioritized technology sectors such as advanced power and energy, AI, biotechnology, quantum information science, and semiconductors", 13),
        evidence("current", "TECHNOLOGICAL CHALLENGES", 3),
        evidence("current", "For technology powers such as the U.S. and China, AI and quantum information science-- especially quantum computing--are at the center of this leadership competition.", 12),
      ],
      terms: [],
      question: "How does the separate treatment of AI and quantum computing change what the two reports emphasize?",
      placeholder: false,
    },
  ],
  stated: [
    {
      id: "impacts-1",
      kind: "risk",
      title: "Quantum computing and encryption",
      quote: evidence(
        "current",
        "The emergence of a cryptographically relevant quantum computer (CRQC), which no country has yet to build, threatens the encryption underpinning secure online transactions and communication.",
        13,
      ),
      reading: null,
      placeholder: false,
    },
  ],
  reviewStatus: "draft",
};

const ic3_2024DraftPage: ChangePage = {
  editionId: "fbi-ic3-2024",
  themes: ["fraud-and-scams", "ransomware"],
  summary: "The 2024 report records slightly fewer complaints than 2023 but substantially higher reported losses, while investment fraud remains the costliest crime category.",
  topChanges: [
    {
      kind: "changed",
      title: "Complaints decline while reported losses rise",
      text: "The 2024 report reports 859,532 complaints and $16.6 billion in losses, compared with 880,418 complaints and $12.5 billion in losses for 2023.",
      anchor: "changed-1",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Investment fraud becomes more costly",
      text: "The 2024 report lists $6.570 billion in investment-fraud losses, compared with $4.57 billion in the 2023 report.",
      anchor: "changed-2",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Ransomware complaints decline but remain impactful",
      text: "The 2024 report lists 2,705 ransomware complaints and $12.473 million in adjusted losses, compared with more than 2,825 complaints and $59.6 million in reported losses for 2023.",
      anchor: "changed-3",
      placeholder: false,
    },
  ],
  changes: [
    {
      id: "changed-1",
      block: "changed",
      title: "Complaint count and reported losses move in different directions",
      summary: "The 2024 report reports 859,532 complaints and $16.6 billion in losses. The 2023 report reports 880,418 complaints and $12.5 billion in losses.",
      category: "numbers",
      quotes: [
        evidence(
          "previous",
          "In 2023, IC3 received a record number of complaints from the American public: 880,418 complaints were registered, with potential losses exceeding $12.5 billion.",
          3,
        ),
        evidence(
          "current",
          "In 2024, complaints totaled 859,532, with losses of $16.6 billion, representing a 33 percent increase from 2023.",
          4,
        ),
      ],
      terms: [],
      question: "How should the lower complaint count be read alongside higher reported losses and IC3's warning that the figures are conservative?",
      placeholder: false,
    },
    {
      id: "changed-2",
      block: "changed",
      title: "Investment-fraud reported losses increase",
      summary: "The 2024 report lists $6,570,639,864 in investment-fraud losses. The 2023 report describes investment-fraud losses of $4.57 billion.",
      category: "numbers",
      quotes: [
        evidence(
          "previous",
          "The past year, investment fraud was once again the costliest type of crime tracked by IC3. Losses to investment scams rose from $3.31 billion in 2022 to $4.57 billion in 2023.",
          12,
        ),
        evidence("current", "Investment               $6,570,639,864", 10),
      ],
      terms: [],
      question: "What does the increase mean for the share of overall reported losses attributed to investment fraud?",
      placeholder: false,
    },
    {
      id: "changed-3",
      block: "changed",
      title: "Ransomware complaints and reported-loss measures change",
      summary: "The 2024 report lists 2,705 ransomware complaints and $12,473,156 in adjusted losses. The 2023 report reports more than 2,825 ransomware complaints and $59.6 million in reported losses.",
      category: "numbers",
      quotes: [
        evidence(
          "previous",
          "In 2023, ransomware incidents continued to be impactful and costly. After a brief downturn in 2022, ransomware incidents were again on the rise with over 2,825 complaints. Reported losses rose 74%, from $34.3 million to $59.6 million.",
          13,
        ),
        evidence("current", "Ransomware                          2,705     4,144     6,183", 18),
        evidence("current", "Ransomware *                                    $12,473,156", 10),
      ],
      terms: [],
      question: "Can the 2023 and 2024 loss figures be compared directly when the reports use related but different loss measures?",
      placeholder: false,
    },
  ],
  stated: [
    {
      id: "impacts-1",
      kind: "risk",
      title: "Ransomware remains a critical-infrastructure threat",
      quote: evidence(
        "current",
        "The most reported cyber threats among critical infrastructure organizations were ransomware and data breaches.",
        12,
      ),
      reading: null,
      placeholder: false,
    },
  ],
  reviewStatus: "draft",
};

const ic3DraftPage: ChangePage = {
  editionId: "fbi-ic3-2025",
  themes: ["fraud-and-scams", "ransomware", "artificial-intelligence"],
  summary: "The 2025 report records more complaints and reported losses than 2024 and adds a dedicated section on artificial intelligence used in cybercrime.",
  topChanges: [
    {
      kind: "changed",
      title: "Complaints and reported losses increase",
      text: "The 2025 report reports 1,008,597 complaints and $20.877 billion in losses, compared with 859,532 complaints and $16.6 billion in losses in 2024.",
      anchor: "changed-1",
      placeholder: false,
    },
    {
      kind: "added",
      title: "AI used in cybercrime gets a dedicated section",
      text: "The 2025 report includes a standalone Artificial Intelligence (AI) Used in Cybercrime section and reports more than 22,000 AI-related complaints.",
      anchor: "added-1",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Ransomware complaint and loss figures change",
      text: "The 2025 report lists 3,611 ransomware complaints and more than $32 million in losses; the 2024 report lists 2,705 complaints and $12.473 million in adjusted losses.",
      anchor: "changed-2",
      placeholder: false,
    },
  ],
  changes: [
    {
      id: "changed-1",
      block: "changed",
      title: "Reported complaint counts and losses change",
      summary: "The 2025 report shows 1,008,597 complaints and $20.877 billion in reported losses. The 2024 report shows 859,532 complaints and $16.6 billion in losses.",
      category: "numbers",
      quotes: [
        evidence(
          "previous",
          "In 2024, complaints totaled 859,532, with losses of $16.6 billion, representing a 33 percent increase from 2023.",
          4,
        ),
        evidence(
          "current",
          "4 Accessibility description: 2025 complaint highlights: 1,008,597 complaints; $20.877 billion in losses; 26% increase in losses from 2024; $20,699 Average Loss.",
          6,
        ),
      ],
      terms: [],
      question: "How do the changing complaint and loss totals compare when IC3 notes the limits and variability of its reported data?",
      placeholder: false,
    },
    {
      id: "added-1",
      block: "added",
      title: "A standalone AI section appears",
      summary: "The 2025 report has an Artificial Intelligence (AI) Used in Cybercrime section. It reports more than 22,000 AI-related complaints and adjusted losses exceeding $893 million.",
      category: "structure",
      quotes: [
        evidence(
          "current",
          "In 2025, IC3 received more than 22,000 complaints reporting AI-related information. Adjusted losses of these complaints exceed $893 million.",
          39,
        ),
      ],
      terms: ["Artificial Intelligence (AI) Used in Cybercrime", "AI Related"],
      question: "How should readers treat AI-related reporting when the report describes AI as a tool or descriptor used across crime types?",
      placeholder: false,
    },
    {
      id: "changed-2",
      block: "changed",
      title: "Ransomware complaint and adjusted-loss counts change",
      summary: "The 2025 report lists 3,611 ransomware complaints and more than $32 million in losses. The 2024 report lists 2,705 complaints and $12,473,156 in adjusted losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "Ransomware                          2,705     4,144     6,183", 18),
        evidence("previous", "Ransomware *                                    $12,473,156", 9),
        evidence("current", "Ransomware               3,611", 7),
        evidence("current", "Ransomware                       $32,320,105 $12,473,156 $59,641,384", 26),
      ],
      terms: [],
      question: "How do the 2025 and 2024 ransomware counts compare with the reports' notes about adjusted-loss limitations?",
      placeholder: false,
    },
  ],
  stated: [
    {
      id: "impacts-1",
      kind: "risk",
      title: "AI-enabled content can support fraud schemes",
      quote: evidence(
        "current",
        "AI-enabled synthetic content is becoming increasingly difficult to detect and easier to make, which allows criminal actors to potentially conduct successful fraud schemes against individuals, businesses, and financial institutions.",
        39,
      ),
      reading: null,
      placeholder: false,
    },
  ],
  reviewStatus: "draft",
};

const cisaDraftPage: ChangePage = {
  editionId: "cisa-yir-2025",
  themes: ["critical-infrastructure", "ransomware", "artificial-intelligence"],
  summary: "The 2025 review is organized around mission outcomes and operational resilience, while the 2024 review is organized around broad programs and agency activities.",
  topChanges: [
    {
      kind: "changed",
      title: "The 2025 report uses outcome-oriented sections",
      text: "The 2024 report uses sections such as Election Security and Artificial Intelligence. The 2025 report uses sections such as Staying Ahead of the Threat and Real World Response.",
      anchor: "changed-1",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "2025 puts more emphasis on vulnerability disclosure",
      text: "The 2025 review reports 12,800 vulnerability reports, 1,099 remediated valid findings and seven bug bounty programs.",
      anchor: "changed-2",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Operational response metrics become more prominent",
      text: "The 2025 review reports more than 30,000 triaged incidents and 148 cyber and physical exercises with more than 10,000 participants.",
      anchor: "changed-3",
      placeholder: false,
    },
  ],
  changes: [
    {
      id: "changed-1",
      block: "changed",
      title: "The report's section structure changes",
      summary: "The 2024 review presents program-area sections including Election Security, Secure by Design and Artificial Intelligence. The 2025 review presents mission-outcome sections including Staying Ahead of the Threat, Hardening the Terrain and Securing America.",
      category: "structure",
      quotes: [
        sectionEvidence(
          "previous",
          "Election Security. Ensuring the security and resilience of our nation’s election infrastructure",
          "Election Security",
        ),
        sectionEvidence(
          "current",
          "Staying Ahead of the Threat. Enhancing the Threat Picture",
          "Staying Ahead of the Threat",
        ),
      ],
      terms: [],
      question: "How does the shift from program-area sections to mission-outcome sections affect the comparison?",
      placeholder: false,
    },
    {
      id: "changed-2",
      block: "changed",
      title: "Vulnerability disclosure and remediation receive a dedicated 2025 account",
      summary: "The 2025 review describes vulnerability reports from public researchers, remediation by agencies and federal bug bounty programs.",
      category: "scope",
      quotes: [
        sectionEvidence(
          "current",
          "In FY 2025, federal agencies participating in CISA's Vulnerability Disclosure Policy Platform service received over 12,800 vulnerability reports from public security researchers, including over 1,200 valid reports, of which agencies remediated 1,099 (90%). CISA also supported four agencies in managing 7 bug bounty programs",
          "Hardening the Terrain",
        ),
      ],
      terms: ["Vulnerability Disclosure Policy Platform", "bug bounty programs"],
      question: "How do the 2025 vulnerability disclosure metrics compare with the 2024 review's cybersecurity and risk-management program highlights?",
      placeholder: false,
    },
    {
      id: "changed-3",
      block: "changed",
      title: "2025 emphasizes triaged incidents and exercises",
      summary: "The 2025 introduction reports more than 1,600 CISA products, more than 30,000 triaged incidents, 148 cyber and physical exercises and more than 10,000 participants.",
      category: "numbers",
      quotes: [
        sectionEvidence(
          "current",
          "CISA published more than 1,600 products and triaged more than 30,000 incidents reported to CISA’s 24/7 Operations Center",
          "Introduction from CISA Acting Director Gottumukkala",
        ),
        sectionEvidence(
          "current",
          "CISA conducted 148 cyber and physical security exercises with more than 10,000 participants",
          "Introduction from CISA Acting Director Gottumukkala",
        ),
      ],
      terms: [],
      question: "Do the 2025 incident and exercise totals describe a different scope than the 2024 election-assessment and cybersecurity metrics?",
      placeholder: false,
    },
  ],
  stated: [
    {
      id: "impacts-1",
      kind: "impact",
      title: "Emergency directives can reach patching or disconnection targets",
      quote: sectionEvidence(
        "current",
        "93% of more than 7,000 in-scope devices across 53 federal agencies were patched or disconnected within 54 days.",
        "Real World Response: Ready When You Need Us",
      ),
      reading: null,
      placeholder: false,
    },
  ],
  reviewStatus: "draft",
};

/** The lighter example: one item per block and nothing in impacts yet. */
const lightPage = (editionId: string, themes: ChangePage["themes"], summary: string | null): ChangePage => ({
  editionId,
  themes,
  summary,
  topChanges: topChanges(),
  changes: [
    item("changed", 1, "How the topic is organized", "A short, neutral description of the difference.", {
      category: "structure",
      quotes: [quote("previous"), quote("current")],
    }),
    item("added", 1, "A new section", "What the new section covers.", { quotes: [quote("current")] }),
    item("dropped", 1, "A term with no text match", "Shown with a neutral question.", {
      quotes: [quote("previous")],
      question: "[Example question] Is this a change in emphasis, or only in wording?",
    }),
  ],
  stated: [],
  reviewStatus: "placeholder",
});

export const changePages: ChangePage[] = [
  ataDraftPage,
  ic3_2024DraftPage,
  ic3DraftPage,
  cisaDraftPage,
  lightPage("national-cyber-strategy-2026", ["federal-cyber-policy", "critical-infrastructure"], null),
];
