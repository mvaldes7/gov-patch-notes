import type { ChangeItem, ChangePage, Edition, Quote, Series, SourceLink, TopChange } from "./types";

// The ODNI 2025-2026 change page is a draft based on checked source quotes.
// Other change pages remain placeholders until their reports are reviewed.

const CHECKED = "2026-12-04";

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
        "PDF, Senate Select Committee on Intelligence copy",
        "https://www.intelligence.senate.gov/wp-content/uploads/2025/05/ATA-2025-24-Mar-Unclass-Final-Final-Version.pdf",
        "mirror",
        "pdf",
      ),
    ],
    todos: ["TODO: confirm the official ODNI (dni.gov) URL for the 2025 assessment. Only the Senate copy is verified."],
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
    id: "fbi-ic3-2024",
    seriesId: "fbi-ic3",
    label: "2024",
    publishedLabel: null,
    pageCount: 47,
    previousEditionId: null,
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

const SUMMARY = "[Example summary] One plain line on what is different about this edition. Not a finding.";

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
  lightPage("fbi-ic3-2025", ["fraud-and-scams", "ransomware", "artificial-intelligence"], SUMMARY),
  lightPage("cisa-yir-2025", ["critical-infrastructure"], SUMMARY),
  lightPage("national-cyber-strategy-2026", ["federal-cyber-policy", "critical-infrastructure"], null),
];
