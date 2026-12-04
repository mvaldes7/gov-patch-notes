import type { ChangePage, Edition, Series, SourceLink } from "./types";

// PLACEHOLDER CONTENT. Nothing in this file is a finding from any report.
// It exists so the site structure can be built and tested. Series, edition, URL and page-count metadata
// were checked on 2026-12-04; change summaries, impacts and readings are empty placeholders until a person
// reads the source and enters quoted findings (see ROADMAP.md, V1-7).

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
    publisher: "Office of the Director of National Intelligence (ODNI)",
    cadence: "annual",
    purpose: "The Intelligence Community's yearly public assessment of threats to the United States.",
    classificationNote: "Unclassified public version",
    topics: ["china", "russia", "iran", "north-korea", "ransomware", "artificial-intelligence", "quantum-computing"],
    topicsArePlaceholder: true,
  },
  {
    id: "fbi-ic3",
    title: "Internet Crime Report",
    publisher: "FBI Internet Crime Complaint Center (IC3)",
    cadence: "annual",
    purpose: "Yearly counts and losses from internet crime complaints sent to the FBI. Self-reported by victims.",
    topics: ["fraud-and-scams", "ransomware", "artificial-intelligence"],
    topicsArePlaceholder: true,
  },
  {
    id: "cisa-yir",
    title: "Year in Review",
    publisher: "Cybersecurity and Infrastructure Security Agency (CISA)",
    cadence: "annual",
    purpose: "How CISA describes its own year. Web pages only, with no page numbers.",
    topics: ["critical-infrastructure"],
    topicsArePlaceholder: true,
  },
  {
    id: "national-cyber-strategy",
    title: "National cyber strategy",
    publisher: "The White House",
    cadence: "irregular",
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

// One change page per edition that has a previous edition. All are placeholders.
const placeholderChanges = [
  { block: "changed", summary: "No change summary has been written for this edition yet.", quote: null, page: null, placeholder: true },
  { block: "added", summary: "Nothing has been entered under added.", quote: null, page: null, placeholder: true },
  { block: "dropped", summary: "Nothing has been entered under dropped.", quote: null, page: null, placeholder: true },
] as const satisfies ChangePage["changes"];

export const changePages: ChangePage[] = [
  {
    editionId: "odni-ata-2026",
    themes: ["china", "russia", "iran", "north-korea", "ransomware", "artificial-intelligence", "quantum-computing"],
    changes: [...placeholderChanges],
    stated: [],
    reading: {
      text: "UNAPPROVED-READING-SENTINEL: placeholder reading that must not appear in the built site until Mike approves it.",
      approved: false,
    },
    reviewStatus: "placeholder",
  },
  {
    editionId: "fbi-ic3-2025",
    themes: ["fraud-and-scams", "ransomware", "artificial-intelligence"],
    changes: [...placeholderChanges],
    stated: [],
    reading: null,
    reviewStatus: "placeholder",
  },
  {
    editionId: "cisa-yir-2025",
    themes: ["critical-infrastructure"],
    changes: [...placeholderChanges],
    stated: [],
    reading: null,
    reviewStatus: "placeholder",
  },
  {
    editionId: "national-cyber-strategy-2026",
    themes: ["federal-cyber-policy", "critical-infrastructure"],
    changes: [...placeholderChanges],
    stated: [],
    reading: null,
    reviewStatus: "placeholder",
  },
];
