import type { ChangePage, Edition, Quote, Series, SourceLink } from "./types";

// The ODNI 2025-2026 and CISA 2024-2025 change pages are reviewed; the IC3 and National Cyber Strategy change pages are drafts based on checked source quotes.
// Every change page now carries checked source quotes; none is a placeholder.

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
    topicsArePlaceholder: false,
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
    readerNote:
      "The jump from the March 2023 strategy to the March 2026 strategy is expected. No new national cyber strategy was released in 2024 or 2025. Related documents did come out, such as the May 2024 Implementation Plan Version 2, but they are not strategy editions.",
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
    publishedLabel: "March 2024",
    pageCount: 34,
    previousEditionId: null,
    sources: [
      link("PDF, FBI IC3", "https://www.ic3.gov/AnnualReport/Reports/2023_IC3Report.pdf", "official", "pdf"),
      // IC3 public service announcement I-031824-PSA (March 18, 2024): "On 03/06/2024, the FBI Internet Crime Complaint Center (IC3) released the 2023 IC3 Annual Report."
      { ...link("Release notice, FBI IC3 (I-031824-PSA)", "https://www.ic3.gov/PSA/2024/PSA240318", "official", "html", "fetch-tool"), verifiedOn: "2026-12-11" },
    ],
    todos: [],
  },
  {
    id: "fbi-ic3-2024",
    seriesId: "fbi-ic3",
    label: "2024",
    publishedLabel: "April 2025",
    pageCount: 47,
    previousEditionId: "fbi-ic3-2023",
    sources: [
      link("PDF, FBI IC3", "https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf", "official", "pdf"),
      // FBI National Press Office, April 23, 2025: "FBI Releases Annual Internet Crime Report".
      { ...link("Press release, FBI (April 23, 2025)", "https://www.fbi.gov/news/press-releases/fbi-releases-annual-internet-crime-report", "official", "html"), verifiedOn: "2026-12-11" },
    ],
    todos: [],
  },
  {
    id: "fbi-ic3-2025",
    seriesId: "fbi-ic3",
    label: "2025",
    publishedLabel: "April 2026",
    pageCount: 66,
    previousEditionId: "fbi-ic3-2024",
    sources: [
      link("PDF, FBI IC3", "https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf", "official", "pdf"),
      // FBI National Press Office, April 6, 2026: "Cryptocurrency and AI Scams Bilk Americans of Billions" ("FBI releases annual internet crime complaint report").
      { ...link("Press release, FBI (April 6, 2026)", "https://www.fbi.gov/news/press-releases/cryptocurrency-and-ai-scams-bilk-americans-of-billions", "official", "html"), verifiedOn: "2026-12-13" },
    ],
    todos: [],
  },
  {
    id: "cisa-yir-2024",
    seriesId: "cisa-yir",
    label: "2024",
    publishedLabel: "December 2024",
    pageCount: null,
    previousEditionId: null,
    sources: [
      link("Web page, CISA", "https://www.cisa.gov/about/2024YIR", "official", "html"),
      // CISA press release, December 16, 2024: "2024 Year in Review Highlights CISA’s Achievements in Reducing Risk and Building Resilience in Cybersecurity and Critical Infrastructure Security" ("Today, ... CISA released its 2024 Year in Review").
      { ...link("Press release, CISA (December 16, 2024)", "https://www.cisa.gov/news-events/news/2024-year-review-highlights-cisas-achievements-reducing-risk-and-building-resilience-cybersecurity", "official", "html"), verifiedOn: "2026-12-16" },
    ],
    todos: [],
  },
  {
    id: "cisa-yir-2025",
    seriesId: "cisa-yir",
    label: "2025",
    publishedLabel: "February 2026",
    pageCount: null,
    previousEditionId: "cisa-yir-2024",
    sources: [
      link("Web page, CISA", "https://www.cisa.gov/about/2025YIR", "official", "html"),
      // CISA press release, February 11, 2026: "CISA’s 2025 Year in Review: Driving Security and Resilience Across Critical Infrastructure" ("unveiled its 2025 Year in Review today").
      { ...link("Press release, CISA (February 11, 2026)", "https://www.cisa.gov/news-events/news/cisas-2025-year-review-driving-security-and-resilience-across-critical-infrastructure", "official", "html"), verifiedOn: "2026-12-16" },
    ],
    todos: [],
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

const evidence = (side: Quote["side"], text: string, page: number, source?: Quote["source"]): Quote =>
  source ? { side, text, page, source } : { side, text, page };
// A quote carries a short note shown beside its page, for example which column of a table it is from.
const withNote = (q: Quote, note?: string): Quote => (note ? { ...q, note } : q);
// Cells copied from a printed table are labelled as a table extraction, not a quote.
const tableEvidence = (side: Quote["side"], text: string, page: number, note?: string): Quote =>
  withNote({ side, text, page, kind: "table" }, note);
// Text printed on a chart or panel, such as "47% Increase in Losses from 2023".
const chartEvidence = (side: Quote["side"], text: string, page: number, note?: string): Quote =>
  withNote({ side, text, page, kind: "chart" }, note);
// Chart text printed as an image: it is not in the PDF text layer, so scripts/verify-quotes cannot match it and a person checks it on the page.
const imageEvidence = (side: Quote["side"], text: string, page: number, note: string): Quote => ({
  side,
  text,
  page,
  kind: "chart",
  inTextLayer: false,
  note,
});
// Text printed inside an image, such as the signed introductory letter on p. 2 of the 2026 Cyber Strategy PDF,
// which has no text layer. A text search cannot find it, so a person checks it on the rendered page.
const letterImage = (side: Quote["side"], text: string, page: number, note: string): Quote => ({
  side,
  text,
  page,
  inTextLayer: false,
  note,
});
const sectionEvidence = (side: Quote["side"], text: string, section: string): Quote => ({ side, text, page: null, section });

// The ODNI Annual Threat Assessment 2025 to 2026 comparison, rebuilt with the comparative
// analysis protocol in AGENTS.md (roadmap V6-6). Every quote below was checked against the
// text of the official PDFs: the 2025 edition (31 pages) and the 2026 edition (34 pages).
// Page numbers are the pages printed in the source documents.
//
// Findings are classified: "substantive" where the assessment itself changed, "structural"
// where only the organization or the terminology changed. The page was reviewed on Dec 11, 2026.
// Our Take renders only with Mike's approval (approved, approvedBy and approvedOn).
//
// The 2026 PDF on dni.gov has no text layer on pages 1, 21, 24, 29, 32 and 34. Quotes from those pages
// were checked against the Senate Select Committee copy, which has a text layer.
const ataDraftPage: ChangePage = {
  editionId: "odni-ata-2026",
  themes: ["china", "russia", "iran", "north-korea", "ransomware", "artificial-intelligence", "quantum-computing", "critical-infrastructure", "fraud-and-scams"],
  summary:
    "The 2026 report is organized by region rather than by actor, assesses AI and quantum computing as cross-cutting challenges, and states what it judges about Taiwan, Iran and adversary cooperation.",
  topChanges: [
    {
      kind: "changed",
      title: "The report now says what it expects for Taiwan, and when",
      text: "The 2025 edition describes the PLA's progress on capabilities to seize Taiwan and gives no timing. The 2026 edition assesses that Chinese leaders do not currently plan to execute an invasion in 2027 and have no fixed timeline for unification.",
      anchor: "changed-8",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Iran's weapons status is restated after a war, not after a strike",
      text: "The 2025 edition assesses that Iran is not building a nuclear weapon. The 2026 edition describes Iran's position before Operation Epic Fury, confirms strike damage at Natanz, and says it is monitoring Iran's weapons-related capabilities and actions.",
      anchor: "changed-11",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Adversary cooperation is now framed by its limits",
      text: "The 2025 edition says cooperation among China, Russia, Iran and North Korea has been growing more rapidly in recent years. The 2026 edition says the concept of adversary alignment overstates the depth of cooperation, and that the relationships are limited and primarily bilateral.",
      anchor: "changed-7",
      placeholder: false,
    },
  ],
  changes: [
    {
      id: "changed-1",
      block: "changed",
      title: "China's AI position is now assessed directly",
      summary:
        "The 2025 edition states a Chinese strategy to displace the United States as the world's most influential AI power by 2030, inside China's Technology discussion. The 2026 edition gives AI its own section and calls China the most capable competitor in the AI space, aiming to displace the United States as the global AI leader by 2030.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "China almost certainly has a multifaceted, national-level strategy designed to displace the United States as the world’s most influential AI power by 2030.",
          13,
        ),
        evidence("current", "China is the most capable competitor in the AI space, and aims to displace the U.S. as the global AI leader by 2030.", 13),
      ],
      terms: [],
      question: "Does the 2026 report treat China's AI ambitions as a broader technology competition, or as one actor's position inside one?",
      placeholder: false,
      classification: "substantive",
      topic: "Artificial intelligence",
      dimensions: ["capabilities", "framing"],
      previousAssessment:
        "AI appears as one of several technology sectors Beijing has prioritized, inside the China profile, with a national strategy designed to displace the United States as the world's most influential AI power by 2030.",
      currentAssessment:
        "AI is a section of the report in its own right. China is described as the most capable competitor in the AI space and as aiming to displace the United States as the global AI leader by 2030, in a section that opens by saying leadership in emerging technologies is increasingly defining global power and influence.",
      change:
        "The same 2030 goal is carried over, but it is now assessed as a cross-cutting technology challenge rather than one line in a country profile, and it is stated in the same terms as the United States' own position.",
      significance:
        "A reader comparing the two editions sees the same ambition for 2030 carried into a different part of the report, which changes how much weight to give the China profile against the technology section.",
      numericNote: "The 2030 date is the target year in both editions. No other quantity is compared.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-2",
      block: "changed",
      title: "The synthetic opioid death toll, and the two windows it covers",
      summary:
        "The 2025 edition counts more than 52,000 synthetic opioid deaths in the 12 months ending in October 2024 and calls the fall in overdose deaths a nearly 33 percent decrease on CDC provisional data. The 2026 edition counts more than 38,000 deaths in the 12 months from September 2024 to September 2025 and calls it a nearly 30 percent decrease, on CDC data.",
      category: "numbers",
      quotes: [
        evidence(
          "previous",
          "Fentanyl and other synthetic opioids remain the most lethal drugs trafficked into the United States, causing more than 52,000 U.S. deaths in a 12-month period ending in October 2024.",
          5,
        ),
        evidence(
          "current",
          "Fentanyl and other synthetic opioids remain the most lethal of drugs trafficked into the country, causing more than 38,000 U.S. deaths during the 12-month period from September 2024 to September 2025.",
          5,
        ),
        evidence(
          "previous",
          "This represents a nearly 33 percent decrease in synthetic opioid-related overdose deaths compared to the same reporting time frame the previous year, according to CDC provisional data, and may be because of the availability and accessibility of naloxone.",
          5,
        ),
        evidence("current", "This represents a nearly 30 percent decrease in synthetic opioid-related overdose deaths, according to CDC data.", 5),
      ],
      terms: [],
      question: "How much of the fall in the reported death toll is a change in the measurement window rather than a change in the underlying trend?",
      placeholder: false,
      classification: "substantive",
      topic: "Synthetic opioids",
      dimensions: ["scale"],
      previousAssessment:
        "Fentanyl and synthetic opioids are the deadliest drugs trafficked into the United States, with more than 52,000 deaths in the 12 months ending in October 2024. Overdose deaths fell by nearly 33 percent on CDC provisional data, which the report links to the availability and accessibility of naloxone.",
      currentAssessment:
        "The same drugs are described as the most lethal of those trafficked into the country, with more than 38,000 deaths in the 12 months from September 2024 to September 2025, and a nearly 30 percent decrease in synthetic opioid-related overdose deaths, on CDC data.",
      change:
        "The two editions count the deaths over different 12-month windows and cite different CDC data vintages, so the two totals and the two percentages are not the same measurement repeated.",
      significance:
        "The reported death toll falls by more than 14,000 between the editions, but the windows and the data series are not the same, so the change cannot be read as the effect of one year of policy.",
      numericNote:
        "The 2025 figure covers the 12 months ending in October 2024 and calls the change a nearly 33 percent decrease in CDC provisional data. The 2026 figure covers September 2024 to September 2025 and calls it a nearly 30 percent decrease in CDC data. The windows and the data series differ, so the totals and the percentages are not directly comparable.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-3",
      block: "changed",
      title: "Fentanyl precursor supply, and what Beijing agreed to halt",
      summary:
        "Both editions name China and India as the primary source countries for fentanyl precursor chemicals and pill pressing equipment. The 2026 edition adds that, after a meeting in October 2025, Beijing agreed to halt the flow of precursors to North America, issued an industry advisory notice and established a new export licence requirement, and that traffickers keep circumventing the controls.",
      category: "scope",
      quotes: [
        evidence("previous", "China remains the primary source country for illicit fentanyl precursor chemicals and pill pressing equipment, followed by India.", 6),
        evidence("current", "China and India remain the primary source countries for illicit fentanyl precursor chemicals and pill pressing equipment.", 6),
        evidence(
          "current",
          "Following a meeting in October 2025 between the U.S. President and Chinese President Xi in Busan, South Korea, Beijing agreed to halt the flow of fentanyl precursor chemicals to North America",
          6,
        ),
      ],
      terms: [],
      question: "Does the agreement change what the report expects of fentanyl supply, or does the circumvention it describes keep the earlier assessment intact?",
      placeholder: false,
      classification: "substantive",
      topic: "Fentanyl precursors",
      dimensions: ["framing", "policy"],
      previousAssessment:
        "China is the primary source country for illicit fentanyl precursor chemicals and pill pressing equipment, followed by India. Mexico-based chemical brokers are described as circumventing international controls through mislabeled shipments and unregulated dual-use chemicals.",
      currentAssessment:
        "China and India remain the primary source countries. The edition adds a bilateral agreement in which Beijing agreed to halt the flow of precursors to North America, issued an industry advisory notice to China-based companies and established a new export licence requirement for certain precursors, and notes that Indian officials signaled willingness to deepen counternarcotics engagement in January 2026, while Mexico-based traffickers continue to circumvent the controls.",
      change:
        "The supply assessment now sits alongside a stated action by one of the two source countries, and a second source country is added to the enforcement effort.",
      significance:
        "A reader tracking the supply chain now has a supplier-side action to compare with continued circumvention, instead of a standing list of source countries.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-4",
      block: "changed",
      title: "Migration: larger declines, and a new surge risk",
      summary:
        "The 2025 edition says the number of migrants trying to reach the United States dropped significantly from January 2025, and puts 2024 border encounters 14 percent lower year on year. The 2026 edition puts January 2026 encounters down 83.8 percent year on year and 2025 down 79 percent, and adds that instability in Cuba and Haiti will almost certainly continue through 2026, creating a risk of migration surges.",
      category: "numbers",
      quotes: [
        evidence(
          "previous",
          "The total number of migrants trying to reach the United States has dropped significantly since January 2025 due to a surge in border security enforcement.",
          8,
        ),
        evidence(
          "current",
          "Based on CBP data, January 2026's monthly encounters are down 83.8 percent compared to January 2025. Encounters declined 79 percent in 2025 compared to 2024.",
          7,
        ),
        evidence(
          "current",
          "Instability and significant hardships for the populaces in several countries, particularly Cuba and Haiti, almost certainly will continue in 2026, creating the risk of potential migration surges from each of these countries if conditions worsen.",
          7,
        ),
      ],
      terms: [],
      question: "What would have to change for the surges the 2026 edition describes to arrive?",
      placeholder: false,
      classification: "substantive",
      topic: "Migration",
      dimensions: ["scale", "likelihood"],
      previousAssessment:
        "Migrant attempts dropped significantly from January 2025 with a surge in border security enforcement. Law-enforcement encounters at the U.S.-Mexico border were 14 percent lower in 2024 than in 2023, and Southwest Border Patrol apprehensions in January 2025 were 85 percent lower than a year earlier.",
      currentAssessment:
        "Encounters keep falling: January 2026 was 83.8 percent below January 2025, and 2025 was 79 percent below 2024. The edition adds that instability in Cuba and Haiti will almost certainly continue in 2026 and create a risk of migration surges, that policy or travel changes in transit countries could trigger unexpected spikes, and that human smugglers keep adapting to enforcement.",
      change:
        "The decline is now a series of larger year-on-year percentages, and the edition adds an explicit surge risk and two named sources of it.",
      significance:
        "A reader comparing the two editions sees a continuous decline in the numbers and a new condition in the 2026 text that the decline could reverse.",
      numericNote:
        "The 2025 edition compares law-enforcement encounters for 2024 and Border Patrol apprehensions for January 2025. The 2026 edition compares CBP monthly and annual encounter counts for January 2026 and for 2025. These are different counts, so the percentages are not one series continued.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-5",
      block: "changed",
      title: "Which domestic attack scenario the report calls most likely",
      summary:
        "The 2025 edition describes ISIS's ability to reach into the Homeland to inspire and enable attacks, and names the New Orleans attacker. The 2026 edition names the scenario it considers most likely: U.S.-based lone offenders, such as the New Orleans attacker and the June 2025 Boulder, Colorado attacker, and adds that teenage Islamist extremists accounted for a significant portion of U.S.-based plotting in 2025.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "The New Year’s Day attacker in New Orleans was influenced by ISIS propaganda, and separately, an Afghan national was arrested in October for planning an election day attack in the name of ISIS, highlighting ISIS’s ability to reach into the Homeland to both inspire and enable attacks.",
          6,
        ),
        evidence(
          "current",
          "While al-Qa‘ida and ISIS maintain the intent to launch operations targeting the U.S., the most likely terrorist attack scenario in the Homeland involves U.S.-based lone offenders—such as the New Orleans attacker on New Year’s Day in 2025 and the perpetrator of the attack on a pro-Israel gathering in Boulder, Colorado in June 2025.",
          9,
        ),
      ],
      terms: [],
      question: "What does a most-likely-scenario judgment tell a reader that an example of past plotting does not?",
      placeholder: false,
      classification: "substantive",
      topic: "Domestic terrorism",
      dimensions: ["likelihood", "framing"],
      previousAssessment:
        "ISIS can reach into the Homeland to both inspire and enable attacks. The New Year's Day attacker in New Orleans was influenced by ISIS propaganda, and an Afghan national was arrested in October for planning an election day attack in the name of ISIS.",
      currentAssessment:
        "The most likely terrorist attack scenario in the Homeland involves U.S.-based lone offenders, with the New Orleans attacker and the attacker of the June 2025 pro-Israel gathering in Boulder, Colorado given as examples. The edition adds that teenage Islamist extremists were responsible for a significant portion of U.S.-based plotting in 2025, and that border-based encounters with terrorists seeking to attack the Homeland have fallen to a handful since January.",
      change:
        "The core judgment is consistent across the two editions: al-Qa‘ida and ISIS keep the intent to attack the United States, and the Homeland threat runs through people inspired by foreign terrorist ideology. The change is that the 2026 edition explicitly ranks U.S.-based lone offenders as the most likely attack scenario, and adds teenage Islamist extremists as a significant portion of U.S.-based plotting in 2025.",
      significance:
        "A reader should not take this as a new threat picture. The change is in the kind of statement: an explicit ranking of scenarios is different from examples of past plots, and the teenage-plotter point is new to the 2026 edition.",
      reviewerNote:
        "The 2026 quote now carries the full sentence, which names al-Qa‘ida and ISIS as well as the lone-offender scenario. Read in full, the 2026 statement is materially close to the 2025 judgment, so this finding records only the explicit most-likely ranking and the teenage-plotter addition.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-6",
      block: "changed",
      title: "China and Russia in space",
      summary:
        "The 2025 edition says China has eclipsed Russia as a space leader and is poised to compete with the United States as the world's leader in space. The 2026 edition says China has eclipsed Russia as the key U.S. competitor in space, describes Russia as a capable space power whose industry suffers from systemic underfunding, quality control issues, sanctions and export controls, and adds that competitors will probably seek ways to counter larger U.S. space architectures, which it says will introduce new escalatory risks.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "China has eclipsed Russia as a space leader and is poised to compete with the United States as the world’s leader in space by deploying increasingly capable interconnected multi-sensor systems and working toward ambitious scientific and strategic goals.",
          15,
        ),
        evidence("current", "China has eclipsed Russia as the key U.S. competitor in space.", 15),
        evidence(
          "current",
          "Russia remains a capable space power, even while its space industry suffers from systemic underfunding, quality control issues, international sanctions, and export controls.",
          15,
        ),
      ],
      terms: [],
      question: "How much of the change in the space assessment is about the rivals' own capability, and how much about U.S. space architecture?",
      placeholder: false,
      classification: "substantive",
      topic: "Space competition",
      dimensions: ["capabilities", "framing"],
      previousAssessment:
        "China has eclipsed Russia as a space leader and is poised to compete with the United States as the world's leader in space by deploying increasingly capable interconnected multi-sensor systems.",
      currentAssessment:
        "China has eclipsed Russia as the key U.S. competitor in space. Russia remains a capable space power even while its space industry suffers from systemic underfunding, quality control issues, international sanctions and export controls. Competitors are probably seeking new ways to overcome or counter larger and more resilient U.S. space architectures during the coming decade, which will probably incentivize them to pursue new weapons and more aggressive strategies that introduce new escalatory risks.",
      change:
        "The claim about China is carried over in shorter form. The edition adds a stated reason for Russia's position and a judgment that counterspace competition will invite escalation.",
      significance:
        "The 2026 edition explains why the ranking changed and what follows from it for U.S. space architecture decisions.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-7",
      block: "changed",
      title: "Adversary cooperation is framed by its limits",
      summary:
        "The 2025 edition says cooperation among China, Russia, Iran and North Korea has been growing more rapidly in recent years and reinforces threats from each of them. The 2026 edition says selective cooperation is bolstering the threat each poses, but that the concept of adversary alignment overstates the depth of cooperation, that the relationships are limited and primarily bilateral, and that divergent interests and concerns about directly confronting the United States will constrain their scale and scope.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "Cooperation among China, Russia, Iran, and North Korea has been growing more rapidly in recent years, reinforcing threats from each of them individually while also posing new challenges to U.S. strength and power globally.",
          29,
        ),
        evidence(
          "current",
          "Selective cooperation among China, Russia, Iran, and North Korea, driven by the common goal of balancing U.S. efforts and actions and supporting their own strategies, is bolstering the threat that each of them poses to the U.S.",
          20,
        ),
        evidence("current", "the concept of “adversary alignment” overstates the depth of cooperation that is currently occurring", 20),
      ],
      terms: [],
      question: "What would a reader conclude about the four adversaries' cooperation if only the 2026 wording were available?",
      placeholder: false,
      classification: "substantive",
      topic: "Adversary cooperation",
      dimensions: ["framing", "scale"],
      previousAssessment:
        "Cooperation among the four adversaries has been growing more rapidly in recent years, reinforcing threats from each of them individually and posing new challenges to U.S. strength and power globally. The 2025 edition says the relationships are uneven and driven mostly by a shared interest in circumventing or undermining U.S. power.",
      currentAssessment:
        "Selective cooperation, driven by a common goal of balancing U.S. efforts and actions and supporting their own strategies, is bolstering the threat each of them poses. The concept of adversary alignment overstates the depth of cooperation: the relationships are limited and primarily bilateral, and divergent interests as well as concerns over directly confronting the United States will constrain the actual scale and scope of their relationships.",
      change:
        "The emphasis moves from the growth of cooperation to the limits on it, and the term adversary alignment is explicitly qualified.",
      significance:
        "A reader tracking the four-country axis now has to weigh the report's caution against the growth language of the previous edition.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-8",
      block: "changed",
      title: "A timing judgment on Taiwan",
      summary:
        "The 2025 edition says the PLA is making steady but uneven progress on the capabilities it would use to seize Taiwan, and is intensifying the scope, size and pace of operations around the island. The 2026 edition adds an explicit timing judgment: Chinese leaders do not currently plan to execute an invasion in 2027 and have no fixed timeline for unification, while the PLA continues to develop military plans for forced unification.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "The PLA probably is making steady but uneven progress on capabilities it would use in an attempt to seize Taiwan and deter—and if necessary, defeat—U.S. military intervention, and it is intensifying the scope, size, and pace of operations around Taiwan.",
          11,
        ),
        evidence(
          "current",
          "The IC assesses that Chinese leaders do not currently plan to execute an invasion of Taiwan in 2027, nor do they have a fixed timeline for achieving unification.",
          22,
        ),
      ],
      terms: [],
      question: "Which part of that judgment would a reader treat as the report's own, and which as a reading of Chinese intentions?",
      placeholder: false,
      classification: "substantive",
      topic: "China and Taiwan",
      dimensions: ["likelihood", "actor-intent"],
      previousAssessment:
        "The PLA is probably making steady but uneven progress on the capabilities it would use in an attempt to seize Taiwan and deter, and if necessary, defeat, U.S. military intervention, and is intensifying the scope, size and pace of operations around Taiwan. The edition gives no timing for an attempt.",
      currentAssessment:
        "The report assesses that Chinese leaders do not currently plan to execute an invasion of Taiwan in 2027 and have no fixed timeline for achieving unification, while preferring unification without the use of force if possible. The PLA continues to develop military plans and capabilities for unification using military force if directed to do so, and an amphibious invasion is assessed as extremely challenging with a high risk of failure.",
      change:
        "The 2026 edition adds a statement about timing that the 2025 edition does not make, while keeping the assessment of military preparation.",
      significance:
        "The new timing judgment is the kind of statement a reader is most likely to want and least likely to find by searching, because it names a year and a negative.",
      reviewerNote:
        "The 2026 statement is conditional on the current assessment of Chinese leaders' plans. The report does not say what would change it, and the 2049 unification horizon it does give is a stated objective rather than a timeline for an attempt.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-9",
      block: "changed",
      title: "The Arctic as a region of its own",
      summary:
        "The 2025 edition treats the Arctic inside the Russia profile: Russia controls about half the Arctic coastline, and the war in Ukraine has sapped the finances and military resources it needs for its Arctic ambitions, pushing Moscow toward a closer partnership with China there. The 2026 edition gives the Arctic its own section, calls Russia the primary challenge in the region, and adds that Russia's Arctic Fleet has 42 icebreakers, eight of them nuclear, with a nuclear icebreaker reported operational by 2030.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "The war in Ukraine has sapped Russia’s finances and available military resources to fulfill its Arctic ambitions, prompting Russia to seek a closer partnership with China in the Arctic",
          17,
        ),
        evidence(
          "current",
          "Russia is our primary challenge in the Arctic as it aims to further its interests in the region as part of broader global balance-of-power competition.",
          11,
        ),
        evidence("current", "The Russian Arctic Fleet has 42 icebreakers, including eight nuclear and 34 diesel-electric.", 12),
      ],
      terms: [],
      question: "Does the 2026 edition still hold that the war constrains Russia's Arctic position, only in different words?",
      placeholder: false,
      classification: "substantive",
      topic: "The Arctic",
      dimensions: ["geography", "capabilities"],
      previousAssessment:
        "Russia controls about half the Arctic coastline and views the region as essential to its economic well-being and national security. The war in Ukraine has sapped the finances and available military resources it needs to fulfill its Arctic ambitions, prompting Russia to seek a closer partnership with China in the Arctic.",
      currentAssessment:
        "Russia is the primary challenge in the Arctic, seeking to expand its presence through maritime trade, resource extraction and military activity to counter a perceived growing U.S. emphasis on the region. Its war with Ukraine has limited its ability to fully achieve its Arctic ambitions. The bulk of its Arctic forces is on the Kola Peninsula, its Arctic Fleet has 42 icebreakers including eight nuclear, and a nuclear icebreaker is reported operational by 2030. China describes itself as a polar power and seeks to grow its presence.",
      change:
        "The Arctic moves out of the Russia profile into a section of its own, the icebreaker fleet is quantified, and China gains its own Arctic description. The constraint the war places on Russia is still stated, but as a limit on what Russia can achieve rather than as a reason for Moscow to seek China.",
      significance:
        "A reader comparing the two editions sees Russia's Arctic constraint named in one and reframed in the other, which changes how the icebreaker and Kola Peninsula details read.",
      numericNote:
        "The 42 icebreakers, the eight nuclear share and the 2030 report are new in the 2026 edition. The 2025 edition gives no fleet count.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-10",
      block: "changed",
      title: "Russia's stated intent in the war",
      summary:
        "The 2025 edition says Russia has seized the upper hand in Ukraine and is on a path to accrue leverage to press Kyiv and its backers into a settlement on Moscow's terms. The 2026 edition says Russia has maintained the upper hand and sees little reason to stop fighting so long as its forces keep gaining ground, and that Moscow almost certainly remains confident it will prevail on the battlefield and force a settlement on its terms.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "Russia in the past year has seized the upper hand in its full-scale invasion of Ukraine and is on a path to accrue greater leverage to press Kyiv and its Western backers to negotiate an end to the war that grants Moscow concessions it seeks.",
          19,
        ),
        evidence(
          "current",
          "Russia has maintained the upper hand in its war against Ukraine and sees little reason to stop fighting so long as its forces continue to gain ground.",
          28,
        ),
        evidence(
          "current",
          "Moscow almost certainly remains confident that it will prevail on the battlefield in Ukraine and force a settlement on its terms.",
          28,
        ),
      ],
      terms: [],
      question: "How much of the difference between these two statements is the passage of time, and how much a change in what the report expects?",
      placeholder: false,
      classification: "substantive",
      topic: "Russia and Ukraine",
      dimensions: ["actor-intent", "likelihood"],
      previousAssessment:
        "Russia has seized the upper hand and is on a path to accrue greater leverage to press Kyiv and its Western backers to negotiate an end to the war that grants Moscow the concessions it seeks, while both leaders probably still see the risks of a longer war as less than those of an unsatisfying settlement.",
      currentAssessment:
        "Russia has maintained the upper hand and sees little reason to stop fighting so long as its forces continue to gain ground. Moscow almost certainly remains confident that it will prevail on the battlefield and force a settlement on its terms, while U.S. efforts to forge peace hold the potential to change that dynamic.",
      change:
        "The previous edition describes leverage still to be gained; the new edition describes an intention not to stop and a confidence in the outcome.",
      significance:
        "The difference is between an assessment of Russia's position and an assessment of its intent, which a reader watching for negotiations should treat differently.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-11",
      block: "changed",
      title: "Iran's weapons status after Operation Epic Fury",
      summary:
        "The 2025 edition assesses that Iran is not building a nuclear weapon and that Khamenei has not reauthorized the nuclear weapons program he suspended in 2003, while noting that pressure has probably built on him to do so. The 2026 edition describes Iran's position before Operation Epic Fury, confirms strike damage to the entrance buildings at the Natanz fuel enrichment plant with no radiological release anticipated, and says it is monitoring Iran's weapons-related capabilities and actions.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "We continue to assess Iran is not building a nuclear weapon and that Khamenei has not reauthorized the nuclear weapons program he suspended in 2003, though pressure has probably built on him to do so.",
          26,
        ),
        evidence(
          "current",
          "Prior to Operation Epic Fury, Iran was pursuing increasingly capable missile systems, was non-compliant with its Chemical Weapons Convention obligations, had not abandoned its intention to conduct R&D of biological agents and toxins for offensive purposes",
          18,
        ),
        evidence(
          "current",
          "During Operation Epic Fury, the IAEA confirmed recent damage from airstrikes to the entrance buildings of the underground Natanz Fuel Enrichment Plant, but did not anticipate any release of radiological materials.",
          18,
        ),
      ],
      terms: [],
      question: "Is the 2025 judgment about Iran's nuclear program still the report's view, or has it been left out while the topic is being monitored?",
      placeholder: false,
      classification: "substantive",
      topic: "Iran weapons of mass destruction",
      dimensions: ["capabilities", "confidence"],
      previousAssessment:
        "The report assesses that Iran is not building a nuclear weapon and that Khamenei has not reauthorized the nuclear weapons program he suspended in 2003, though pressure has probably built on him to do so, and that Iran very likely aims to continue research and development of chemical and biological agents for offensive purposes.",
      currentAssessment:
        "The report sets out Iran's position before Operation Epic Fury: increasingly capable missile systems, non-compliance with Chemical Weapons Convention obligations, no abandonment of the intention to conduct research and development of biological agents and toxins for offensive purposes, and refusal of IAEA access to key nuclear facilities. It confirms airstrike damage to the entrance buildings of the underground Natanz Fuel Enrichment Plant with no radiological release anticipated, and says it is monitoring Iranian WMD-related capabilities and actions after the operation began.",
      change:
        "The explicit judgment on whether Iran is building a nuclear weapon is not restated. The edition instead describes the status before the operation and what is known after the strikes.",
      significance:
        "The two texts answer different questions about Iran, so the 2025 judgment is now an open question rather than a stated assessment.",
      reviewerNote:
        "The 2026 text was searched for a restatement of the 2025 judgment on Iran's nuclear program, using nuclear weapon, not building, Khamenei and reauthorized. The judgment is not restated, and the report says it is monitoring Iranian WMD-related capabilities and actions after Operation Epic Fury. Recorded as not found rather than dropped, because the 2026 text still assesses Iran's weapons posture.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-12",
      block: "changed",
      title: "Iran's cyber intent after the 12-Day War",
      summary:
        "The 2025 edition assesses that Iran's growing expertise and willingness to conduct aggressive cyber operations make it a major threat to U.S. networks and data. The 2026 edition assesses that Iran maintains persistent intent to target the United States and its allies and partners with cyber operations, despite the challenges it faced in the 12-Day War in 2025, and that its proxies and hacktivists will probably be less technically advanced.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "Iran’s growing expertise and willingness to conduct aggressive cyber operations make it a major threat to the security of U.S. networks and data.",
          26,
        ),
        evidence(
          "current",
          "Iran maintains persistent intent to target the U.S. and its allies and partners with cyber operations despite the challenges it faced most recently on display during the 12-Day War in 2025",
          16,
        ),
      ],
      terms: [],
      question: "What does persistent intent say about Iranian behavior that growing capability alone would not?",
      placeholder: false,
      classification: "substantive",
      topic: "Iran cyber operations",
      dimensions: ["likelihood", "capabilities"],
      previousAssessment:
        "Iran's growing expertise and willingness to conduct aggressive cyber operations make it a major threat to the security of U.S. networks and data, and guidance from Iranian leaders has incentivized cyber actors to become more aggressive.",
      currentAssessment:
        "Iran maintains persistent intent to target the United States and its allies and partners with cyber operations, despite the challenges it faced most recently on display during the 12-Day War in 2025. Iranian proxies and hacktivists will probably be less technically advanced, and the report notes a claim by a hacking group linked to Iran that it erased 200,000 systems and extracted 50 terabytes of data from a U.S. medical technology company.",
      change:
        "The assessment shifts from capability and willingness to a statement of intent that has persisted through a war.",
      significance:
        "Intent that survives a conflict is a different kind of claim from capability that is growing, and the two are not interchangeable when judging the next year.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-13",
      block: "changed",
      title: "North Korea's cyber revenue, and insider access",
      summary:
        "The 2025 edition says North Korea funds military development and economic initiatives by stealing hundreds of millions of dollars per year in cryptocurrency, and may expand cyber espionage to fill gaps in its weapons programs. The 2026 edition puts the figure at at least $1 billion each year from cryptocurrency heists and other financial crimes, describes the program as sophisticated and agile, and adds the use of IT workers with falsified credentials and growing insider access as a route around stronger defenses.",
      category: "numbers",
      quotes: [
        evidence(
          "previous",
          "North Korea is funding its military development—allowing it to pose greater risks to the United States—and economic initiatives by stealing hundreds of millions of dollars per year in cryptocurrency from the United States and other victims.",
          28,
        ),
        evidence(
          "current",
          "Cryptocurrency heists and other financial crimes also continue to net at least $1 billion each year to fund the regime’s weapons programs.",
          17,
        ),
        evidence(
          "current",
          "North Korea’s cyber program—combined with Pyongyang’s use of IT workers with falsified credentials to gain employment with unwitting companies—is sophisticated and agile, and North Korea is capable of conducting espionage, cybercrime, and cyber attacks.",
          17,
        ),
      ],
      terms: [],
      question: "Are these two revenue figures measuring the same activity, or has the scope of what counts as regime income widened?",
      placeholder: false,
      classification: "substantive",
      topic: "North Korea cyber operations",
      dimensions: ["scale", "capabilities"],
      previousAssessment:
        "North Korea funds its military development and economic initiatives by stealing hundreds of millions of dollars per year in cryptocurrency from the United States and other victims, and may expand its cyber espionage to fill gaps in the regime's weapons programs, potentially targeting defense industrial base companies working on aerospace, submarine or hypersonic glide technologies.",
      currentAssessment:
        "North Korea's cyber program, combined with Pyongyang's use of IT workers with falsified credentials, is assessed as sophisticated and agile, capable of espionage, cybercrime and cyber attacks. Cryptocurrency heists and other financial crimes continue to net at least $1 billion each year to fund the regime's weapons programs, and the growing use of human insider access threatens targets with stronger defensive measures.",
      change:
        "The revenue figure rises and its scope widens to include other financial crimes, and the method changes: human insider access is added alongside technical attack.",
      significance:
        "Insider access is a different defensive problem from a vulnerability, which changes what a reader should expect to be at issue.",
      numericNote:
        "The 2025 edition says hundreds of millions of dollars per year stolen in cryptocurrency. The 2026 edition says at least $1 billion each year from cryptocurrency heists and other financial crimes. The 2026 figure covers a wider set of crimes, so the two amounts do not measure the same thing.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-14",
      block: "changed",
      title: "Ransomware pace",
      summary:
        "The 2025 edition describes ransomware actors attacking the largest payment processor for U.S. healthcare transactions in mid-2024, and describes U.S. water infrastructure as a more common target. The 2026 edition assesses that ransomware groups are taking more aggressive postures and shifting to faster, high-volume attacks, which it says makes incidents harder for security experts to identify and mitigate, with operational disruption, revenue loss and data theft at U.S. critical infrastructure and businesses.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "Ransomware actors in mid-2024 attacked the largest payment processor for U.S. healthcare transactions, hampering prescriptions and causing extended delays in accessing electronic health records, patient communications, and medication ordering systems, and forcing some ambulances to divert patients to other hospitals.",
          7,
        ),
        evidence(
          "current",
          "Ransomware groups are shifting to faster, high-volume attacks, making it harder for security experts to identify and mitigate incidents.",
          17,
        ),
      ],
      terms: [],
      question: "Does faster, higher-volume ransomware change what a reader should expect from response times?",
      placeholder: false,
      classification: "substantive",
      topic: "Ransomware",
      dimensions: ["capabilities"],
      previousAssessment:
        "Ransomware actors in mid-2024 attacked the largest payment processor for U.S. healthcare transactions, and U.S. water infrastructure has become a more common target, with attacks against large and small water utilities.",
      currentAssessment:
        "Ransomware groups are shifting to faster, high-volume attacks, making it harder for security experts to identify and mitigate incidents. Ransomware attacks harm U.S. critical infrastructure and business operations, leading to operational disruptions, loss of revenue, and loss and theft of sensitive data, and financially or ideologically motivated nonstate actors are taking more aggressive cyber attack postures.",
      change:
        "The edition moves from named incidents to a judgment about the pace of attacks and what that pace does to defenders.",
      significance:
        "A pace judgment is something a reader can act on, and the two editions support different kinds of statement.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-15",
      block: "changed",
      title: "Counterspace competition, and the escalation risk it carries",
      summary:
        "The 2025 report has a Russia subsection on antisatellite capability: Russia is developing a new satellite meant to carry a nuclear weapon, following a February 2022 launch it said was for testing. The 2026 report carries the same capability into its Space section and adds that competitors are probably seeking new ways to counter larger and more resilient U.S. space architectures, that this will probably incentivize more aggressive strategies with new escalatory risks, and that disruptive attacks against space services will probably be normalized during crises.",
      category: "scope",
      quotes: [
        evidence("previous", "Russia is developing a new satellite meant to carry a nuclear weapon as an antisatellite capability.", 21),
        evidence("current", "Russia is developing a new satellite meant to carry a nuclear weapon as an antisatellite capability.", 16),
        evidence(
          "current",
          "Competitors are closely monitoring U.S. space developments, and probably will seek new ways to overcome or counter larger and more resilient U.S. space architectures during the coming decade.",
          16,
        ),
      ],
      terms: [],
      question: "Does the escalation framing come from the counterspace assessment itself, or from the U.S. space architecture it describes?",
      placeholder: false,
      classification: "substantive",
      topic: "Counterspace",
      dimensions: ["capabilities", "likelihood"],
      previousAssessment:
        "Russia is developing a new satellite meant to carry a nuclear weapon as an antisatellite capability. In February 2022 Russia launched a satellite which its Ministry of Defense claimed was for testing on-board instruments and systems under the influence of radiation and heavy charged particles.",
      currentAssessment:
        "Russia is developing a new satellite meant to carry a nuclear weapon as an antisatellite capability, and a nuclear detonation in outer space would harm all countries' national security and commercial satellites and infrastructure. Competitors are probably seeking new ways to overcome or counter larger and more resilient U.S. space architectures during the coming decade, which will probably incentivize them to pursue new weapons and more aggressive strategies that introduce new escalatory risks. Disruptive attacks against space services will probably be normalized during crises or periods of strained relations.",
      change:
        "The capability is the same, but it is now framed as part of a competition the report says will invite escalation, rather than as a single national program.",
      significance:
        "The same program now carries a stated escalation risk, which is a different kind of judgment about its significance.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-21",
      block: "changed",
      title: "North Korea's foreign currency revenue",
      summary:
        "The 2025 edition says North Korea will continue to defy international sanctions and engage in illicit activities, including stealing cryptocurrency, sending labor overseas and trading prohibited goods, to resource and fund Kim's priorities. The 2026 edition adds a level: increased trade after the pandemic, income from selling munitions to Russia and illicit cyber activity including cryptocurrency thefts have boosted North Korea's foreign currency revenue generation to its highest levels since before extensive sanctions were imposed in 2018.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "North Korea will continue to defy international sanctions and engage in illicit activities, including stealing cryptocurrency, sending labor overseas, and trading UN-proscribed goods to resource and fund Kim’s priorities, including ballistic missiles and WMD.",
          27,
        ),
        evidence(
          "current",
          "Increased trade after the pandemic, income from selling munitions to Russia, and illicit cyber activities including cryptocurrency thefts have boosted North Korea’s foreign currency revenue generation to its highest levels since before extensive sanctions were imposed in 2018.",
          24,
          "mirror",
        ),
      ],
      terms: [],
      question: "What does a revenue benchmark from 2018 tell a reader about the sanctions regime in between?",
      placeholder: false,
      classification: "substantive",
      topic: "North Korea revenue",
      dimensions: ["scale", "resilience"],
      previousAssessment:
        "North Korea will continue to defy international sanctions and engage in illicit activities, including stealing cryptocurrency, sending labor overseas and trading UN-proscribed goods, to resource and fund Kim's priorities, including ballistic missiles and WMD.",
      currentAssessment:
        "The 2026 edition assesses that increased trade after the pandemic, income from selling munitions to Russia, and illicit cyber activities including cryptocurrency thefts have boosted North Korea's foreign currency revenue generation to its highest levels since before extensive sanctions were imposed in 2018. North Korea's partnership with Russia is growing, and in 2025 Kim Jong Un took steps to improve ties to China.",
      change:
        "A list of illicit activities becomes a statement about the level of regime revenue those activities produce.",
      significance:
        "The new figure links the sanctions regime to the revenue it was meant to constrain, which is a different kind of claim from a list of activities.",
      numericNote:
        "The benchmark is the level before sanctions imposed in 2018, not a year-on-year comparison, and the report gives no absolute amount. The 2025 edition gives no level at all.",
      reviewerNote:
        "Searched all 31 pages of the 2025 report for revenue, income, foreign currency and sanctions levels. The 2025 edition names the illicit activities but gives no level for the revenue they produce. Reclassified from an added finding to a changed finding after review, because both editions cover the topic. The 2026 quote is cited to the Senate Select Committee copy, because page 24 of the dni.gov PDF is a scanned image with no text layer.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-22",
      block: "changed",
      title: "China's economic espionage",
      summary:
        "The 2025 report states that China has stolen hundreds of gigabytes of intellectual property from companies in Asia, Europe and North America, with as much as 80 percent of U.S. economic espionage cases as of 2021 involving PRC entities. The 2026 report does not repeat the intellectual property or the 80 percent specifics. It says China has shown its ability to compromise U.S. infrastructure through formidable cyber capabilities for both espionage and strategic advantage in the event of a conflict.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "China has stolen hundreds of gigabytes of intellectual property from companies in Asia, Europe, and North America in an effort to leapfrog over technological hurdles, with as much as 80 percent of U.S. economic espionage cases as of 2021 involving PRC entities.",
          13,
        ),
        evidence(
          "current",
          "In addition, China has shown its ability to compromise U.S. infrastructure through formidable cyber capabilities for both espionage and strategic advantage in the event of a conflict.",
          21, "mirror",
        ),
      ],
      terms: ["intellectual property", "economic espionage"],
      question: "Does a general statement about cyber capabilities carry the same information as an assessment with a figure and an attribution?",
      placeholder: false,
      classification: "substantive",
      topic: "China economic espionage",
      dimensions: ["capabilities", "scale"],
      previousAssessment:
        "The 2025 report assesses that China has stolen hundreds of gigabytes of intellectual property from companies in Asia, Europe and North America in an effort to leapfrog over technological hurdles, with as much as 80 percent of U.S. economic espionage cases as of 2021 involving PRC entities.",
      currentAssessment:
        "The 2026 report assesses that China has shown its ability to compromise U.S. infrastructure through formidable cyber capabilities for both espionage and strategic advantage in the event of a conflict. In the same passage it says China is accelerating efforts to reduce its dependence on the U.S. in sensitive or strategic areas, such as semiconductors and AI.",
      change:
        "The assessment narrows. The 2025 edition gives a specific assessment of intellectual property theft with a figure; the 2026 edition gives a general statement of cyber espionage capability and does not repeat the intellectual property or the 80 percent specifics.",
      significance:
        "One of the two editions gives a figure with a source and an attribution; the other gives the capability in general terms.",
      numericNote:
        "The 80 percent figure in the 2025 edition is stated as of 2021 and is attributed to U.S. economic espionage cases. The 2026 edition carries no comparable figure.",
      reviewerNote:
        "Reclassified from a dropped finding to a changed finding after review. The first search of the dni.gov copy missed page 21, because that page has no text layer there, so the automated search skipped it. The page 21 sentence was confirmed in the Senate Select Committee copy, which has a text layer. In that copy, the 2026 edition has no match for intellectual property, economic espionage or trade secret, so the intellectual property and 80 percent specifics from 2025 remain absent in 2026. The earlier note that espionage appears only as foreign intelligence was wrong.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-16",
      block: "changed",
      title: "The report is organized by region and domain, not by actor",
      summary:
        "The 2025 table of contents lists nonstate transnational criminals and terrorists first and then major state actors, with China, Russia, Iran, North Korea and adversarial cooperation as subsections. The 2026 table of contents begins its main sections with Homeland and continues with Technological challenges, Diverse threat vectors and Regional challenges.",
      category: "structure",
      quotes: [evidence("previous", "MAJOR STATE ACTORS", 3), evidence("current", "HOMELAND", 3)],
      terms: [],
      question: "How should readers compare a 2025 country profile with a 2026 regional section?",
      placeholder: false,
      classification: "structural",
      topic: "Report organization",
      dimensions: ["framing"],
      previousAssessment:
        "The 2025 edition is organized by actor: nonstate transnational criminals and terrorists, then major state actors, with a country profile for each of China, Russia, Iran and North Korea and a closing section on adversarial cooperation.",
      currentAssessment:
        "The 2026 edition is organized by region and domain: Homeland first, then Technological challenges, Diverse threat vectors, and Regional challenges, with China, North Korea, Europe-Eurasia, the Middle East and Africa as sections inside the regional part.",
      change:
        "The organizing principle of the report changes from the actor to the region and the domain.",
      significance:
        "Every other change on this page follows from this one: topics that sit under one heading in the 2025 edition sit under another in the 2026 edition.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-17",
      block: "changed",
      title: "Cyber is now one section instead of a subsection per actor",
      summary:
        "The 2025 edition assesses cyber inside each actor's profile, with separate subsections for China, Russia, Iran and North Korea. The 2026 edition has a single Cyber section that covers China, Russia, Iran, North Korea and ransomware groups together, including nonstate actors for the first time.",
      category: "structure",
      quotes: [
        evidence(
          "previous",
          "The PRC remains the most active and persistent cyber threat to U.S. government, private-sector, and critical infrastructure networks.",
          11,
        ),
        evidence(
          "current",
          "Cyber actors from China, Russia, Iran, North Korea, and ransomware groups will continue to pose critical threats to U.S. networks and critical infrastructure.",
          16,
        ),
      ],
      terms: [],
      question: "Does a single cross-actor section make the cyber assessment easier or harder to compare between editions?",
      placeholder: false,
      classification: "structural",
      topic: "Cyber organization",
      dimensions: ["framing"],
      previousAssessment:
        "Cyber is assessed inside the China profile on page 11, inside the Russia profile on page 19, inside the Iran profile on page 26 and inside the North Korea profile on page 29, with ransomware discussed in the transnational criminals part of the report.",
      currentAssessment:
        "Cyber is a single section on pages 16 and 17 under Diverse threat vectors, covering China, Russia, Iran, North Korea, ransomware groups and other financially or ideologically motivated nonstate actors.",
      change: "The topic moves from four country subsections to one cross-actor section that also covers nonstate actors.",
      significance:
        "A reader looking for the cyber assessment has to look in two different places in the two editions, and ransomware is now assessed with the state actors.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-18",
      block: "changed",
      title: "AI and quantum move out of the China profile",
      summary:
        "The 2025 edition names AI and quantum information science among the technology sectors Beijing has prioritized, inside China's Technology discussion. The 2026 edition gives AI and quantum computing their own subsections under a new Technological challenges section that opens by saying leadership in emerging technologies is increasingly defining global power and influence.",
      category: "structure",
      quotes: [
        evidence(
          "previous",
          "Beijing has prioritized technology sectors such as advanced power and energy, AI, biotechnology, quantum information science, and semiconductors, further challenging U.S. efforts to protect critical technologies by tailoring restrictions narrowly to address national security concerns.",
          13,
        ),
        evidence("current", "Leadership in emerging technologies is increasingly defining global power and influence.", 12),
      ],
      terms: [],
      question: "What does it mean that a technology is assessed for every actor at once rather than inside one country profile?",
      placeholder: false,
      classification: "structural",
      topic: "Technology challenges",
      dimensions: ["framing"],
      previousAssessment:
        "AI and quantum information science appear in the list of technology sectors China has prioritized, in a section about China's science and technology strategy on page 13.",
      currentAssessment:
        "AI and Quantum Computing are subsections of a new Technological challenges section on pages 12 and 13, which covers the United States, China and other countries together rather than one actor's profile.",
      change: "Two topics move from a country profile to a cross-cutting section of the report.",
      significance:
        "The same subject is now written for the reader who wants to know about the technology, not the reader who wants to know about China.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-19",
      block: "changed",
      title: "Migration becomes its own subsection",
      summary:
        "The 2025 edition discusses migration inside Other transnational criminals, on page 8, within a subsection that runs from page 7 to page 8. The 2026 edition lists Migration as a subsection of its own under Border Security, on page 7, and gives it a headline section in the Homeland summary.",
      category: "structure",
      quotes: [evidence("previous", "Other Transnational Criminals", 3), evidence("current", "Migration", 3)],
      terms: [],
      question: "Does migration read as a standalone subject now, or as one of several transnational criminal issues?",
      placeholder: false,
      classification: "structural",
      topic: "Border security",
      dimensions: ["framing"],
      previousAssessment:
        "Migration is discussed inside Other Transnational Criminals, which runs from page 7 to page 8 of the 2025 edition and covers money laundering, cyber crime, ransomware, water infrastructure and human trafficking alongside migration.",
      currentAssessment:
        "Migration is a subsection of its own on page 7 of the 2026 edition, under Border Security, alongside Foreign Illicit Drug Actors and Other Transnational Criminals, and is listed in the Homeland summary as one of the top concerns.",
      change: "A subject that shared a subsection with other crimes gets its own heading and a place in the summary of the report's top concerns.",
      significance:
        "The placement tells a reader how the report weighs the subject, independently of what it says about it.",
      numericNote:
        "The only numbers in this finding are the pages each edition gives the subject, which is what the finding compares.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-20",
      block: "changed",
      title: "Arms control gets its own subsection",
      summary:
        "The 2025 edition has no arms control subsection; treaty questions appear inside Russia's WMD and Space discussion. The 2026 edition lists Arms Control as a subsection of its own on page 19, between WMD and Regional challenges.",
      category: "structure",
      quotes: [evidence("previous", "WMD", 20), evidence("current", "Arms Control", 3)],
      terms: [],
      question: "What does a heading for arms control signal about how much weight the report puts on the treaty framework?",
      placeholder: false,
      classification: "structural",
      topic: "Arms control organization",
      dimensions: ["framing"],
      previousAssessment:
        "The 2025 edition has no arms control heading. Arms control questions are reached through Russia's WMD and Space subsections, and the report does not otherwise discuss treaties or the norms around them.",
      currentAssessment:
        "The 2026 edition lists Arms Control as a subsection on page 19, immediately after WMD, and assesses Russia's behavior against the framework in that subsection.",
      change: "A subject without a heading in one edition has a heading of its own in the other.",
      significance:
        "The change here is organizational, and it is paired with a new assessment of Russia's arms control behavior, which is recorded separately.",
      numericNote:
        "The only numbers in this finding are the pages each edition gives the subject, which is what the finding compares.",
      findingStatus: "reviewed",
    },
    {
      id: "added-1",
      block: "added",
      title: "Quantum computing is assessed as a threat to encryption",
      summary:
        "The 2025 edition names quantum information science once, in a list of the technology sectors Beijing has prioritized. The 2026 edition gives quantum computing its own subsection: early developers will give their countries an extraordinary technological advantage, no country has yet built a cryptographically relevant quantum computer, and the emergence of one threatens the encryption underpinning secure online transactions and communication.",
      category: null,
      quotes: [
        evidence(
          "current",
          "The emergence of a cryptographically relevant quantum computer (CRQC), which no country has yet to build, threatens the encryption underpinning secure online transactions and communication.",
          13,
        ),
        evidence(
          "current",
          "The U.S., China, EU, Japan, and the UK are all investing billions of dollars to overcome these challenges and secure a first-mover advantage in this emerging field.",
          13,
        ),
      ],
      terms: [],
      question: "What would a reader have to assume about the transition timeframe to act on this assessment?",
      placeholder: false,
      classification: "substantive",
      topic: "Quantum computing",
      dimensions: ["capabilities", "likelihood"],
      previousAssessment:
        "The 2025 edition names quantum information science among the technology sectors Beijing has prioritized, in a list on page 13, and makes no assessment of quantum computing.",
      currentAssessment:
        "The 2026 edition assesses that early developers in quantum computers will give their countries an extraordinary technological advantage in processing national security information and breaking current encryption, that no country has yet built a cryptographically relevant quantum computer, and that the emergence of one threatens the encryption underpinning secure online transactions and communication. The United States, China, the EU, Japan and the UK are all investing billions of dollars, and the timeframe for the transition is described as unclear.",
      change:
        "A subject that appeared as one item in a list is assessed in its own right, with a threat, a mechanism and the countries investing in it.",
      significance:
        "This is the clearest case in the pair of an assessment being added rather than moved, and it is the kind of change a text search would find only if it searched for the word quantum.",
      numericNote:
        "The 2026 edition names five countries investing billions of dollars without a total, and says the timeframe for the transition is unclear. The 2025 edition gives no figures on quantum computing.",
      reviewerNote:
        "Searched all 31 pages of the 2025 report for quantum, cryptographically relevant quantum computer, encryption and qubit. The only occurrence is in the list of China's prioritized technology sectors on page 13; the 2025 report makes no assessment of quantum computing.",
      findingStatus: "reviewed",
    },
    {
      id: "added-2",
      block: "added",
      title: "A projected missile threat to the Homeland",
      summary:
        "The 2025 edition describes adversaries developing delivery systems that can strike the Homeland and notes that North Korea has tested ICBMs capable of reaching the entire Homeland, but gives no total. The 2026 edition projects that threats to the Homeland will expand to more than 16,000 missiles by 2035, from the current figure of more than 3,000 missiles.",
      category: null,
      quotes: [
        evidence(
          "current",
          "The IC projects threats to the Homeland will expand to more than 16,000 missiles by 2035, from the current figure of more than 3,000 missiles.",
          10,
        ),
        evidence(
          "current",
          "North Korea has successfully tested ICBMs capable of reaching the entire Homeland, and prior to Operation Epic Fury, Iran had developed space-launch vehicles that it could use to develop a military-viable ICBM by 2035",
          11,
        ),
      ],
      terms: [],
      question: "Which systems are inside the projection, and would a reader count the same ones?",
      placeholder: false,
      classification: "substantive",
      topic: "Missile threat to the Homeland",
      dimensions: ["scale", "likelihood"],
      previousAssessment:
        "The 2025 edition assesses that China, Russia, North Korea, Iran and Pakistan are developing missile delivery systems with nuclear and conventional payloads that can strike the Homeland, and that North Korea has tested ICBMs capable of reaching the entire Homeland. It gives no total and no projection.",
      currentAssessment:
        "The 2026 edition projects that threats to the Homeland will expand to more than 16,000 missiles by 2035, from the current figure of more than 3,000 missiles, and assesses that China, Iran, North Korea, Pakistan and Russia will continue to prioritize advanced missiles while pairing them with cheaper expendable systems to stress U.S. missile defenses.",
      change: "The edition adds a quantified projection of the size of the missile threat to the Homeland.",
      significance:
        "A projection with a baseline and a horizon is the kind of number a tracker can follow from one edition to the next.",
      numericNote:
        "The projection runs from the current figure of more than 3,000 missiles to more than 16,000 by 2035. The report does not state which systems are counted in either figure, so the two numbers cannot be checked against missile inventories published elsewhere.",
      reviewerNote:
        "Searched all 31 pages of the 2025 report for missile totals and projections, using missiles, 3,000, 16,000 and 2035. The 2025 edition describes delivery systems but carries no total and no projection.",
      findingStatus: "reviewed",
    },
    {
      id: "added-3",
      block: "added",
      title: "Membership estimates for al-Qaida and ISIS",
      summary:
        "The 2025 edition describes ISIS's degradation and its global branches without counting members, and says only that ISIS remains the world's largest Islamic terrorist organization. The 2026 edition estimates that al-Qaida probably has between 15,000 and 28,000 members worldwide and ISIS between 12,000 and 18,000, with growth over five years occurring primarily in local conflicts in Africa.",
      category: null,
      quotes: [
        evidence(
          "current",
          "Al-Qa‘ida probably has between 15,000 and 28,000 members worldwide, while ISIS has between 12,000 and 18,000 members.",
          10,
        ),
      ],
      terms: [],
      question: "How should the reader treat a membership range that is given as probably has?",
      placeholder: false,
      classification: "substantive",
      topic: "Al-Qaida and ISIS membership",
      dimensions: ["scale", "confidence"],
      previousAssessment:
        "The 2025 edition describes ISIS's loss of its physical caliphate, the loss of three overall leaders, and its continued reliance on its most capable branches, and says ISIS remains the world's largest Islamic terrorist organization. It gives no membership estimate.",
      currentAssessment:
        "The 2026 edition estimates al-Qaida probably has between 15,000 and 28,000 members worldwide and ISIS between 12,000 and 18,000, with growth over the last five years occurring primarily in local conflicts in Africa where the largest and most violent affiliates are active, and names AQAP, ISIS-Khorasan and ISIS in Syria as the groups most likely to support external plotting.",
      change: "The edition adds the first membership estimates in the series.",
      significance:
        "A range with a stated basis is followable across editions, unlike a description of relative strength.",
      numericNote:
        "Both figures are ranges, given as probably has, and neither carries an as-of date beyond the report's own information cutoff of 14 March 2026. The 2025 edition gives no comparable figure, so there is nothing to compare them against yet.",
      reviewerNote:
        "Searched all 31 pages of the 2025 report for membership estimates, using members, membership, 15,000, 28,000, 12,000 and 18,000. The 2025 edition gives no estimate for either organization.",
      findingStatus: "reviewed",
    },
    {
      id: "added-5",
      block: "added",
      title: "The scale of global armed conflict",
      summary:
        "The 2025 edition is organized by actor and does not assess armed conflict globally. The 2026 edition has a Military section under Diverse threat vectors that assesses that armed conflict across the globe may pose a threat to U.S. interests and forces through the end of the decade, and cites 61 active state-based conflicts in 2024, the highest number since the end of World War II, and about 129,000 battle-related deaths.",
      category: null,
      quotes: [
        evidence(
          "current",
          "In 2024, there were 61 active state-based conflicts across the world, the highest number since the end of World War II, according to the Peace Research Institute of Oslo.",
          14,
        ),
        evidence(
          "current",
          "These conflicts resulted in about 129,000 battle-related deaths, the fourth highest of any year since the end of the Cold War, and were superseded only by 2021, 2022, and 2023.",
          14,
        ),
      ],
      terms: [],
      question: "How should a reader weigh a global conflict count against the actor-by-actor assessments that follow it?",
      placeholder: false,
      classification: "substantive",
      topic: "Global armed conflict",
      dimensions: ["scale", "framing"],
      previousAssessment:
        "The 2025 edition does not assess global armed conflict as a topic. Conflict reaches the report only through the actors involved in it.",
      currentAssessment:
        "The 2026 edition assesses that armed conflict across the globe may pose a threat to U.S. interests and forces through the end of the decade, ranging from full-scale conventional wars to low-intensity irregular conflicts and violence below the threshold of war, and that future battlefields are more likely to be urban. It cites 61 active state-based conflicts in 2024, the highest since the end of World War II, and about 129,000 battle-related deaths.",
      change:
        "The edition adds an assessment of the global conflict environment as a condition in its own right, with two cited figures.",
      significance:
        "These numbers describe the environment the rest of the report is set in, so they are the context a reader needs before the actor-by-actor findings.",
      numericNote:
        "Both figures are for calendar year 2024 and are attributed to the Peace Research Institute of Oslo. The conflict count is 61 active state-based conflicts; the deaths figure is about 129,000 and is described as the fourth highest since the Cold War. Neither figure is broken down by region or actor.",
      reviewerNote:
        "Searched all 31 pages of the 2025 report for armed conflict as a subject, using conflicts, battle-related deaths, 61, 129,000 and Peace Research Institute. The 2025 edition has no military or armed conflict section; conflict appears only through the actors involved in it.",
      findingStatus: "reviewed",
    },
    {
      id: "added-6",
      block: "added",
      title: "Countries without weapons of mass destruction may choose to pursue them",
      summary:
        "The 2025 edition assesses what the five nuclear states are doing. The 2026 edition adds that countries without WMD capabilities may choose to pursue them in response to perceived increases in regional insecurity, a deterioration of global WMD norms, greater doubts about relying on existing security agreements, and reduced confidence that the international community would impose and maintain credible consequences.",
      category: null,
      quotes: [
        evidence(
          "current",
          "Countries without WMD capabilities may choose to pursue them in response to perceived increases in regional insecurity, a deterioration of global WMD norms, greater doubts about relying on existing security agreements with others, and reduced confidence that the international community would impose and maintain credible consequences.",
          17,
        ),
        evidence(
          "current",
          "Countries probably will continue to develop a range of WMD capabilities with small and large effects to diversify their toolkits of military options.",
          17,
        ),
      ],
      terms: [],
      question: "Which states does a reader think this applies to, and what would change that?",
      placeholder: false,
      classification: "substantive",
      topic: "Proliferation to non-WMD states",
      dimensions: ["framing", "likelihood"],
      previousAssessment:
        "The 2025 edition assesses the weapons programs of the states that already have these capabilities, and the risk that dual-use technologies challenge the ability to collect on them. It does not consider states without them acquiring them.",
      currentAssessment:
        "The 2026 edition assesses that countries probably will continue to develop a range of WMD capabilities with small and large effects to diversify their toolkits of military options, and that countries without WMD capabilities may choose to pursue them in response to perceived increases in regional insecurity, a deterioration of global WMD norms, greater doubts about relying on existing security agreements with others, and reduced confidence that the international community would impose and maintain credible consequences.",
      change:
        "A new risk is assessed: proliferation as a response to other states' behavior rather than as a continuation of existing programs.",
      significance:
        "This is the kind of conditional the tracker exists to surface: a change in who could be building these weapons, not only in what they are building.",
      reviewerNote:
        "Searched all 31 pages of the 2025 report for proliferation and for states without these capabilities acquiring them. The 2025 edition assesses the programs of the five nuclear states and does not consider other states acquiring them.",
      findingStatus: "reviewed",
    },
    {
      id: "added-7",
      block: "added",
      title: "Russia's arms control behavior",
      summary:
        "The 2025 report does not assess arms control as a topic. The 2026 report has an Arms Control section assessing that Russia has undermined arms control agreements over the last five years and used chemical weapons in Ukraine, although Moscow probably will continue to abide by the norm against large-scale use of chemical, biological and nuclear weapons absent a significant shift in the war; that it levied nuclear threats, declared that it deployed nuclear weapons in Belarus and suspended New START data exchanges while holding to its numeric limits; and that it has deratified the Comprehensive Nuclear Test Ban Treaty.",
      category: null,
      quotes: [
        evidence(
          "current",
          "Russia, in particular, has undermined arms control agreements during the last five years and used chemical weapons in Ukraine, although Moscow probably will continue to abide by the longstanding norm against the large-scale use of chemical, biological, and nuclear weapons absent a significant shift in its conflict with Kyiv.",
          19,
        ),
        evidence(
          "current",
          "Since the start of its war in Ukraine, Russia has levied nuclear threats against the U.S. and NATO, declared that it deployed nuclear weapons in Belarus, and unilaterally suspended its data exchanges required by the New START Treaty, while holding to its central numeric limitations.",
          19,
        ),
        evidence("current", "Moscow has also deratified its participation in the Comprehensive Nuclear Test Ban Treaty.", 19),
      ],
      terms: [],
      question: "Which of these facts is a legal status a reader can track, and which is a judgment about future behavior?",
      placeholder: false,
      classification: "substantive",
      topic: "Russia and arms control",
      dimensions: ["policy", "capabilities"],
      previousAssessment:
        "The 2025 report contains no arms control assessment. Treaties and norms are not discussed as a topic, and the terms arms control, New START, Comprehensive Nuclear Test Ban and Outer Space Treaty do not appear in the text.",
      currentAssessment:
        "The 2026 report assesses that Russia has undermined arms control agreements during the last five years and used chemical weapons in Ukraine, and probably will continue to abide by the longstanding norm against the large-scale use of chemical, biological and nuclear weapons absent a significant shift in its conflict with Kyiv. It records that Russia has levied nuclear threats against the United States and NATO, declared that it deployed nuclear weapons in Belarus, unilaterally suspended its New START data exchanges while holding to its central numeric limitations, and deratified its participation in the Comprehensive Nuclear Test Ban Treaty, and that it is developing space-based antisatellite nuclear weapons which, if deployed, would be inconsistent with its obligations under the Outer Space Treaty.",
      change:
        "A new topic is assessed: how the arms control framework is being eroded, and by whom.",
      significance:
        "Treaty status is the kind of fact a reader can track without reading the whole report.",
      reviewerNote:
        "Searched all 31 pages of the 2025 report for arms control, New START, Comprehensive Nuclear Test Ban, Outer Space Treaty and Belarus. None appears in the 2025 text.",
      findingStatus: "reviewed",
    },
    {
      id: "added-8",
      block: "added",
      title: "The Golden Dome, and how adversaries read U.S. missile defense plans",
      summary:
        "The 2025 report does not mention the Golden Dome for America. The 2026 report assesses that adversaries will seek to understand U.S. plans for advanced missile defense for the Homeland, almost certainly to shape their own missile development programs and assess U.S. intentions regarding deterrence, and that Chinese officials probably fear the Golden Dome will reduce Washington's threshold for military action against Beijing, which is likely driving China to focus on international arms control discussions, particularly on its space-based elements.",
      category: null,
      quotes: [
        evidence(
          "current",
          "Adversaries will seek to understand U.S. plans for advanced missile defense for the Homeland, almost certainly for the purposes of shaping their own missile development programs and assessing U.S. intentions regarding deterrence.",
          11,
        ),
        evidence(
          "current",
          "Chinese officials probably fear that the Golden Dome for America will reduce Washington’s threshold for initiating military action against Beijing in a crisis, which is likely driving China to focus on using international arms control discussions, particularly on its space-based elements.",
          11,
        ),
      ],
      terms: [],
      question: "How much of this is the report's assessment of Chinese intentions, and how much a statement about the program itself?",
      placeholder: false,
      classification: "substantive",
      topic: "Missile defense and the Golden Dome",
      dimensions: ["framing", "policy"],
      previousAssessment:
        "The 2025 report does not mention the Golden Dome for America and does not assess how adversaries read U.S. missile defense plans. It describes China, Russia, North Korea, Iran and Pakistan as developing delivery systems that can threaten the U.S. missile defenses.",
      currentAssessment:
        "The 2026 report assesses that adversaries will seek to understand U.S. plans for advanced missile defense for the Homeland, almost certainly for the purposes of shaping their own missile development programs and assessing U.S. intentions regarding deterrence, and that Chinese officials probably fear that the Golden Dome for America will reduce Washington's threshold for initiating military action against Beijing in a crisis, which is likely driving China to focus on international arms control discussions, particularly on its space-based elements.",
      change:
        "The edition adds an assessment of how a U.S. missile defense program changes adversaries' planning, including China's reading of it.",
      significance:
        "This connects a U.S. program to an adversary's own planning, a link the previous edition did not draw.",
      reviewerNote:
        "Searched all 31 pages of the 2025 report for Golden Dome, missile defense and adversaries' reading of U.S. missile defense plans. The 2025 edition discusses adversaries' delivery systems but does not mention the program.",
      findingStatus: "reviewed",
    },
    {
      id: "dropped-1",
      block: "dropped",
      title: "The COVID-19 origins assessment",
      summary:
        "The 2025 report has a Biosecurity discussion inside China's profile that assesses the cause of the pandemic, stating that CIA assesses a research-related hypothesis is more likely than a natural origin hypothesis. That assessment was not found by text match in the 2026 report.",
      category: null,
      quotes: [
        evidence(
          "previous",
          "The COVID-19 pandemic that ultimately led to the death of more than one million Americans—and multiples more worldwide—began in China, which Beijing still refuses to acknowledge.",
          14,
        ),
        evidence(
          "previous",
          "These efforts have led CIA to assess that a research-related hypothesis is more likely than a natural origin hypothesis.",
          14,
        ),
      ],
      terms: ["COVID-19", "natural origin hypothesis", "research-related hypothesis"],
      question: "Was the cause of the pandemic assessed elsewhere in the 2026 report, and if not, why?",
      placeholder: false,
      classification: "substantive",
      topic: "COVID-19 origins",
      dimensions: ["framing", "confidence"],
      previousAssessment:
        "The 2025 report states that CIA assesses a research-related hypothesis is more likely than a natural origin hypothesis, after describing the pandemic's origin in China, Beijing's refusal to acknowledge it, and the effects of its censorship on the world's response.",
      currentAssessment: null,
      change:
        "An assessment of the cause of the pandemic was not found by text match in the 2026 report. It keeps a related but different point in its WMD section, that advances in dual-use biotechnology could lead to novel biological threats or raise the potential for biological safety events resulting from the unintentional release of pathogens.",
      significance:
        "This is one of the most specific judgments in either edition, and a reader comparing the two would look for it specifically.",
      numericNote:
        "The 2025 figure is more than one million American deaths, and multiples more worldwide. A comparable figure was not found by text match in the 2026 report.",
      reviewerNote:
        "Searched all 34 pages of the 2026 report for COVID, coronavirus, pandemic, vaccine, Wuhan, biosecurity, laboratory, disease, pathogen and origin. The only occurrence of COVID is on page 26, describing Europe's COVID-era fiscal policies, and the WMD section on page 19 keeps a general point about dual-use biotechnology. Re-checked on Dec 11, 2026 against the Senate Select Committee copy, which has a text layer on pages 2 to 33 (the dni.gov copy has pages with no text layer, which the first search skipped). No new matches. Not found in the material reviewed.",
      findingStatus: "reviewed",
    },
    {
      id: "dropped-2",
      block: "dropped",
      title: "Malign influence activities as a per-actor assessment",
      summary:
        "The 2025 report has a Malign Influence Activities subsection for China, for Russia and for Iran, each assessing how the actor uses influence operations. A per-actor assessment of malign influence was not found by text match in the 2026 report; influence operations appear once, inside a list of Russia's gray zone tools.",
      category: null,
      quotes: [
        evidence(
          "previous",
          "Beijing will continue to expand its coercive and subversive malign influence activities to weaken the United States internally and globally, as well as counter what Beijing sees as a U.S.-led campaign to tarnish China’s global relations and overthrow the CCP.",
          15,
        ),
        evidence(
          "previous",
          "Moscow’s malign influence activities will continue for the foreseeable future and will almost certainly increase in sophistication and volume.",
          20,
        ),
        evidence(
          "previous",
          "Iran often amplifies its influence operations with offensive cyber activities. During the Israel-HAMAS conflict, U.S. private industry tracked Iranian influence campaigns and cyber attacks.",
          26,
        ),
      ],
      terms: ["Malign Influence Activities", "influence campaigns"],
      question: "Does the 2026 report assess influence operations elsewhere, and if not, is that a change in what it assesses or in how it is organized?",
      placeholder: false,
      classification: "substantive",
      topic: "Malign influence activities",
      dimensions: ["framing"],
      previousAssessment:
        "Each of the three state actors is separately assessed on malign influence: Beijing expanding coercive and subversive influence activities to weaken the United States internally and globally, Moscow's activities continuing and almost certainly increasing in sophistication and volume, and Iran amplifying influence operations with offensive cyber activities.",
      currentAssessment: null,
      change:
        "The per-actor assessment was not found by text match in the 2026 report. Russia mentions influence operations once, in a list of gray zone tools alongside cyber attacks, energy market manipulation, military intimidation and sabotage.",
      significance:
        "A reader tracking influence operations per actor loses the per-actor assessment, though a cross-cutting mention remains for Russia.",
      reviewerNote:
        "Searched all 34 pages of the 2026 report for malign, malign influence, influence activities, influence operations, disinformation, information operations, propaganda and social media. Influence operations appear once, on page 27, inside a list of Russia's gray zone tools, and propaganda appears in the terrorism discussion. Re-checked on Dec 11, 2026 against the Senate Select Committee copy, which has a text layer on pages 2 to 33 (the dni.gov copy has pages with no text layer, which the first search skipped). No new matches. No per-actor assessment was found in the material reviewed.",
      findingStatus: "reviewed",
    },
    {
      id: "dropped-4",
      block: "dropped",
      title: "China's biotechnology and genetic data posture",
      summary:
        "The 2025 report assesses that Beijing is investing heavily in collecting health and genetic data at home and abroad and can be globally competitive in certain low-cost, high-volume commodities such as biomanufacturing and genetic sequencing, and that it has identified genetic data as a national strategic resource. That assessment was not found by text match in the 2026 report.",
      category: null,
      quotes: [
        evidence(
          "previous",
          "Beijing is investing heavily in collecting health and genetic data both at home and abroad in pursuit of these goals, and has shown it can be globally competitive in certain low-cost, high-volume commodities, such as biomanufacturing and genetic sequencing.",
          13,
        ),
      ],
      terms: ["biotechnology", "genetic data"],
      question: "Does the 2026 report treat China's biotechnology posture elsewhere, and if not, why?",
      placeholder: false,
      classification: "substantive",
      topic: "China biotechnology and genetic data",
      dimensions: ["capabilities", "scale"],
      previousAssessment:
        "The 2025 report assesses Beijing's investment in collecting health and genetic data at home and abroad, its competitiveness in certain low-cost, high-volume commodities such as biomanufacturing and genetic sequencing, and the identification of genetic data as a national strategic resource, with state control over the country's gene banks.",
      currentAssessment: null,
      change:
        "The 2026 report mentions biotechnology once, in its WMD section, as a dual-use technology that could lead to novel biological threats or raise the potential for biological safety events. An assessment of China's biotechnology or genetic data posture was not found by text match in the 2026 report.",
      significance:
        "The 2025 assessment treats health and genetic data as a national strategic resource; a statement that health and genetic data are a national strategic resource was not found by text match in the 2026 report.",
      reviewerNote:
        "Searched all 34 pages of the 2026 report for biotechnology, biotech, genetic data, gene bank, health data, biomanufacturing and genetic sequencing. The only occurrence is on page 19, in the WMD section, about dual-use biotechnology risks. Re-checked on Dec 11, 2026 against the Senate Select Committee copy, which has a text layer on pages 2 to 33 (the dni.gov copy has pages with no text layer, which the first search skipped). No new matches. Not found in the material reviewed.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-23",
      block: "changed",
      title: "Iran and the region after Operation Epic Fury",
      summary:
        "The 2025 edition expects the situation in Gaza, Israel-Hizballah and Israel-Iran dynamics to remain volatile, and assesses that Iran's prospects for reconstituting its force losses and posing a credible deterrent are dim in the near term. The 2026 edition says the U.S.-led Operation Epic Fury is advancing fundamental change in the region, resulting in weakening Iran and its partners and proxies, and that Iran will try to recover and rebuild its influence, including a viable retaliatory threat.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "We expect the situation in Gaza, as well as Israel-Hizballah and Israel–Iran dynamics, to remain volatile.",
          25,
        ),
        evidence(
          "previous",
          "The IC assesses Iran’s prospects for reconstituting force losses and posing a credible deterrent, particularly to Israeli actions, are dim in the near-term.",
          24,
        ),
        evidence(
          "current",
          "The U.S.-led Operation Epic Fury launched at the end of February is advancing fundamental change in the region that began with HAMAS’s attack on Israel on 7 October 2023 and continued with the 12-Day War, resulting in weakening Iran and its partners and proxies.",
          29, "mirror",
        ),
        evidence(
          "current",
          "Iran, meanwhile, will try to recover and rebuild its influence, including maintaining its ability to project power and pose a viable retaliatory threat to Israeli and U.S. interests.",
          30,
        ),
      ],
      terms: [],
      question: "Does the 2026 statement that Iran will try to recover and rebuild replace the 2025 judgment that its prospects for reconstituting are dim, or is it the same judgment applied after a war?",
      placeholder: false,
      classification: "substantive",
      topic: "Middle East: Iran, Israel and the region",
      dimensions: ["framing", "capabilities"],
      previousAssessment:
        "The report expects the situation in Gaza, as well as Israel-Hizballah and Israel-Iran dynamics, to remain volatile. It assesses that Iran's prospects for reconstituting force losses and posing a credible deterrent, particularly to Israeli actions, are dim in the near term.",
      currentAssessment:
        "The report says the U.S.-led Operation Epic Fury, launched at the end of February, is advancing fundamental change in the region that began with HAMAS's attack on Israel in October 2023 and continued with the 12-Day War, resulting in weakening Iran and its partners and proxies. It says Iran will try to recover and rebuild its influence, including its ability to project power and pose a viable retaliatory threat to Israeli and U.S. interests.",
      change:
        "The 2025 text describes a volatile situation and a limited Iranian ability to rebuild. The 2026 text describes regional change driven by a U.S.-led operation, and an Iran that is weakened but intends to rebuild. The 2026 passage says what Iran will try to do, not whether it will succeed; the 2025 passage gave a judgment on the prospects.",
      significance:
        "A reader comparing Iran's outlook across the two editions is comparing a judgment made before the campaign with one made during it.",
      reviewerNote:
        "Compared the Iran and Middle East conflict passages of the 2025 report (pp. 22 to 25) with the Middle East and Iran passages of the 2026 report (pp. 29 to 32). Iran's weapons status (changed-11), Iran's cyber intent (changed-12) and the Syria, HAMAS and Hizballah comparison (changed-24) are separate findings and are not repeated here. Page 29 of the 2026 report has no text layer in the dni.gov copy, so that quote cites the Senate Select Committee copy.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-24",
      block: "changed",
      title: "Syria's government, HAMAS and Hizballah",
      summary:
        "The 2025 edition says the fall of the Asad regime has created conditions for extended instability in Syria, that HAMAS probably has used the ceasefire to reinforce and resupply so that it can fight again, and that a weakened Hizballah maintains the capability to target U.S. persons and interests. The 2026 edition says Syria's government is focused on asserting control over former Syrian Democratic Forces territory, that HAMAS is degraded but has used the cease-fire to restore some of its capabilities and control over parts of Gaza, and that renewed conflict with Israel almost certainly will further weaken Hizballah.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "The fall of President Bashar al-Asad’s regime at the hands of opposition forces led by Hay'at Tahrir al-Sham (HTS)—a group formerly associated with al-Qa‘ida—has created conditions for extended instability in Syria and could contribute to a resurgence of ISIS and other Islamist terror groups.",
          23,
        ),
        evidence(
          "current",
          "Syria’s Government is focused on asserting control over the vast territory formerly controlled by the Kurdish-led Syrian Democratic Forces and advancing President Ahmad al-Shara’s goal of unifying Syria.",
          30,
        ),
        evidence(
          "previous",
          "The group retains thousands of fighters and much of its underground infrastructure, and probably has used the ceasefire to reinforce and resupply its military and munitions stock so that it can fight again.",
          25,
        ),
        evidence(
          "current",
          "HAMAS is degraded but has used the cease-fire with Israel to restore some of its capabilities and control over parts of Gaza.",
          30,
        ),
        evidence(
          "previous",
          "Although weakened, Hizballah maintains the capability to target U.S. persons and interests in the region, worldwide, and—to a lesser extent—in the United States.",
          25,
        ),
        evidence(
          "current",
          "Lebanese Hizballah’s decision to attack Israel on behalf of Iran has exposed the group to new military pressure from Israel at the same time that support from Iran appears uncertain going forward. The group had been trying to rebuild its military capabilities and revive its political influence in Lebanon, but renewed conflict with Israel almost certainly will further weaken the group and lead to internal debate about its future.",
          31,
        ),
      ],
      terms: [],
      question: "Does the 2026 account of HAMAS restoring some capabilities confirm the 2025 judgment that it probably used the ceasefire to rebuild, or does it describe a different state of affairs?",
      placeholder: false,
      classification: "substantive",
      topic: "Middle East: Syria, HAMAS and Hizballah",
      dimensions: ["capabilities", "framing"],
      previousAssessment:
        "The report says the fall of President Bashar al-Asad's regime has created conditions for extended instability in Syria and could contribute to a resurgence of ISIS and other Islamist terror groups. It says HAMAS retains thousands of fighters and much of its underground infrastructure and probably has used the ceasefire to reinforce and resupply so that it can fight again, and that, although weakened, Hizballah maintains the capability to target U.S. persons and interests in the region, worldwide and, to a lesser extent, in the United States.",
      currentAssessment:
        "The report says Syria's government is focused on asserting control over the territory formerly controlled by the Kurdish-led Syrian Democratic Forces and advancing President Ahmad al-Shara's goal of unifying Syria. It says HAMAS is degraded but has used the cease-fire with Israel to restore some of its capabilities and control over parts of Gaza. It says Hizballah's decision to attack Israel on behalf of Iran has exposed the group to new military pressure while support from Iran appears uncertain, and that renewed conflict with Israel almost certainly will further weaken it.",
      change:
        "On HAMAS and Hizballah, both editions describe weakened groups. The 2025 text says what each retains; the 2026 text says what each has done since and what it now faces. On Syria, the 2025 text assesses the risks created by the regime's fall, and the 2026 text describes what the new government is doing.",
      significance:
        "Both editions assess the same actors, so this is a change in the assessment over time, not a new topic. A reader can check the 2025 expectation that HAMAS could fight again against the 2026 statement that it has restored some capabilities.",
      reviewerNote:
        "Compared 2025 pp. 23 and 25 with 2026 pp. 30 and 31. ISIS and al-Qa'ida in Syria (2026 p. 31) is part of the membership and reconstitution finding (added-3) and is not repeated here. The 2026 quotes are on pages that have a text layer in the dni.gov copy.",
      findingStatus: "reviewed",
    },
    {
      id: "added-9",
      block: "added",
      title: "Europe's defense spending, migration and integration",
      summary:
        "Europe was not found by text match as a subject of assessment in the 2025 report. The 2026 report has a Europe section that assesses European defense spending, national debt and slow growth, and the effects of large-scale migration, including Islamist radicalization within some immigrant communities.",
      category: null,
      quotes: [
        evidence(
          "current",
          "European leaders have taken action to reverse decades of underinvestment in defense and national security and are increasing defense spending.",
          25,
        ),
        evidence(
          "current",
          "In addition, many countries across the continent are contending with the effects of large-scale migration, to include Islamist radicalization within some immigrant communities.",
          25,
        ),
      ],
      terms: [],
      question: "Is Europe a new subject of assessment in the 2026 report, or is the same ground covered in the 2025 report under Russia, NATO and terrorism?",
      placeholder: false,
      classification: "substantive",
      topic: "Europe: migration, integration and defense spending",
      dimensions: ["geography", "policy"],
      previousAssessment:
        "A section on Europe was not found by text match in the 2025 report, and its contents page (p. 3) lists none. Europe appears only in passing: European unity and Finland and Sweden joining NATO, in the Russia section (p. 22); insecurity among NATO Allies in Central, Eastern and Northern Europe as a risk of the war continuing (p. 19); and arrests of ISIS-K supporters in Europe (p. 6).",
      currentAssessment:
        "The 2026 report says the strength and resiliency of European countries have clear implications for U.S. interests and national security. It says European leaders have taken action to reverse decades of underinvestment in defense and are increasing defense spending, that much of Europe faces capacity limitations that inhibit robust security cooperation in the near term, that several EU members face mounting national debt and anemic growth, and that many countries are contending with the effects of large-scale migration, including Islamist radicalization within some immigrant communities.",
      change:
        "A new region is assessed. Its defense spending, capacity limits and migration are assessed in the 2026 report and were not found by text match in the 2025 report.",
      significance:
        "A reader looking for the report's view on European defense spending, migration or integration will find it only in the 2026 edition.",
      reviewerNote:
        "Searched pages 2 to 30 of the 2025 report (the text layer of the archive.dni.gov PDF; pages 1 and 31 are image-only covers with no text) for: defense spending, defence spending, European defense, immigrant, integration, assimilation, radicalization, Muslim Brotherhood, pension, demographic, migrant and EU. None was found by text match as an assessment of Europe. Hits that are about something else: defense spending once (p. 19, Russia's), demographic once (p. 16, China's leaders), migrant on pp. 4 and 8 (migration to the United States). Europe appears only in passing on pp. 6, 13, 15, 19, 22, 23 and 25. The 2025 contents page (p. 3) lists no Europe section. Both 2026 quotes are on p. 25, which has a text layer in the dni.gov copy.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-25",
      block: "changed",
      title: "Africa as a region: jihadist expansion, critical minerals and disease",
      summary:
        "The 2025 edition discusses Africa inside its terrorism section: the ISIS spokesman hailing the group's Africa expansion, and al-Qa'ida expanding its territorial control in West Africa. The 2026 edition gives Africa its own regional section. It says Africa has increasingly become a focal point for the global Sunni jihadist movement, that China-based firms own more productive mines across Africa for five critical minerals than any other country, and that infectious diseases endemic to Africa continue to crop up in new regions and threaten to spill over.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "In 2024, the ISIS spokesman publicly hailed the group’s Africa expansion, highlighting the growing importance of the continent to the group.",
          6,
        ),
        evidence(
          "previous",
          "In West Africa, al-Qa‘ida is expanding its territorial control by gaining inroads with civilians through the provision of services and intimidation, and is threatening urban centers in Burkina Faso and Mali",
          7,
        ),
        evidence(
          "current",
          "Africa has increasingly become a focal point for the global Sunni jihadist movement, as al-Qa‘ida and ISIS have exploited weak governance and local conflicts to expand their areas of operation, heightening the threat to U.S. interests in the region and fueling instability.",
          33,
        ),
        evidence(
          "current",
          "China-based firms own more productive mines across Africa for five critical minerals—bauxite, cobalt, graphite, lithium, and manganese",
          32, "mirror",
        ),
        evidence(
          "current",
          "Infectious diseases endemic to Africa, such as Ebola and Mpox, continue to crop up in new regions on the continent and threaten to spill over.",
          32, "mirror",
        ),
      ],
      terms: [],
      question: "Is the 2026 Africa section a change in what the report assesses, or a change in where the same assessments are placed?",
      placeholder: false,
      classification: "substantive",
      topic: "Africa",
      dimensions: ["geography", "economic"],
      previousAssessment:
        "The 2025 report assesses al-Qa'ida and ISIS activity in Africa within its terrorism discussion: ISIS-Somalia has doubled in size, ISIS-West Africa remains the largest branch, ISIS-Sahel is expanding into coastal West Africa, and al-Qa'ida is expanding its territorial control in West Africa and threatening urban centers in Burkina Faso and Mali. A section on Africa was not found by text match in the 2025 report, and its contents page (p. 3) lists none.",
      currentAssessment:
        "The 2026 report has an Africa section. It says African governments will use their wealth in critical minerals to seek partnerships, that China-based firms own more productive mines across Africa for five critical minerals than any other country, that infectious diseases such as Ebola and Mpox continue to crop up in new regions and threaten to spill over, and that al-Qa'ida and ISIS have exploited weak governance and local conflicts to expand their areas of operation.",
      change:
        "The jihadist assessment continues across both editions. The 2026 edition adds a regional frame and two topics that were not found by text match in the 2025 report: critical minerals and the spillover of infectious disease.",
      significance:
        "The 2026 report ties the minerals to advanced weapon and computer processing technology, areas in which it says China is seeking to become a global leader. That is a technology-competition point, not a terrorism one.",
      reviewerNote:
        "Searched pages 2 to 30 of the 2025 report (pages 1 and 31 are image-only covers) for critical mineral, cobalt, lithium, bauxite, graphite, manganese, Ebola, Mpox, infectious, spillover and spill over. None was found by text match. Disease appears twice, both on p. 14, about the origin of COVID-19. Africa appears on pp. 6 and 7 (terrorism), p. 17 (South Africa, in the BRICS group) and p. 23 (Iran's ties to African states). The 2025 contents page (p. 3) lists no Africa section. The coverage row currently says added; this finding is filed as changed because both editions assess jihadist activity in Africa, the same reasoning used for moving added-4 to changed-21. Both 2026 quotes on p. 32 have no text layer in the dni.gov copy, so they cite the Senate Select Committee copy.",
      findingStatus: "reviewed",
    },
    {
      id: "added-10",
      block: "added",
      title: "India-Pakistan nuclear risk and Pakistan-Taliban clashes",
      summary:
        "India-Pakistan relations were not found by text match in the 2025 report, which mentions Pakistan only as the target of Tehrik-e-Taliban attacks. The 2026 report has a South Asia section that assesses India-Pakistan relations as a risk for nuclear conflict, reports fighting between the Afghan Taliban and Pakistan, and says Pakistan continues to develop increasingly sophisticated missile technology.",
      category: null,
      quotes: [
        evidence(
          "current",
          "India–Pakistan relations remain a risk for nuclear conflict given past conflicts where these two nuclear states squared off, creating the danger of escalation.",
          24, "mirror",
        ),
        evidence(
          "current",
          "President Trump’s intervention deescalated the most recent nuclear tensions, and we assess that neither country seeks to return to open conflict, but that conditions exist for terrorist actors to continue to create catalysts for crises.",
          24, "mirror",
        ),
        evidence(
          "current",
          "On 26 February, the Afghan Taliban launched strikes against Pakistani military positions along their shared border, claiming retaliation for prior Pakistani airstrikes. Pakistan responded within hours by bombing Afghan border provinces and the capital Kabul—the first time Pakistan has struck Afghanistan’s urban centers.",
          25,
        ),
        evidence(
          "current",
          "Pakistan continues to develop increasingly sophisticated missile technology that provides its military the means to develop missile systems with the capability to strike targets beyond South Asia, and if these trends continue, ICBMs that would threaten the U.S.",
          25,
        ),
      ],
      terms: [],
      question: "Does the 2026 report assess a South Asia risk that the 2025 report did not address, or one it addressed under another heading?",
      placeholder: false,
      classification: "substantive",
      topic: "India-Pakistan nuclear tensions and the Taliban",
      dimensions: ["geography", "likelihood"],
      previousAssessment:
        "India-Pakistan relations and Pakistan-Afghanistan relations were not found by text match in the 2025 report. Pakistan appears once, on p. 7, as the target of Tehrik-e-Taliban (TTP) operations, and anti-India groups, including Lashkar-e Tayyiba, are named once on the same page as a concern because of their historical links with al-Qa'ida.",
      currentAssessment:
        "The 2026 report says India-Pakistan relations remain a risk for nuclear conflict given past conflicts, and that the terrorist attack near Pahalgam demonstrated the dangers of terrorist attacks sparking conflict. It credits a U.S. intervention with deescalating the most recent tensions and assesses that neither country seeks to return to open conflict but that conditions exist for terrorist actors to create catalysts for crises. It reports that the Afghan Taliban struck Pakistani military positions on 26 February and that Pakistan responded by bombing Afghan border provinces and Kabul, the first time Pakistan has struck Afghanistan's urban centers, and that Pakistan continues to develop increasingly sophisticated missile technology with the capability to strike targets beyond South Asia and, if these trends continue, ICBMs that would threaten the U.S.",
      change:
        "A new regional assessment: a nuclear-conflict risk between two named states, fighting between the Taliban and Pakistan, and Pakistan's missile development.",
      significance:
        "A reader looking for the report's view on India-Pakistan risk or the Pakistan-Taliban fighting will find it only in the 2026 edition.",
      reviewerNote:
        "Searched pages 2 to 30 of the 2025 report (pages 1 and 31 are image-only covers) for India-Pakistan, India and Pakistan, Kashmir, Pahalgam, nuclear conflict, Pakistan, Taliban, Afghan, India and Lashkar. Not found by text match: India-Pakistan, India and Pakistan, Kashmir, Pahalgam, nuclear conflict. Found, but about something else: Pakistan once (p. 7, TTP targets the Pakistani government), Taliban once (p. 7, inside Tehrik-e-Taliban), Afghan once (p. 6, an Afghan national arrested for planning an election day attack in the United States), India on p. 6 (fentanyl precursors), p. 7 (anti-India groups) and p. 17 (BRICS). The existing coverage note says the 2025 edition mentions the Taliban and Pakistan only in the North Korea and Russia sections; the text search shows the hits are on p. 7, in the terrorism section, so that note should be corrected. ISIS-K and South Asia stays an unchanged row and is not repeated here. The 2026 quotes on p. 24 have no text layer in the dni.gov copy, so they cite the Senate Select Committee copy; the p. 25 quotes are in both copies.",
      findingStatus: "reviewed",
    },
    {
      id: "added-11",
      block: "added",
      title: "Venezuela and Latin America as a regional assessment",
      summary:
        "The 2025 report discusses the Western Hemisphere through drug trafficking and migration, and names Venezuela only among the nationalities most frequently encountered at the U.S.-Mexico border. The 2026 report has a Western Hemisphere section that assesses Venezuela's government after the arrest of Nicolas Maduro, expects hotspots of volatility across Latin America and the Caribbean, and says China, Russia and Iran are seeking to sustain engagement in the region.",
      category: null,
      quotes: [
        evidence(
          "current",
          "Venezuela continues to struggle with many of these dynamics, but since the arrest of Nicolas Maduro—who led a corrupt, authoritarian government—we have seen a willingness on the part of the Venezuelan Government to cooperate with the U.S. to open up its economy and develop the country’s abundant oil and natural gas extraction capability.",
          20,
        ),
        evidence(
          "current",
          "Latin America and the Caribbean almost certainly will see hotspots of volatility during the coming year, which have the potential to undermine or distract countries, particularly U.S. partners, from improving living conditions, tackling illicit drug flows, and warding off foreign influence.",
          20,
        ),
        evidence(
          "current",
          "China, Russia, and Iran are seeking to sustain economic, political, and military engagement with Latin America that may conflict with U.S. interests in the region.",
          20,
        ),
      ],
      terms: [],
      question: "Is Latin America a new subject of assessment in the 2026 report, beyond the drug and migration topics both editions cover?",
      placeholder: false,
      classification: "substantive",
      topic: "Western Hemisphere: Venezuela and Latin America",
      dimensions: ["geography", "economic"],
      previousAssessment:
        "The 2025 report covers the Western Hemisphere only through drug trafficking (p. 5) and migration (p. 8). Venezuela appears once, on p. 8, among the nationalities most frequently encountered at the U.S.-Mexico border. An assessment of Venezuela's government, of Latin American economies or of foreign powers' engagement in the region was not found by text match.",
      currentAssessment:
        "The 2026 report says Venezuela continues to struggle with the region's dynamics, but since the arrest of Nicolas Maduro its government has shown a willingness to cooperate with the U.S. to open up its economy and develop its oil and natural gas extraction capability, and has released some political prisoners as part of an amnesty program. It says Latin America and the Caribbean almost certainly will see hotspots of volatility, that the review of the U.S.-Mexico-Canada Agreement almost certainly will increase uncertainty among Latin American economies, and that China, Russia and Iran are seeking to sustain economic, political and military engagement in the region that may conflict with U.S. interests.",
      change:
        "A new region is assessed beyond drugs and migration: Venezuela's government after Maduro's arrest, regional volatility, and the engagement of China, Russia and Iran.",
      significance:
        "A reader looking for the report's view on Venezuela, trade uncertainty in Latin America or foreign engagement there will find it only in the 2026 edition.",
      reviewerNote:
        "Searched pages 2 to 30 of the 2025 report (pages 1 and 31 are image-only covers) for Venezuela, Maduro, Latin America, Caribbean, USMCA, Cuba, Nicaragua, Western Hemisphere, amnesty, political prisoner and hotspots of volatility. Not found by text match: Maduro, Latin America, Caribbean, USMCA, Cuba, amnesty, political prisoner, hotspots of volatility. Found, but about something else: Venezuela once (p. 8, nationalities at the border), Nicaragua twice (p. 8, visa rules and migration), Western Hemisphere on p. 5 (drug trafficking) and p. 8 (migration). Drug trafficking and migration are already covered by the illegal drugs rows and changed-4 and are not repeated here. All three 2026 quotes are on p. 20, which has a text layer in the dni.gov copy.",
      findingStatus: "reviewed",
    },
  ],
  stated: [
    {
      id: "impacts-1",
      kind: "risk",
      title: "Quantum computing and encryption",
      quote: evidence(
        "current",
        "CRQC could break the current encryption methods used to protect sensitive finance, health care, and government information, leading to a compromise in the confidentiality and integrity of the information.",
        13,
      ),
      reading: {
        text: "Quantum has moved from a footnote to a named threat. The 2025 report mentions quantum only once, in a list of Chinese tech priorities. The 2026 report treats it as a direct risk to the encryption that protects finance, health care and government data, even though no one has built the machine yet. We expect later editions to keep it on the list and get more specific. Anyone holding sensitive data that has to stay secret for years should start moving to quantum-resistant encryption now, not wait for a date the report itself calls unclear.",
        approved: true,
        approvedBy: "Team",
        approvedOn: "2026-12-11",
      },
      placeholder: false,
    },
    {
      id: "impacts-2",
      kind: "risk",
      title: "Russia and the risk of escalation",
      quote: evidence(
        "current",
        "The most dangerous threat posed by Russia to the U.S. is an escalatory spiral in an ongoing conflict such as Ukraine or a new conflict that led to direct hostilities, including nuclear exchanges.",
        26,
      ),
      reading: {
        text: "The report calls an escalatory spiral the most dangerous thing Russia poses to the U.S., and we think that is the right place to put it. The risk was already in the 2025 report, and the 2026 report says the war's continuation increases it. We expect later editions to keep it first and to name more concrete triggers, because the report already cites Russian sabotage in Europe and nuclear threats as evidence. Plan for escalation as a real possibility, not a remote one.",
        approved: true,
        approvedBy: "Team",
        approvedOn: "2026-12-11",
      },
      placeholder: false,
    },
    {
      id: "impacts-3",
      kind: "risk",
      title: "Terrorism inspired by Iran after Khamenei's death",
      quote: evidence(
        "current",
        "Prominent Shia religious leaders in Iran issued religious decrees calling to avenge Khamenei, which is likely to inspire at least some individuals to seek to conduct terrorist activities against U.S. targets worldwide.",
        10,
      ),
      reading: {
        text: "The most useful point here is who the risk comes from. Calls to avenge Khamenei are religious decrees, the kind of message that reaches individuals more easily than organized teams, and the same report says U.S.-based lone offenders are the most likely terrorist attack scenario in the Homeland. It also says Iran has proven capable of lethal operations against Americans and probably will try again if the current government stays in power and can rebuild, and that Tehran almost certainly will seek revenge for Khamenei's death if the regime survives. We expect this to be a standing risk in the next edition, framed around inspired individuals as well as directed plots, for as long as the regime survives. Security planning for U.S. targets should cover both.",
        approved: true,
        approvedBy: "Team",
        approvedOn: "2026-12-11",
      },
      placeholder: false,
    },
    {
      id: "impacts-4",
      kind: "impact",
      title: "AI already in use in war",
      quote: evidence(
        "current",
        "In the defense industry, AI has already been employed in recent conflicts to influence targeting and streamline decisionmaking, marking a significant shift in the nature of modern warfare.",
        12,
      ),
      reading: {
        text: "The word that matters is \"already.\" The report states that AI has been used in recent conflicts to influence targeting and streamline decisionmaking, and calls that a significant shift in the nature of modern warfare. Next to its other AI points, that China is the most capable competitor and aims to displace the U.S. as the global AI leader by 2030, and that AI autonomy carries risks that need careful human engineering before broad deployment, we read this as the report treating AI as an operational issue, not only a competitiveness one. We expect the next edition to tie AI more closely to specific conflicts and to cyber operations, which the report already says AI could influence. Anyone building or buying AI for high-stakes decisions should expect human control to be the question they get asked.",
        approved: true,
        approvedBy: "Team",
        approvedOn: "2026-12-11",
      },
      placeholder: false,
    },
    {
      id: "impacts-5",
      kind: "risk",
      title: "Growing weapons of mass destruction threats",
      quote: evidence(
        "current",
        "The range of WMD threats to the U.S. will grow as states create more diverse use options and delivery systems that could reduce the threshold for use, circumvent U.S. missile defenses, or evade detection.",
        18,
      ),
      reading: {
        text: "This is the report's broadest statement on WMD threats, and it points one way: more weapons, more ways to deliver them, and less warning. The 2026 report projects the missile threats to the Homeland growing to more than 16,000 by 2035 from more than 3,000 now, says countries without WMD may choose to pursue them as global norms deteriorate, and says China and Russia are developing nuclear-capable systems meant to bypass U.S. missile defenses. We expect later editions to keep widening this section, with missile defense and arms control in the foreground. Readers should treat the direction of travel as the finding: each edition is more likely to add to this list than to shorten it.",
        approved: true,
        approvedBy: "Team",
        approvedOn: "2026-12-11",
      },
      placeholder: false,
    },
    {
      id: "impacts-6",
      kind: "risk",
      title: "Dual-use biotechnology and biological threats",
      quote: evidence(
        "current",
        "Advances in dual-use biotechnology—including bioinformatics, synthetic biology, nanotechnology, and genomic editing—could lead to novel biological threats or raise the potential for biological safety events resulting in the unintentional release of pathogens.",
        19,
      ),
      reading: {
        text: "Biotechnology has changed roles in this report. In 2025 it sat in the China profile, where the report assessed Beijing's collection of health and genetic data. In 2026, biotechnology has been broadened and placed in the WMD section, as dual-use technology, from synthetic biology to genomic editing, that could lead to novel biological threats or an accidental release of pathogens. We read that as the report treating biotechnology as a weapons-safety problem, and a hard one: it also says dual-use technologies make it harder for the Intelligence Community to collect on and detect weapons development. We expect later editions to keep biotechnology in the WMD frame and to name more specific technologies as they mature. Labs and companies working in synthetic biology or genomic editing should expect scrutiny to focus on the technology itself, not on one country.",
        approved: true,
        approvedBy: "Team",
        approvedOn: "2026-12-11",
      },
      placeholder: false,
    },
  ],
  coverage: [
    { topic: "Report organization", previousPages: [3, 4], currentPages: [3, 4], result: "structural", itemId: "changed-16", reviewed: true },
    { topic: "Cyber organization", previousPages: [3, 4], currentPages: [3, 4], result: "structural", itemId: "changed-17", reviewed: true },
    { topic: "Technology challenges", previousPages: [3], currentPages: [3], result: "structural", itemId: "changed-18", reviewed: true },
    { topic: "Border security", previousPages: [3], currentPages: [3], result: "structural", itemId: "changed-19", reviewed: true },
    { topic: "Arms control organization", previousPages: [20], currentPages: [3], result: "structural", itemId: "changed-20", reviewed: true },
    { topic: "Artificial intelligence", previousPages: [13], currentPages: [12, 13], result: "changed", itemId: "changed-1", reviewed: true },
    { topic: "Quantum computing", previousPages: [13], currentPages: [13], result: "added", itemId: "added-1", reviewed: true },
    { topic: "Synthetic opioids", previousPages: [5], currentPages: [5, 6], result: "changed", itemId: "changed-2", reviewed: true },
    { topic: "Fentanyl precursors", previousPages: [6], currentPages: [6], result: "changed", itemId: "changed-3", reviewed: true },
    { topic: "Migration", previousPages: [8], currentPages: [7], result: "changed", itemId: "changed-4", reviewed: true },
    { topic: "Domestic terrorism", previousPages: [6], currentPages: [8, 9], result: "changed", itemId: "changed-5", reviewed: true },
    { topic: "Space competition", previousPages: [15], currentPages: [15], result: "changed", itemId: "changed-6", reviewed: true },
    { topic: "Adversary cooperation", previousPages: [29, 30, 31], currentPages: [19, 20], result: "changed", itemId: "changed-7", reviewed: true },
    { topic: "China and Taiwan", previousPages: [11, 12], currentPages: [22], result: "changed", itemId: "changed-8", reviewed: true },
    { topic: "The Arctic", previousPages: [17], currentPages: [11, 12], result: "changed", itemId: "changed-9", reviewed: true },
    { topic: "Russia and Ukraine", previousPages: [19, 20], currentPages: [28], result: "changed", itemId: "changed-10", reviewed: true },
    { topic: "Iran weapons of mass destruction", previousPages: [26], currentPages: [18], result: "changed", itemId: "changed-11", reviewed: true },
    { topic: "Iran cyber operations", previousPages: [26], currentPages: [16, 17], result: "changed", itemId: "changed-12", reviewed: true },
    { topic: "North Korea cyber operations", previousPages: [28, 29], currentPages: [17], result: "changed", itemId: "changed-13", reviewed: true },
    { topic: "Ransomware", previousPages: [7, 8], currentPages: [17], result: "changed", itemId: "changed-14", reviewed: true },
    { topic: "Counterspace", previousPages: [21, 22], currentPages: [16], result: "changed", itemId: "changed-15", reviewed: true },
    { topic: "Missile threat to the Homeland", previousPages: [], currentPages: [10, 11], result: "added", itemId: "added-2", reviewed: true },
    { topic: "Al-Qaida and ISIS membership", previousPages: [], currentPages: [10], result: "added", itemId: "added-3", reviewed: true },
    { topic: "North Korea revenue", previousPages: [27], currentPages: [24, 25], result: "changed", itemId: "changed-21", reviewed: true },
    { topic: "Global armed conflict", previousPages: [], currentPages: [14, 15], result: "added", itemId: "added-5", reviewed: true },
    { topic: "Proliferation to non-WMD states", previousPages: [], currentPages: [17], result: "added", itemId: "added-6", reviewed: true },
    { topic: "Russia and arms control", previousPages: [], currentPages: [19], result: "added", itemId: "added-7", reviewed: true },
    { topic: "Missile defense and the Golden Dome", previousPages: [], currentPages: [11], result: "added", itemId: "added-8", reviewed: true },
    { topic: "COVID-19 origins", previousPages: [14, 15], currentPages: [], result: "dropped", itemId: "dropped-1", reviewed: true, note: "The 2025 judgment on the cause of the pandemic was not found by text match in the 2026 text. Searched all 34 pages, using the Senate Select Committee copy for the pages with no text layer in the dni.gov copy. Reviewed and approved by Mike Valdes in the ATA 2025 to 2026 card review (final summary, Dec 11, 2026)." },
    { topic: "Malign influence activities", previousPages: [15, 20, 26], currentPages: [27], result: "dropped", itemId: "dropped-2", reviewed: true, note: "The per-actor malign influence assessment was not found by text match in the 2026 text; influence operations appear once, inside a list of Russia's gray zone tools. Searched all 34 pages, using the Senate Select Committee copy for the pages with no text layer in the dni.gov copy. Reviewed and approved by Mike Valdes in the ATA 2025 to 2026 card review (final summary, Dec 11, 2026)." },
    { topic: "China economic espionage", previousPages: [13], currentPages: [21], result: "changed", itemId: "changed-22", reviewed: true, note: "The 2025 intellectual property assessment and its figures are not in the 2026 text. The 2026 text carries a general cyber espionage capability statement on page 21, which has no text layer in the dni.gov PDF." },
    { topic: "China biotechnology and genetic data", previousPages: [13], currentPages: [], result: "dropped", itemId: "dropped-4", reviewed: true, note: "The 2025 assessment of health and genetic data as a national strategic resource was not found by text match in the 2026 text. Searched all 34 pages, using the Senate Select Committee copy for the pages with no text layer in the dni.gov copy. Reviewed and approved by Mike Valdes in the ATA 2025 to 2026 card review (final summary, Dec 11, 2026)." },
    { topic: "Illegal drugs: Mexico-based groups", previousPages: [5, 6], currentPages: [5, 6], result: "unchanged", reviewed: true },
    { topic: "Illegal drugs: Colombia-based groups", previousPages: [6], currentPages: [6], result: "unchanged", reviewed: true },
    { topic: "Transnational gangs and human trafficking", previousPages: [7, 8, 9], currentPages: [6, 7], result: "unchanged", reviewed: true },
    { topic: "Terrorism: organization and capability", previousPages: [6], currentPages: [7, 8, 9], result: "unchanged", reviewed: true },
    { topic: "ISIS-K and South Asia", previousPages: [6], currentPages: [24], result: "unchanged", reviewed: true },
    { topic: "Homeland defense and missile threats", previousPages: [9, 14], currentPages: [10, 11], result: "unchanged", reviewed: true },
    { topic: "China: strategic overview", previousPages: [9], currentPages: [21], result: "unchanged", reviewed: true },
    { topic: "China: military and PLA modernization", previousPages: [10, 11], currentPages: [21, 22], result: "unchanged", reviewed: true },
    { topic: "China: economics and supply chains", previousPages: [12], currentPages: [21], result: "unchanged", reviewed: true },
    { topic: "China: cyber", previousPages: [11], currentPages: [16], result: "unchanged", reviewed: true },
    { topic: "China: space", previousPages: [15], currentPages: [15], result: "unchanged", reviewed: true },
    { topic: "China: South China Sea and Japan", previousPages: [11, 12], currentPages: [22, 23], result: "unchanged", reviewed: true },
    { topic: "Russia: strategic overview", previousPages: [16, 17], currentPages: [26, 27], result: "unchanged", reviewed: true },
    { topic: "Russia: military", previousPages: [18], currentPages: [27], result: "unchanged", reviewed: true },
    { topic: "Russia: sanctions resilience and the economy", previousPages: [17, 23], currentPages: [27], result: "unchanged", reviewed: true },
    { topic: "Russia: cyber", previousPages: [19], currentPages: [16], result: "unchanged", reviewed: true },
    { topic: "North Korea: strategic overview", previousPages: [26, 27], currentPages: [24, 25], result: "unchanged", reviewed: true },
    { topic: "North Korea: nuclear program", previousPages: [27, 28], currentPages: [18, 24], result: "unchanged", reviewed: true },
    { topic: "Chemical and biological weapons", previousPages: [21, 26, 28], currentPages: [18, 19], result: "unchanged", reviewed: true },
    { topic: "Nuclear modernization", previousPages: [14, 21, 27], currentPages: [18], result: "unchanged", reviewed: true },
    { topic: "Middle East: Iran, Israel and the region", previousPages: [24, 25], currentPages: [29, 30, 31, 32], result: "changed", itemId: "changed-23", reviewed: true },
    { topic: "Middle East: Syria, HAMAS and Hizballah", previousPages: [23, 25], currentPages: [30, 31], result: "changed", itemId: "changed-24", reviewed: true },
    { topic: "Europe: migration, integration and defense spending", previousPages: [], currentPages: [25, 26], result: "added", itemId: "added-9", reviewed: true },
    { topic: "Africa", previousPages: [6, 7], currentPages: [32, 33], result: "changed", itemId: "changed-25", reviewed: true },
    { topic: "India-Pakistan nuclear tensions and the Taliban", previousPages: [], currentPages: [24, 25], result: "added", itemId: "added-10", reviewed: true },
    { topic: "Western Hemisphere: Venezuela and Latin America", previousPages: [], currentPages: [20], result: "added", itemId: "added-11", reviewed: true },
    { topic: "Iran: internal fragility", previousPages: [22, 23], currentPages: [19, 32], result: "unchanged", reviewed: true, note: "Both editions carry nearly the same judgment: the economic, political and societal seeds of popular discontent could threaten further domestic strife akin to earlier protests, the economy is beset by low growth, exchange rate volatility and high inflation, and these trends probably will continue for the foreseeable future absent sanctions relief (2025 p. 23, 2026 p. 32). The 2026 text updates the earlier protests to 2022, 2023 and 2025-2026, adds that the economy exacerbates the population's discontent, and adds government mismanagement, high-level corruption, low voter turnout and cynicism about peaceful political change. These are updates to the same judgment, so no finding is published. The stated intent to seek revenge for Khamenei's death is about Iran's external intent, not internal fragility." },
    { topic: "Terrorist group membership and reconstitution", previousPages: [6, 7], currentPages: [10, 31], result: "changed", itemId: "added-3", reviewed: true },
  ],
  reviewStatus: "reviewed",
};

// The FBI IC3 2023 to 2024 comparison, rebuilt with the comparative analysis protocol in
// AGENTS.md (roadmap M2-2). Every quote below was checked against the text layer of the official
// PDFs: the 2023 edition (34 pages) and the 2024 edition (47 pages). Both PDFs have a text layer on
// every page, and the PDF page indexes match the printed page numbers, so the page number on each
// quote is the page the quote is printed on.
//
// Findings are classified: "substantive" where the assessment itself changed, "structural" where
// only the organization, terminology or presentation changed. The page stays `draft` until a person
// has checked it. Our Take stays unpublished: it renders only with Mike's
// approval.
//
// Table rows are quoted with the column spacing collapsed to single spaces. The words, numbers and
// punctuation are as printed. The full review output, including the coverage audit and the open
// questions, is in docs/reviews/ic3-2023-2024-review.md.
const ic3_2024DraftPage: ChangePage = {
  editionId: "fbi-ic3-2024",
  themes: ["fraud-and-scams", "ransomware", "critical-infrastructure"],
  summary:
    "The 2024 report records fewer complaints than 2023 but higher reported losses, and it publishes fraud and cyber-threat totals that were not found by text match in the 2023 report.",
  topChanges: [
    {
      kind: "changed",
      title: "Complaints fall while reported losses rise",
      text: "The 2023 report records 880,418 complaints and potential losses exceeding $12.5 billion.\nThe 2024 report records 859,532 complaints and $16.6 billion in losses, and its p. 4 graphic labels the loss figure '33% Increase in Losses from 2023'.",
      anchor: "changed-1",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Investment fraud stays the costliest category",
      text: "The 2023 report lists $4,570,275,683 and 39,570.\nThe 2024 report lists $6,570,639,864 in investment-fraud losses and 47,919 complaints.",
      anchor: "changed-2",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Complainants aged 60 and older account for the most complaints and the most losses",
      text: "The 2023 report lists 101,068 complaints and $3.4 billion in losses.\nThe 2024 report lists 147,127 complaints and $4.8 billion in losses for complainants aged 60 and older.",
      anchor: "changed-14",
      placeholder: false,
    },
  ],
  changes: [
    {
      id: "changed-1",
      block: "changed",
      title: "Complaint count and reported losses move in opposite directions",
      summary:
        "The 2023 report records 880,418 complaints and potential losses exceeding $12.5 billion.\nThe 2024 report records 859,532 complaints and $16.6 billion in losses, and its p. 4 graphic labels the loss figure '33% Increase in Losses from 2023'.",
      category: "numbers",
      quotes: [
        evidence(
          "previous",
          "In 2023, IC3 received a record number of complaints from the American public: 880,418 complaints were registered, with potential losses exceeding $12.5 billion.",
          3,
        ),
        withNote(evidence("current", "In 2024, complaints totaled 859,532, with losses of $16.6 billion, representing a 33 percent increase from 2023.", 4), "Footnote text that describes the p. 4 graphic"),
        imageEvidence(
          "current",
          "33% Increase in Losses from 2023",
          4,
          "Graphic label on p. 4, printed as an image, so it is not in the PDF text layer. Checked by eye on the page.",
        ),
      ],
      terms: [],
      question:
        "How should a lower complaint count and a higher reported loss total be read side by side, given that IC3 describes its own figures as conservative?",
      placeholder: false,
      classification: "substantive",
      topic: "Overall complaints and reported losses",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 introduction reports a record number of complaints for the year and calls the figures conservative, noting that only about 20% of one ransomware group's victims reported to law enforcement.",
      currentAssessment:
        "The 2024 report records fewer complaints than 2023 and a larger loss total. Its p. 4 graphic labels the loss figure '33% Increase in Losses from 2023'.",
      change:
        "The complaint count falls by 20,886* and the reported loss total rises by about $4.1 billion*. The 2024 introduction presents the loss figure as a record and notes that fraud represented the bulk of reported losses. * Our calculation from the printed figures; the report does not state it.",
      significance:
        "The two headline numbers a reader takes from this report move in opposite directions, so the year-over-year story depends on which one is read.",
      numericNote:
        "Unit: complaints filed with IC3 and losses as reported in the complaint. Denominator: none; both are totals for the calendar year. Window: 2023 against 2024. Definition: complaint-based, self-reported by victims; the 2023 figure is described as potential losses and the 2024 figure as losses. IC3 states the figures are conservative and not a count of real-world crime.",
      reviewerNote:
        "The 2024 introduction on p. 3 gives the loss figure and the record framing; the complaint and loss totals are on p. 4. The 33 percent is printed on p. 4 in a graphic labelled 'Increase in Losses from 2023' and again in the footnote under it, which says 'a 33 percent increase from 2023'. The graphic text is an image, so the quote check cannot read it; it was checked by eye on the rendered page. Our check*: $16.6 billion against $12.5 billion is +32.8%*, consistent with 33 percent, but the 2023 figure is described as potential losses and the 2024 figure as losses. Both editions warn that complaints can be duplicates and that counts do not equal the number of people filing. * Our calculation from the printed figures; the report does not state it.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-2",
      block: "changed",
      title: "Investment fraud reported losses and complaints increase",
      summary:
        "The 2023 report lists 39,570 complaints and $4,570,275,683 in losses.\nThe 2024 report lists 47,919 investment-fraud complaints and $6,570,639,864 in losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Investment 39,570", 20, "2023 complaint table"),
        tableEvidence("current", "Investment 47,919", 18, "2024 column, three-year complaint table"),
        tableEvidence("previous", "Investment $4,570,275,683", 21, "2023 loss table"),
        tableEvidence("current", "Investment $6,570,639,864", 19, "2024 column, three-year loss table"),
      ],
      terms: [],
      question:
        "Should the page carry the share of total reported losses that investment fraud accounts for, or keep the comparison to the category totals the reports publish?",
      placeholder: false,
      classification: "substantive",
      topic: "Investment fraud",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 introduction states that investment fraud was once again the costliest type of crime tracked by IC3, and the 2023 loss table records $4,570,275,683 across 39,570 complaints.",
      currentAssessment:
        "The 2024 loss table records $6,570,639,864 across 47,919 complaints, the largest loss total in the 2024 table.",
      change:
        "Both the complaint count and the loss total for investment fraud rise. The category holds its place as the largest reported loss category in both editions.",
      significance:
        "Investment fraud is the largest line in the loss table, so its movement sets the shape of the year-over-year loss total.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars as recorded in the crime-type loss table. Denominator: none; category totals. Window: 2023 against 2024. Sources: the 2023 extracts are from the 2023 crime-type tables (pp. 20 and 21); the 2024 extracts are the 2024 column of the 2024 three-year tables (pp. 18 and 19). Definition: the crime type as assigned by IC3 analysts during complaint review. The 2023 narrative rounds the same figure to $4.57 billion.",
      reviewerNote:
        "The 2024 three-year table repeats the 2023 figure, and the same 2023 value was checked against the 2023 edition's own table on p. 21. The 2023 narrative on p. 12 gives the rounded form of the figure.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-3",
      block: "changed",
      title: "Cryptocurrency-related investment fraud losses increase",
      summary:
        "The 2023 report says investment fraud with a reference to cryptocurrency reached $3.96 billion.\nThe 2024 report's cryptocurrency-investment panel reports $5.8 billion in losses across 41,557 complaints.",
      category: "numbers",
      quotes: [
        evidence(
          "previous",
          "investment fraud with a reference to cryptocurrency rose from $2.57 billion in 2022 to $3.96 billion in 2023, an increase of 53%",
          12,
        ),
        chartEvidence(
          "current",
          "41,557 Complaints; $5.8 Billion in Losses",
          36,
          "2024 cryptocurrency investment panel",
        ),
        chartEvidence(
          "current",
          "29% Increase in Complaints from 2023",
          36,
          "2024 cryptocurrency investment panel",
        ),
        chartEvidence(
          "current",
          "47% Increase in Losses from 2023",
          36,
          "2024 cryptocurrency investment panel",
        ),
      ],
      terms: [],
      question:
        "Do the two editions count cryptocurrency-related investment fraud on the same basis, given that the 2023 report describes investment fraud with a reference to cryptocurrency and the 2024 report labels a Cryptocurrency Investment panel?",
      placeholder: false,
      classification: "substantive",
      topic: "Cryptocurrency investment fraud",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 investment section describes investment fraud with a reference to cryptocurrency as rising from $2.57 billion in 2022 to $3.96 billion in 2023, a 53 percent increase.",
      currentAssessment:
        "The 2024 report gives cryptocurrency investment fraud its own section with a panel reporting 41,557 complaints and $5.8 billion in losses, a stated 47 percent increase in losses from 2023.",
      change:
        "The reported loss total for cryptocurrency-related investment fraud is larger in the 2024 edition: $3.96 billion in the 2023 report and $5.8 billion in the 2024 report. That is a 46.5 percent* rise, which rounds to the 47 percent the 2024 panel states. * Our calculation from the printed figures; the report does not state it. The two editions describe the category in different words, so their inclusion rules are not shown to be identical.",
      significance:
        "Cryptocurrency fraud is one of the two areas the 2024 report gives a dedicated section to, and it is a large share of the total loss figure.",
      numericNote:
        "Unit: complaints and losses in US dollars. Denominator: none; panel totals. Window: 2023 against 2024. Definition: the 2023 report describes investment fraud with a reference to cryptocurrency; the 2024 report labels a Cryptocurrency Investment panel. The inclusion rules are not shown to be identical. The 2024 report's stated 47 percent matches the arithmetic on the two published totals: $5.8 billion divided by $3.96 billion is 1.465*, a rise of 46.5 percent*. * Our calculation from the printed figures; the report does not state it.",
      reviewerNote:
        "The 2024 panel states '47% Increase in Losses from 2023' and '29% Increase in Complaints from 2023' on p. 36, both quoted above. The 47 percent was checked against the two published loss totals and is consistent with them. The 2023 report states a loss total for this category on p. 12 but no complaint count was found for it by text match, so the 29 percent is not compared. The separate cryptocurrency descriptor totals are handled separately and are not the same measure.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-4",
      block: "changed",
      title: "Extortion complaints and reported losses rise",
      summary:
        "The 2023 report lists 48,223 complaints and $74,821,835 in losses.\nThe 2024 report lists 86,415 extortion complaints and $143,185,736 in losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Extortion 48,223", 20, "2023 complaint table"),
        tableEvidence("current", "Extortion 86,415", 18, "2024 column, three-year complaint table"),
        tableEvidence("previous", "Extortion $74,821,835", 21, "2023 loss table"),
        tableEvidence("current", "Extortion $143,185,736", 19, "2024 column, three-year loss table"),
      ],
      terms: [],
      question:
        "Are any extortion subtypes, or any reporting-practice change, material to reading this category's movement?",
      placeholder: false,
      classification: "substantive",
      topic: "Extortion",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 crime-type tables record 48,223 extortion complaints and $74,821,835 in losses.",
      currentAssessment:
        "The 2024 crime-type tables record 86,415 extortion complaints and $143,185,736 in losses.",
      change:
        "Complaints and reported losses for extortion both rise. The figures alone do not show what drove the movement.",
      significance:
        "Extortion is one of the larger categories in both tables, and the 2024 complaint count (86,415) is about 1.79 times* the 2023 count (48,223). * Our calculation from the printed figures; the report does not state it.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024. Sources: the 2023 extracts are from the 2023 crime-type tables (pp. 20 and 21); the 2024 extracts are the 2024 column of the 2024 three-year tables (pp. 18 and 19). Definition: the crime type as assigned by IC3 analysts. The 2024 report discusses extortion and sextortion separately in its cryptocurrency section, so category boundaries differ in detail between the table and the body text.",
      reviewerNote:
        "No cause is inferred from the totals. The 2024 report's complaint total for this category is also listed on p. 9.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-5",
      block: "changed",
      title: "Personal data breach complaints and reported losses rise",
      summary:
        "The 2023 report lists 55,851 complaints and $744,219,879 in losses.\nThe 2024 report lists 64,882 personal-data-breach complaints and $1,453,296,303 in losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Personal Data Breach 55,851", 20, "2023 complaint table"),
        tableEvidence(
          "current",
          "Personal Data Breach 64,882",
          18,
          "2024 column, three-year complaint table",
        ),
        tableEvidence("previous", "Personal Data Breach $744,219,879", 21, "2023 loss table"),
        tableEvidence(
          "current",
          "Personal Data Breach $1,453,296,303",
          19,
          "2024 column, three-year loss table",
        ),
      ],
      terms: [],
      question:
        "Should the page keep personal data breach distinct from the separate Data Breach category the reports also publish?",
      placeholder: false,
      classification: "substantive",
      topic: "Personal data breach",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 crime-type tables record 55,851 personal data breach complaints and $744,219,879 in losses, and publish a separate Data Breach line alongside it.",
      currentAssessment:
        "The 2024 crime-type tables record 64,882 personal data breach complaints and $1,453,296,303 in losses, with Data Breach still published as its own line.",
      change:
        "Both the complaint count and the loss total for personal data breach rise. The separate Data Breach category falls over the same period and is a different measure.",
      significance:
        "Personal data breach is among the largest loss categories in both editions, and its loss total roughly doubles.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024. Sources: the 2023 extracts are from the 2023 crime-type tables (pp. 20 and 21); the 2024 extracts are the 2024 column of the 2024 three-year tables (pp. 18 and 19). Definition: Personal Data Breach and Data Breach are separate crime types in both editions and are not added together or compared with each other.",
      reviewerNote:
        "The two categories are kept apart on purpose. The 2024 cyber-threat aggregate on p. 12 groups data breaches with ransomware and other attack vectors, which is a different scope again.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-6",
      block: "changed",
      title: "Phishing and spoofing complaints fall while reported losses rise",
      summary:
        "The 2023 report lists 298,878 complaints and $18,728,550 in losses.\nThe 2024 report lists 193,407 phishing and spoofing complaints and $70,013,036 in losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Phishing/Spoofing 298,878", 20, "2023 complaint table"),
        tableEvidence("current", "Phishing/Spoofing 193,407", 18, "2024 column, three-year complaint table"),
        tableEvidence("previous", "Phishing/Spoofing $18,728,550", 21, "2023 loss table"),
        tableEvidence("current", "Phishing/Spoofing $70,013,036", 19, "2024 column, three-year loss table"),
      ],
      terms: [],
      question:
        "How should a fall in complaint count and a rise in reported losses be presented without implying more or fewer phishing incidents outside IC3's complaint data?",
      placeholder: false,
      classification: "substantive",
      topic: "Phishing and spoofing",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 crime-type tables record 298,878 phishing and spoofing complaints and $18,728,550 in losses, the largest complaint count in the table.",
      currentAssessment:
        "The 2024 crime-type tables record 193,407 phishing and spoofing complaints and $70,013,036 in losses.",
      change:
        "The complaint count falls and the reported loss total rises over the same period.",
      significance:
        "Phishing and spoofing is the largest category by complaint count in both editions, so the direction of the count is the first thing a reader sees in the table.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024. Sources: the 2023 extracts are from the 2023 crime-type tables (pp. 20 and 21); the 2024 extracts are the 2024 column of the 2024 three-year tables (pp. 18 and 19). Definition: the crime type as assigned by IC3 analysts. These are complaint counts, not an estimate of phishing activity.",
      reviewerNote:
        "The page does not treat the complaint count as a measure of incidence.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-7",
      block: "changed",
      title: "Employment fraud complaints and reported losses rise",
      summary:
        "The 2023 report lists 15,443 complaints and $70,234,079 in losses.\nThe 2024 report lists 20,044 employment-fraud complaints and $264,223,271 in losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Employment 15,443", 20, "2023 complaint table"),
        tableEvidence("current", "Employment 20,044", 18, "2024 column, three-year complaint table"),
        tableEvidence("previous", "Employment $70,234,079", 21, "2023 loss table"),
        tableEvidence("current", "Employment $264,223,271", 19, "2024 column, three-year loss table"),
      ],
      terms: [],
      question:
        "Are the category definition and any loss adjustments the same in both editions, so that the two totals can be compared at all?",
      placeholder: false,
      classification: "substantive",
      topic: "Employment fraud",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 crime-type tables record 15,443 employment complaints and $70,234,079 in losses.",
      currentAssessment:
        "The 2024 crime-type tables record 20,044 employment complaints and $264,223,271 in losses.",
      change:
        "Both the complaint count and the loss total for employment fraud rise, with the loss total rising by a larger multiple than the complaint count.",
      significance:
        "The loss figure moves more than the complaint figure, so a reader who only reads complaint counts will not see the size of the change.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024. Sources: the 2023 extracts are from the 2023 crime-type tables (pp. 20 and 21); the 2024 extracts are the 2024 column of the 2024 three-year tables (pp. 18 and 19). Definition: the crime type as assigned by IC3 analysts, not a survey of employment scam activity.",
      reviewerNote:
        "The loss figure is a total across complaints, so a change in it reflects the mix of complaints as well as their count.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-8",
      block: "changed",
      title: "Tech support complaints fall while reported losses rise",
      summary:
        "The 2023 report lists 37,560 complaints and $924,512,658 in losses.\nThe 2024 report lists 36,002 tech-support complaints and $1,464,755,976 in losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Tech Support 37,560", 20, "2023 complaint table"),
        tableEvidence("current", "Tech Support 36,002", 18, "2024 column, three-year complaint table"),
        tableEvidence("previous", "Tech Support $924,512,658", 21, "2023 loss table"),
        tableEvidence("current", "Tech Support $1,464,755,976", 19, "2024 column, three-year loss table"),
      ],
      terms: [],
      question:
        "How should a category with fewer complaints and a much larger loss total be described without drawing a conclusion about severity per victim?",
      placeholder: false,
      classification: "substantive",
      topic: "Tech support fraud",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 crime-type tables record 37,560 tech-support complaints and $924,512,658 in losses, and the 2023 introduction names tech support scams the third-costliest type of crime tracked by IC3.",
      currentAssessment:
        "The 2024 crime-type tables record 36,002 tech-support complaints and $1,464,755,976 in losses, and the 2024 report describes a rise in tech-support scams targeting older adults.",
      change:
        "The complaint count falls slightly while the reported loss total rises by more than half.",
      significance:
        "Tech support fraud is the third-largest loss category in the 2024 table and the movement runs against the direction of the overall complaint count.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024. Sources: the 2023 extracts are from the 2023 crime-type tables (pp. 20 and 21); the 2024 extracts are the 2024 column of the 2024 three-year tables (pp. 18 and 19). Definition: the crime type as assigned by IC3 analysts. The total is not divided by the complaint count here, because the two move in opposite directions.",
      reviewerNote:
        "The 2024 report also records a rise in tech-support scams aimed at older adults in its cyber-enabled fraud section on p. 11.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-9",
      block: "changed",
      title: "Non-payment and non-delivery complaints edge down while reported losses rise",
      summary:
        "The 2023 report lists 50,523 complaints and $309,648,416 in losses.\nThe 2024 report lists 49,572 non-payment and non-delivery complaints and $785,436,888 in losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Non-payment/Non-Delivery 50,523", 20, "2023 complaint table"),
        tableEvidence(
          "current",
          "Non-Payment/Non-Delivery 49,572",
          18,
          "2024 column, three-year complaint table",
        ),
        tableEvidence("previous", "Non-payment/Non-Delivery $309,648,416", 21, "2023 loss table"),
        tableEvidence(
          "current",
          "Non-Payment/Non-Delivery $785,436,888",
          19,
          "2024 column, three-year loss table",
        ),
      ],
      terms: [],
      question:
        "Should the change in how this category is labelled in the two editions be recorded as vocabulary only, with no category change implied?",
      placeholder: false,
      classification: "substantive",
      topic: "Non-payment and non-delivery",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 crime-type tables record 50,523 non-payment and non-delivery complaints and $309,648,416 in losses.",
      currentAssessment:
        "The 2024 crime-type tables record 49,572 non-payment and non-delivery complaints and $785,436,888 in losses.",
      change:
        "The complaint count is close to flat and slightly lower, and the reported loss total rises. The 2024 table capitalises the label differently.",
      significance:
        "A category whose complaint count barely moves can still add a substantial amount to the reported loss total.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024. Sources: the 2023 extracts are from the 2023 crime-type tables (pp. 20 and 21); the 2024 extracts are the 2024 column of the 2024 three-year tables (pp. 18 and 19). Definition: the same crime type in both editions; the 2023 edition prints Non-payment/Non-Delivery and the 2024 edition prints Non-Payment/Non-Delivery.",
      reviewerNote:
        "The label difference is treated as vocabulary. No category boundary change is inferred.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-10",
      block: "changed",
      title: "Business email compromise complaints stay level while reported losses fall",
      summary:
        "The 2023 report lists 21,489 complaints and $2,946,830,270 in losses.\nThe 2024 report lists 21,442 business email compromise complaints and $2,770,151,146 in losses.",
      category: "numbers",
      quotes: [
        evidence(
          "previous",
          "The second-costliest type of crime was business e-mail compromise (BEC), with 21,489 complaints amounting to $2.9 billion in reported losses.",
          3,
        ),
        evidence(
          "previous",
          "In 2023, the IC3 received 21,489 BEC complaints with adjusted losses over 2.9 billion.",
          11,
        ),
        tableEvidence("previous", "BEC 21,489", 20, "2023 complaint table"),
        tableEvidence(
          "current",
          "Business Email Compromise 21,442",
          18,
          "2024 column, three-year complaint table",
        ),
        tableEvidence("previous", "BEC $2,946,830,270", 21, "2023 loss table"),
        tableEvidence(
          "current",
          "Business Email Compromise $2,770,151,146",
          19,
          "2024 column, three-year loss table",
        ),
      ],
      terms: [],
      question:
        "Is a near-flat complaint count with a smaller loss total a change worth publishing on its own, or a line that belongs in the wider fraud picture?",
      placeholder: false,
      classification: "substantive",
      topic: "Business email compromise",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 overview states that the IC3 received 21,489 BEC complaints with adjusted losses over 2.9 billion, and the 2023 loss table records $2,946,830,270. The 2023 introduction calls it the second-costliest type of crime tracked by IC3.",
      currentAssessment:
        "The 2024 loss table records $2,770,151,146 across 21,442 complaints, and the 2024 table names the category Business Email Compromise.",
      change:
        "The complaint count is close to level (21,489 to 21,442) and the reported loss total is lower ($2,946,830,270 to $2,770,151,146). The category is the second-largest line in the loss table in both editions, behind investment fraud.",
      significance:
        "It is the largest loss category after investment fraud in both editions, so the lower total changes its figure but not its place in the table.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars. Denominator: none; category totals. Window: 2023 against 2024. Sources: the 2023 extracts are from the 2023 crime-type tables (pp. 20 and 21); the 2024 extracts are the 2024 column of the 2024 three-year tables (pp. 18 and 19). Definition: the 2023 overview's prose rounds the loss figure to 2.9 billion; the table value $2,946,830,270 is used for the comparison, and the 2024 edition's table carries the same 2023 value.",
      reviewerNote:
        "The 2024 edition spells the category out in full where the 2023 table used BEC. The 2023 narrative's rounded figure is not used for the numeric comparison.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-11",
      block: "changed",
      title: "Confidence and romance fraud complaints and reported losses rise slightly",
      summary:
        "The 2023 report lists 17,823 complaints and $652,544,805 in losses.\nThe 2024 report lists 17,910 confidence and romance fraud complaints and $672,009,052 in losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Confidence/Romance 17,823", 20, "2023 complaint table"),
        tableEvidence(
          "current",
          "Confidence Fraud/Romance 17,910",
          18,
          "2024 column, three-year complaint table",
        ),
        tableEvidence("previous", "Confidence/Romance $652,544,805", 21, "2023 loss table"),
        tableEvidence(
          "current",
          "Confidence Fraud/Romance $672,009,052",
          19,
          "2024 column, three-year loss table",
        ),
      ],
      terms: [],
      question:
        "Is the addition of Fraud to this category's name in the 2024 table a vocabulary change only, with no change to what the category covers?",
      placeholder: false,
      classification: "substantive",
      topic: "Confidence and romance fraud",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 crime-type tables record 17,823 confidence and romance fraud complaints and $652,544,805 in losses.",
      currentAssessment:
        "The 2024 crime-type tables record 17,910 confidence and romance fraud complaints and $672,009,052 in losses, under a label that now includes the word Fraud.",
      change:
        "Both totals move by a small amount. The label in the 2024 table reads Confidence Fraud/Romance where the 2023 table reads Confidence/Romance.",
      significance:
        "A reader comparing the two tables has to match the labels before reading the numbers, and the change is small enough that the label matters more than the movement.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024. Sources: the 2023 extracts are from the 2023 crime-type tables (pp. 20 and 21); the 2024 extracts are the 2024 column of the 2024 three-year tables (pp. 18 and 19). Definition: the same crime type in both editions.",
      reviewerNote:
        "The label difference is treated as vocabulary. No substantive change to the category's scope is inferred from it.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-12",
      block: "changed",
      title: "Credit card and check fraud complaints fall while reported losses rise",
      summary:
        "The 2023 report lists 13,718 complaints and $173,627,614 in losses.\nThe 2024 report lists 12,876 credit card and check fraud complaints and $199,889,841 in losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Credit Card/Check Fraud 13,718", 20, "2023 complaint table"),
        tableEvidence(
          "current",
          "Credit Card/Check Fraud 12,876",
          18,
          "2024 column, three-year complaint table",
        ),
        tableEvidence("previous", "Credit Card/Check Fraud $173,627,614", 21, "2023 loss table"),
        tableEvidence(
          "current",
          "Credit Card/Check Fraud $199,889,841",
          19,
          "2024 column, three-year loss table",
        ),
      ],
      terms: [],
      question:
        "How should a category with fewer complaints and a larger loss total be shown without turning the two figures into a per-victim measure?",
      placeholder: false,
      classification: "substantive",
      topic: "Credit card and check fraud",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 crime-type tables record 13,718 credit card and check fraud complaints and $173,627,614 in losses.",
      currentAssessment:
        "The 2024 crime-type tables record 12,876 credit card and check fraud complaints and $199,889,841 in losses.",
      change:
        "The complaint count falls and the reported loss total rises.",
      significance:
        "The two measures move in opposite directions, so quoting one without the other would leave out part of the year's change.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024. Sources: the 2023 extracts are from the 2023 crime-type tables (pp. 20 and 21); the 2024 extracts are the 2024 column of the 2024 three-year tables (pp. 18 and 19). Definition: the crime type as assigned by IC3 analysts.",
      reviewerNote:
        "The 2024 extracts on this card show only the 2024 column of the three-year tables.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-13",
      block: "changed",
      title: "Ransomware complaints rise while reported losses fall",
      summary:
        "The 2023 report lists 2,825 complaints and $59,641,384 in losses.\nThe 2024 report lists 3,156 ransomware complaints and $12,473,156 in adjusted losses.",
      category: "numbers",
      quotes: [
        evidence(
          "previous",
          "After a brief downturn in 2022, ransomware incidents were again on the rise with over 2,825 complaints. This represents an increase of 18% from 2022. Reported losses rose 74%, from $34.3 million to $59.6 million.",
          3,
        ),
        evidence(
          "current",
          "ransomware was again the most pervasive threat to critical infrastructure, with complaints rising 9% from 2023.",
          3,
        ),
        tableEvidence("previous", "Ransomware 2,825", 20, "2023 complaint table"),
        tableEvidence("current", "Ransomware 3,156", 18, "2024 column, three-year complaint table"),
        tableEvidence("previous", "Ransomware* $59,641,384", 21, "2023 loss table"),
        tableEvidence("current", "Ransomware $12,473,156", 19, "2024 column, three-year loss table"),
      ],
      terms: [],
      question:
        "Which complaints does the 2024 introduction's 9 percent describe, all ransomware complaints or only those from critical-infrastructure organisations, and how does it relate to the 11.7 percent* that the three-year table's totals give? * Our calculation from the printed figures; the report does not state it.",
      placeholder: false,
      classification: "substantive",
      topic: "Ransomware",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 introduction states that ransomware incidents were on the rise with over 2,825 complaints and that reported losses rose 74 percent, from $34.3 million to $59.6 million. The 2023 crime-type tables record 2,825 complaints and $59,641,384 in losses.",
      currentAssessment:
        "The 2024 crime-type tables record 3,156 complaints and $12,473,156 in losses, and the 2024 introduction states that ransomware was again the most pervasive threat to critical infrastructure, with complaints rising 9 percent from 2023.",
      change:
        "The 2024 introduction states complaints rising 9 percent from 2023 in a sentence about critical infrastructure, without saying which complaints it counts. The complaint count in the tables rises from 2,825 to 3,156 and the reported loss total falls from $59,641,384 to $12,473,156. The 2024 three-year table's totals work out to an 11.7 percent* rise in complaints, so the two percentages are not shown to measure the same thing. * Our calculation from the printed figures; the report does not state it.",
      significance:
        "Ransomware is the category the 2024 introduction singles out for critical infrastructure, and the loss measure in both editions is flagged by the reports as incomplete.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024. Sources: the 2023 extracts are from the 2023 crime-type tables (pp. 20 and 21); the 2024 extracts are the 2024 column of the 2024 three-year tables (pp. 18 and 19). Definition: both editions footnote that ransomware adjusted losses exclude lost business, time, wages, files and equipment and third-party remediation, and that entities which report no loss create an artificially low rate. The 3,156 count is also shown on p. 9 of the 2024 report.",
      reviewerNote:
        "The 9 percent in the 2024 introduction on p. 3 sits in a sentence about critical infrastructure and does not say which complaints it counts. The 11.7 percent* is our calculation from the table's totals (3,156 against 2,825), not a figure the report states. The page leads with the 2024 introduction's 9 percent, the figure the FBI states in prose, and keeps the 11.7 percent* as a starred calculation note. The question of which complaints the 9 percent covers is left open for a person. The loss footnote in the 2024 report is on p. 10 and in the table itself.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-14",
      block: "changed",
      title: "Complainants aged 60 and older account for more complaints and more reported losses",
      summary:
        "The 2023 report lists 101,068 complaints and $3.4 billion in losses for complainants aged 60 and older.\nThe 2024 report lists 147,127 complaints and $4.8 billion in losses for complainants aged 60 and older.",
      category: "numbers",
      quotes: [
        chartEvidence(
          "previous",
          "60+ 101,068 Complaints, $3.4 Billion losses",
          17,
          "2023 age-group chart description",
        ),
        chartEvidence(
          "current",
          "60+: 147,127 complaints, $4.8 billion in losses.",
          8,
          "2024 age-group chart description",
        ),
        evidence("previous", "the elderly accounted for well over half of losses to tech support scams", 3),
        evidence(
          "current",
          "As a group, those over the age of 60 suffered the most losses and submitted the most complaints.",
          3,
        ),
      ],
      terms: [],
      question:
        "Should the finding use the 60 and older cohort totals on p. 8, or the elder-fraud section's figures on p. 27, which carry the same complaint count and a more precise loss figure?",
      placeholder: false,
      classification: "substantive",
      topic: "Complainants aged 60 and older",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 age-group table lists 101,068 complaints and $3.4 billion in losses for the 60 and older group. The 2023 introduction notes that the elderly accounted for well over half of losses to tech support scams.",
      currentAssessment:
        "The 2024 age-group table lists 147,127 complaints and $4.8 billion in losses for the 60 and older group, and the 2024 introduction states that this group suffered the most losses and submitted the most complaints.",
      change:
        "Both the complaint count and the reported loss total for the 60 and older group rise, and the 2024 report gives the group a dedicated section.",
      significance:
        "The 2024 report's own introduction includes this group among its headline judgements, saying it suffered the most losses and submitted the most complaints, so the movement is part of how the report frames the year.",
      numericNote:
        "Unit: complaints and losses in US dollars from the age-group tables. Denominator: none; cohort totals. Window: 2023 against 2024. Definition: complaints that carry an associated age range. Both editions state that complaints without an age range are excluded from these tables, so the cohort totals do not cover every complaint.",
      reviewerNote:
        "The 2024 elder-fraud section on pp. 26 to 33 repeats the 60 and older headline on p. 27: 147,127 complaints, the same count as the p. 8 age-group table, and $4.885 billion in losses (the p. 8 table prints $4.8 billion), with 46% more complaints and 43% more losses than 2023. The section's other panels, such as complainants who lost more than $100,000 and the average loss, are different measures and are not compared here. The 2023 age-group table is on p. 17 and its footnote is on the same page.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-16",
      block: "changed",
      title:
        "The 2024 report's cyber-threat language reaches beyond ransomware",
      summary:
        "The 2023 report's critical-infrastructure count, 1,193 complaints, is stated for ransomware attacks only.\nThe 2024 report defines cyber threats as ransomware, viruses and malware, data breaches, Denial of Service (DoS) attacks and other attack vectors, and counts 4,878 critical-infrastructure complaints across them.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "The IC3 received 1,193 complaints from organizations belonging to a critical infrastructure sector that were affected by a ransomware attack.",
          13,
        ),
        evidence(
          "current",
          "IC3 received more than 4,800 complaints from organizations belonging to a critical infrastructure sector that were affected by a cyber threat.",
          12,
        ),
        evidence(
          "current",
          "Cyber threats include ransomware, viruses and malware, data breaches, Denial of Service (DoS) attacks, and other attack vectors.",
          12,
        ),
        chartEvidence(
          "current",
          "CYBER THREATS in 2024 263,455 Complaints $1.571 billion in Losses Critical Infrastructure 4,878 Complaints",
          12,
          "2024 cyber-threats chart",
        ),
      ],
      terms: [],
      question:
        "Is the wider 2024 list of cyber threats a change in what IC3 counts, or a change in how the report presents counts it already collected?",
      placeholder: false,
      classification: "structural",
      topic: "Cyber threats aggregate",
      dimensions: ["framing"],
      previousAssessment:
        "The 2023 report states one critical-infrastructure count, for ransomware only: 1,193 complaints from organizations belonging to a critical infrastructure sector that were affected by a ransomware attack.",
      currentAssessment:
        "The 2024 report has a Cyber Threats section. It defines a cyber threat as a malicious act that seeks to damage data, steal data, or disrupt digital life in general, lists ransomware, viruses and malware, data breaches, Denial of Service (DoS) attacks and other attack vectors, and reports 263,455 complaints, $1.571 billion in losses and 4,878 critical-infrastructure complaints.",
      change:
        "The wording behind the critical-infrastructure count widens. In 2023 the count is for ransomware attacks. In 2024 it is for cyber threats, a list in which ransomware is one item. The 2024 report also names data breaches, with ransomware, as the most reported cyber threats among critical-infrastructure organizations. A critical-infrastructure count for any cyber threat other than ransomware was not found by text match in the 2023 report.",
      significance:
        "The 2024 language covers more kinds of cyber crime than the 2023 count did, so the two critical-infrastructure counts, 1,193 and 4,878, describe different scopes. The two are not read against each other on this page.",
      numericNote:
        "Unit: complaints and losses in US dollars. Denominator: none; totals for the defined scope. Window: 2023 against 2024, but the scopes differ. Definition: the 2024 cyber-threat scope includes several attack vectors and covers all sectors; the 2023 figure covers ransomware only and only critical-infrastructure organisations.",
      reviewerNote:
        "These two figures are not compared as a year-over-year pair. The 2024 critical-infrastructure count of 4,878 covers cyber threats as a group; the 2023 figure of 1,193 covers ransomware only. The page records the difference in what each count covers and does not conclude that IC3 changed what it counts. Absence check: searched all 34 pages of the 2023 report for Cyber Threats and for a critical-infrastructure aggregate. All 34 pages of the 2023 report returned text (p. 1 is a cover image whose only text is the running footer), so the search covered the whole document. Not found by text match: a Cyber Threats aggregate. The phrase cyber threat appears only in generic sentences on p. 3, and the only critical-infrastructure complaint count found is the ransomware figure on p. 13. Critical infrastructure also appears on p. 10 (a recovery example) and p. 14 (the ransomware variant list), with no count for other cyber threats.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-18",
      block: "changed",
      title: "The ransomware variant ranking covers a different population in each edition",
      summary:
        "The 2023 report ranks the ransomware variants that affected critical-infrastructure members.\nThe 2024 report ranks the variants by IC3 complaints.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "The five top ransomware variants reported to the IC3 that affected a member of a critical infrastructure sector were Lockbit, ALPHV/Blackcat, Akira, Royal, and Black Basta",
          14,
        ),
        chartEvidence(
          "current",
          "Top Five Ransomware Variants by IC3 Complaints 1. Akira 2. LockBit 3. RansomHub 4. FOG 5. PLAY",
          12,
          "2024 ranking chart",
        ),
      ],
      terms: [],
      question:
        "Is the change in the ranking a change in which variants matter most, or only a change in what the ranking counts?",
      placeholder: false,
      classification: "structural",
      topic: "Ransomware variant rankings",
      dimensions: ["framing"],
      previousAssessment:
        "The 2023 report's ranking is titled Top Ransomware Variants Affecting Critical Infrastructure 2023 and covers the five variants reported that affected a critical-infrastructure sector.",
      currentAssessment:
        "The 2024 report's ranking is titled Top Five Ransomware Variants by IC3 Complaints and covers Akira, LockBit, RansomHub, FOG and PLAY.",
      change:
        "The label and the population behind the ranking change. The two rankings are not on the same footing.",
      significance:
        "Three of the variants in the 2024 ranking (RansomHub, FOG and PLAY) do not appear in the 2023 list, which reads as a shift in threat until the different scope is taken into account.",
      numericNote:
        "Unit: variant names in a top-five ranking. Denominator: none; the ranking covers a named population. Window: 2023 against 2024. Definition: the 2023 ranking is limited to critical-infrastructure sectors and the 2024 ranking counts IC3 complaints, so the two populations differ.",
      reviewerNote:
        "The underlying chart populations should be checked before this is described as a change in which variants lead. The 2024 accessibility description on p. 12 gives the same five variants. Absence check: searched all 34 pages of the 2023 report for RansomHub and FOG and found neither on any page, and found PLAY only as part of 'Play-to-Earn Games' in a public service announcement title on p. 34. The 2023 variant list on p. 14 does not name RansomHub, FOG or PLAY. Not found by text match.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "changed-19",
      block: "changed",
      title: "Both editions warn that crime types and losses can change as cases are worked",
      summary:
        "The 2023 appendix states that crime types and losses can be variable and can evolve.\nThe 2024 appendix carries the same warning in a different wording.",
      category: "structure",
      quotes: [
        evidence(
          "previous",
          "Crime Types and losses can be variable and can evolve based upon investigative or analytical proceedings. Statistics are an assessment taken at a point in time, which can change.",
          33,
        ),
        evidence(
          "current",
          "Descriptive data for complaints, such as crime type or loss, is variable and can evolve based upon investigative or analytical proceedings. Statistics are an assessment taken at a point in time, which may change.",
          44,
        ),
        evidence(
          "previous",
          "Some complainants may have filed more than once, creating a possible duplicate complaint.",
          33,
        ),
        evidence(
          "current",
          "Some complainants may have filed more than once, creating a possible duplicate complaint.",
          44,
        ),
      ],
      terms: [],
      question:
        "How should the page carry IC3's own caveats next to every number it shows?",
      placeholder: false,
      classification: "structural",
      topic: "Data and methodology caveats",
      dimensions: ["confidence"],
      previousAssessment:
        "The 2023 appendix states that complaints are reviewed by IC3 analysts, who apply a crime type and adjust the total loss, and that crime types and losses can be variable and can evolve based on investigations and analysis. It also warns about duplicate complaints and about complaint counts not equalling the number of people filing.",
      currentAssessment:
        "The 2024 appendix carries the same cautions in the same place in the document, with the wording changed and the appendix renumbered.",
      change:
        "The caveats are continuous across the two editions. What changes is the wording and the appendix lettering: the 2023 edition's Appendix A is Definitions, while the 2024 edition's Appendix A is About IC3 and Definitions becomes Appendix B.",
      significance:
        "The caveats decide how much weight each number on the page can carry, so they need to travel with the figures.",
      numericNote:
        "No figure is compared here. The quotes are the caveat sentences themselves; the 2023 caveat is on p. 33 and the 2024 caveat on p. 44.",
      reviewerNote:
        "The appendix renumbering is structural and is recorded here rather than as a separate finding. Both appendices carry the duplicate-complaint and complaint-count caveats.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "added-1",
      block: "added",
      title: "The 2024 report adds a Cyber-Enabled Fraud section with a fraud-wide total that was not found by text match in the 2023 report",
      summary:
        "The 2024 report adds a Cyber-Enabled Fraud section (p. 11) with a total covering 333,981 complaints and $13.7 billion in losses.\nThe 2023 report names the costliest crime types one by one.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "The past year, investment fraud was once again the costliest type of crime tracked by IC3.",
          3,
        ),
        evidence(
          "current",
          "Cyber-enabled fraud includes complaints where criminals use the Internet or other technology to commit fraudulent activities, often involving the theft of money, data, or identity, or the creation of counterfeit goods or services.",
          11,
        ),
        evidence(
          "current",
          "Chart describes totals for crime types generally considered to be cyber-enabled fraud: 333,981 complaints; $13.7 billion in losses; 38% of 2024 complaints received; 83% of 2024 losses.",
          11,
        ),
        tableEvidence(
          "previous",
          "2023 CRIME TYPES By Complaint Count",
          20,
          "Heading of the 2023 table, which lists each crime type on its own row",
        ),
      ],
      terms: [],
      question:
        "Which crime types are inside the cyber-enabled fraud basket, and can the same basket be built from the 2023 edition for a like-for-like comparison?",
      placeholder: false,
      classification: "structural",
      topic: "Cyber-enabled fraud aggregate",
      dimensions: ["framing"],
      previousAssessment:
        "The 2023 report presents the year by naming the costliest crime types one at a time, starting with investment fraud. No fraud-wide total was found in it by text match.",
      currentAssessment:
        "The 2024 report has a Cyber-Enabled Fraud section on p. 11 with a total of 333,981 complaints and $13.7 billion in losses, described as 83 percent of reported losses.",
      change:
        "The 2024 edition adds a section that groups a set of crime types under a single fraud label and publishes an aggregate for it. The 2023 edition publishes the component crime types separately.",
      significance:
        "A reader of the 2024 report gets a fraud-wide total in one place. A fraud-wide total of this kind was not found by text match in the 2023 report.",
      numericNote:
        "Unit: complaints and losses in US dollars from the accessibility description of the 2024 chart. Denominator: 38% of 2024 complaints received and 83% of 2024 losses, as stated by the report. Window: 2024 only. Definition: the crime types the report says are generally considered to be cyber-enabled fraud. An equivalent aggregate was not found by text match in the 2023 edition (all 34 pages searched; see the reviewer note), so no year-over-year figure is computed here.",
      reviewerNote:
        "What is new is the Cyber-Enabled Fraud section and its aggregate in the 2024 report, not the fraud it counts. Absence check: searched all 34 pages of the 2023 report for cyber-enabled, a fraud-wide total and similar phrases. All 34 pages of the 2023 report returned text (p. 1 is a cover image whose only text is the running footer), so the search covered the whole document. Not found by text match: an aggregate of this kind. Terms searched: cyber-enabled, cyber-enabled fraud and fraud-wide, also with spaces removed. The two hits for cyber-enabled are on p. 4 (the IC3 mission sentence, 'suspected cyber- enabled criminal activity') and p. 15 (a sentence about law-enforcement operations in India, 'cyber-enabled financial crimes'). Neither is an aggregate. The 2024 report's own list of included crime types is on p. 11. Confirm the basket before any year-over-year comparison is published.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "added-2",
      block: "added",
      title: "Elder fraud and cryptocurrency fraud get standalone sections in the 2024 report",
      summary:
        "The 2024 report folds in standalone 2024 IC3 Elder Fraud (pp. 26–33) and 2024 IC3 Cryptocurrency Fraud (pp. 34–40) sections, which account for most of the report's growth from 34 to 47 pages.\nThe 2023 report carries figures for both topics in other places: an age-group chart (p. 17), the investment section (p. 12) and the cryptocurrency descriptor rows (pp. 20–21).",
      category: "structure",
      quotes: [
        chartEvidence(
          "previous",
          "Chart shows number of Complaints and Losses by Age Group.",
          17,
          "Accessibility description of the 2023 complainants-by-age-group chart",
        ),
        chartEvidence(
          "current",
          "Accessibility Description: Chart describes counts and losses for those reporting as 60+ from 2018 to 2024.",
          27,
          "2024 elder-fraud section, complaints filed by individuals 60+",
        ),
        chartEvidence(
          "current",
          "Accessibility description: Chart outlines cryptocurrency complaints in 2024: 149,686 complaints; $9.3 billion in losses; 66% increase in loss; largest age group to report is 60+.",
          35,
          "2024 cryptocurrency-fraud section",
        ),
      ],
      terms: [],
      question:
        "Which figures in the 2024 elder-fraud and cryptocurrency-fraud sections have a counterpart in the 2023 report, and which are new measures?",
      placeholder: false,
      classification: "structural",
      topic: "Dedicated report sections",
      dimensions: ["framing"],
      previousAssessment:
        "The 2023 contents on p. 2 lists no elder-fraud or cryptocurrency-fraud section. The 2023 report gives complainants by age group on p. 17, including the row for complainants aged 60 and older, and describes investment fraud with a reference to cryptocurrency on p. 12. An elder-fraud or cryptocurrency-fraud section was not found by text match in the 2023 report.",
      currentAssessment:
        "The 2024 contents on p. 2 lists 2024 IC3 ELDER FRAUD (pp. 26–33) and 2024 IC3 CRYPTOCURRENCY FRAUD (pp. 34–40), each with its own subsections. The section divider pages carry the headings '2024 IC3 ELDER FRAUD' (p. 26) and '2024 IC3 CRYPTOCURRENCY FRAUD' (p. 34).",
      change:
        "The 2024 report gives elder fraud and cryptocurrency fraud their own multi-page sections, 15 pages together. This is a change in how the report is organised; the two topics are present in the 2023 report in other sections.",
      significance:
        "Most of the growth from 34 pages in 2023 to 47 pages in 2024 comes from these two sections, so a reader comparing the reports page by page meets material that the 2023 edition spread across other sections.",
      numericNote:
        "No figure is compared here. Page counts: the 2023 report has 34 pages and the 2024 report 47; the 2024 elder-fraud section runs pp. 26–33 (8 pages) and the cryptocurrency-fraud section pp. 34–40 (7 pages). The headline figures for complainants aged 60 and older and for cryptocurrency investment fraud are compared in the findings on complainants aged 60 and older and on cryptocurrency-related investment fraud.",
      reviewerNote:
        "What is new is the two standalone 2024 report sections, not elder fraud or cryptocurrency fraud themselves. The 2023 report carries figures for both topics in other sections: the age-group chart on p. 17, the investment section on p. 12 and the cryptocurrency descriptor rows on pp. 20 and 21. Absence check: searched all 34 pages of the 2023 report for elder fraud, cryptocurrency fraud, elder, older adults and cryptocurrency, and read the 2023 contents on p. 2. All 34 pages returned text (p. 1 is a cover image whose only text is the running footer). Not found by text match: the phrase elder fraud or the phrase cryptocurrency fraud on any page, or either heading in the contents. Elder occurs once, on p. 3; older adults on pp. 15 and 34; cryptocurrency on pp. 11, 12, 20, 21 and 34. The same report also adds Crime Types by Age Groups tables (pp. 24–25, counts and losses) and Appendix E: Educational Materials Published (p. 47), recorded in the coverage audit.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "added-3",
      block: "added",
      title: "The 2024 report adds a Positive Impact section on operations, enforcement and takedowns",
      summary:
        "The 2024 report adds a Positive Impact section (pp. 14–15) covering Operation Level Up, Call Center Fraud enforcement, and ransomware and Financial Fraud Kill Chain success stories.\nA Positive Impact section was not found by text match in the 2023 report, which carries success stories inside other sections.",
      category: "structure",
      quotes: [
        evidence(
          "previous",
          "The IC3 RAT has proven to be a valuable resource for field offices and victims. The following are two examples of the RAT’s successful contributions to investigative and recovery efforts:",
          10,
        ),
        evidence(
          "previous",
          "The initial complaint received from IC3 spearheaded the investigation by identifying the main subjects, Ankur Khemani, and the Sterks, a family based in Iowa.",
          15,
        ),
        evidence("current", "Utilizing IC3 complaint data, Operation Level Up reported:", 14),
        evidence(
          "current",
          "Illegal call centers defraud thousands of victims each year. Two categories of call center fraud reported to the IC3 are Tech/Customer Support and Government Impersonation.",
          14,
        ),
        evidence("current", "IC3 recognized 67 new ransomware variants in 2024.", 15),
      ],
      terms: [],
      question:
        "How do the 2024 Positive Impact examples compare with the success stories the 2023 report places inside its Recovery Asset Team and tech-support sections?",
      placeholder: false,
      classification: "structural",
      topic: "Positive Impact",
      dimensions: ["framing"],
      previousAssessment:
        "The 2023 report carries success stories inside other sections: RAT Successes on p. 10 and Investigative Success Stories on p. 15. A Positive Impact section or heading was not found by text match in the 2023 report.",
      currentAssessment:
        "The 2024 contents on p. 2 lists a standalone POSITIVE IMPACT section on pp. 14 and 15, with Operation Level Up and Call Center Fraud (p. 14) and ransomware and Financial Fraud Kill Chain success stories (p. 15).",
      change:
        "The 2024 report gathers success stories and enforcement results into one section of their own. This is a change in how the report is organised; success stories appear in the 2023 report too.",
      significance:
        "A reader of the 2024 report finds the FBI's results in one place, where the 2023 report spreads them across the sections they relate to.",
      numericNote:
        "No figure is compared here. The quotes are section headings and sentences from the sections; the case examples were not compared item by item.",
      reviewerNote:
        "What is new is the standalone Positive Impact section in the 2024 report, not the operations or results it describes. Absence check: searched all 34 pages of the 2023 report for positive impact, operation level, success stories and rat successes. All 34 pages returned text (p. 1 is a cover image whose only text is the running footer). Not found by text match: positive impact or operation level on any page, or a Positive Impact heading in the 2023 contents on p. 2. Success stories appears on p. 15 ('Investigative Success Stories') and RAT successes in the contents on p. 2 and as a heading on p. 10.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
    {
      id: "dropped-1",
      block: "dropped",
      title:
        "The Cryptocurrency Wallet descriptor listed in the 2023 tables was not found by text match in the 2024 report",
      summary:
        "The 2023 crime-type tables end with a descriptor block listing Cryptocurrency and Cryptocurrency Wallet.\nThe 2024 crime-type tables list a Cryptocurrency descriptor, and a wallet descriptor was not found by text match in the 2024 report.",
      category: "structure",
      quotes: [
        tableEvidence(
          "previous",
          "Descriptors* Cryptocurrency 43,653 Cryptocurrency Wallet 25,815",
          20,
          "2023 complaint table",
        ),
        tableEvidence("current", "Descriptor** Cryptocurrency 149,686", 9, "2024 complaint table"),
        tableEvidence(
          "previous",
          "Descriptors** Cryptocurrency $3,809,090,856 Cryptocurrency Wallet $1,778,399,729",
          21,
          "2023 loss table",
        ),
        tableEvidence("current", "Descriptor** Cryptocurrency $9,322,335,911", 10, "2024 loss table"),
        evidence(
          "previous",
          "These descriptors relate to the medium or tool used to facilitate the crime and are used by the IC3 for tracking purposes only.",
          20,
        ),
        evidence(
          "current",
          "This descriptor relates to the medium or tool used to facilitate the crime and used by IC3 for tracking purposes only.",
          9,
        ),
        chartEvidence(
          "current",
          "149,686 Complaints $9.3 Billion in Losses 66% Increase in Losses",
          35,
          "2024 cryptocurrency chart",
        ),
      ],
      terms: [],
      question:
        "Is the 2024 Cryptocurrency descriptor counted on the same basis as the 2023 one, and does the 2024 report print the wallet descriptor under another name?",
      placeholder: false,
      classification: "structural",
      topic: "Crime-type table descriptors",
      dimensions: ["framing"],
      previousAssessment:
        "The 2023 crime-type tables on pp. 20 and 21 end with a descriptor block listing two descriptors: Cryptocurrency (43,653 complaints; $3,809,090,856 in losses) and Cryptocurrency Wallet (25,815 complaints; $1,778,399,729 in losses). A footnote says descriptors relate to the medium or tool used to facilitate the crime and are available only after another crime type has been selected.",
      currentAssessment:
        "The 2024 crime-type tables on pp. 9 and 10 list one descriptor, Cryptocurrency (149,686 complaints; $9,322,335,911 in losses), with a footnote to the same effect. The three-year tables on pp. 18 and 19 of the 2024 report carry no descriptor rows, and neither do the three-year tables on pp. 22 and 23 of the 2023 report.",
      change:
        "Both editions describe descriptors in the same terms and print them under the crime-type tables. The 2023 tables list two descriptors, Cryptocurrency and Cryptocurrency Wallet. The 2024 tables list one, Cryptocurrency, and a wallet descriptor was not found by text match anywhere in the 2024 report. The report does not say whether the 2024 Cryptocurrency descriptor includes what the 2023 Wallet descriptor counted.",
      significance:
        "A reader who used the 2023 tables to find wallet figures will not find them in the 2024 tables.",
      numericNote:
        "Unit: complaints and losses in US dollars from the descriptor rows. Denominator: none; descriptor totals, which sit on top of the crime types rather than replacing them. Window: 2023 against 2024. Definition: IC3's footnotes (2023 p. 20, 2024 p. 9) say a descriptor relates to the medium or tool used to facilitate the crime and is available only after a crime type has been selected. The 2024 cryptocurrency chart prints '66% Increase in Losses' on p. 35 and does not name a baseline; the page leads with that figure, which the FBI states. Printed Cryptocurrency loss totals: $3,809,090,856 (2023 p. 21) and $9,322,335,911 (2024 p. 10). Their ratio is 2.447*, a rise of 144.7 percent*, kept here as a starred calculation note. * Our calculation from the printed figures; the report does not state it.",
      reviewerNote:
        "What was removed is the Cryptocurrency Wallet descriptor row from the crime-type tables, not wallet-related crime. The Cryptocurrency descriptor is kept in both editions. Absence check: searched all 47 pages of the 2024 report for Cryptocurrency Wallet and for wallet on its own. Every page returned text (p. 1 is a cover image whose only text is the running footer), so the search covered the whole document. Not found by text match: wallet on any page. The three-year tables were searched separately for descriptor, cryptocurrency and wallet: none on 2024 pp. 18 and 19 and none on 2023 pp. 22 and 23. The word descriptor occurs on pp. 9, 10, 28, 29, 37 and 38, each time for the Cryptocurrency descriptor. Listed under Dropped as a structural change to the tables; the wallet figures are not found by text match in the 2024 report, so the missing row is not by itself evidence that wallet-related crime fell.",
      findingStatus: "draft",
      quoteLayout: "rows",
    },
  ],
  stated: [
    {
      id: "impacts-1",
      kind: "risk",
      title: "Ransomware and data breaches are the most reported cyber threats to critical infrastructure",
      quote: evidence(
        "current",
        "The most reported cyber threats among critical infrastructure organizations were ransomware and data breaches.",
        12,
      ),
      reading: null,
      placeholder: false,
    },
  ],
  coverage: [
    { topic: "Overall complaints and reported losses", previousPages: [3, 7, 16], currentPages: [3, 4, 7], result: "changed", itemId: "changed-1", reviewed: false, note: "Quote and page match both PDFs by a machine text check; not yet checked by a person. The p. 4 graphic label '33% Increase in Losses from 2023' is image text and was checked by eye. A person should check the framing of the loss increase before the page is marked reviewed." },
    { topic: "Investment fraud", previousPages: [3, 12, 20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-2", reviewed: false, note: "Table values match both PDFs by a machine text check; not yet checked by a person. Category definitions still open." },
    { topic: "Cryptocurrency investment fraud", previousPages: [12], currentPages: [35, 36, 37, 38], result: "changed", itemId: "changed-3", reviewed: false, note: "Inclusion rules across the two editions are not shown to be identical. The 2024 report's 47 percent matches the arithmetic on the two published loss totals: $3.96 billion to $5.8 billion is 46.5 percent*. * Our calculation from the printed figures; the report does not state it." },
    { topic: "Extortion", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-4", reviewed: false, note: "Table values match both PDFs by a machine text check; not yet checked by a person." },
    { topic: "Personal data breach", previousPages: [20, 21], currentPages: [9, 10, 12, 18, 19], result: "changed", itemId: "changed-5", reviewed: false, note: "Kept separate from the Data Breach category. Table values match both PDFs by a machine text check; not yet checked by a person." },
    { topic: "Phishing and spoofing", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-6", reviewed: false, note: "Table values match both PDFs by a machine text check; not yet checked by a person." },
    { topic: "Employment fraud", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-7", reviewed: false, note: "Table values match both PDFs by a machine text check; not yet checked by a person." },
    { topic: "Tech support fraud", previousPages: [3, 15, 20, 21], currentPages: [9, 10, 11, 18, 19], result: "changed", itemId: "changed-8", reviewed: false, note: "Table values match both PDFs by a machine text check; not yet checked by a person." },
    { topic: "Non-payment and non-delivery", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-9", reviewed: false, note: "Label capitalisation treated as vocabulary only." },
    { topic: "Business email compromise", previousPages: [3, 11, 20, 21], currentPages: [9, 10, 15, 18, 19], result: "changed", itemId: "changed-10", reviewed: false, note: "Table values used for the comparison; the 2023 narrative rounds the same figure. A person should decide whether a near-flat complaint count is worth a finding of its own." },
    { topic: "Confidence and romance fraud", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-11", reviewed: false, note: "Label change treated as vocabulary only." },
    { topic: "Credit card and check fraud", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-12", reviewed: false, note: "Table values match both PDFs by a machine text check; not yet checked by a person." },
    { topic: "Ransomware", previousPages: [3, 13, 14, 20, 21], currentPages: [3, 9, 10, 12, 15, 18, 19], result: "changed", itemId: "changed-13", reviewed: false, note: "The 2024 introduction's 9 percent on p. 3 sits in a sentence about critical infrastructure and does not say which complaints it counts; the table's 3,156 and 2,825 give 11.7 percent*. The page leads with the 2024 introduction's 9 percent and keeps 11.7 percent* as a starred calculation note (Mike, Dec 19, 2026). A person should decide which complaints the 9 percent covers. * Our calculation from the printed figures; the report does not state it." },
    { topic: "Complainants aged 60 and older", previousPages: [3, 17], currentPages: [3, 8, 26, 27, 28, 29, 30, 31, 32, 33], result: "changed", itemId: "changed-14", reviewed: false, note: "Both editions exclude complaints without an associated age range. The 2024 elder-fraud section repeats the 147,127 complaint count from the age-group table and prints $4.885 billion in losses (p. 27) where the table prints $4.8 billion; its other panels are different measures and are not compared." },
    { topic: "Cyber-enabled fraud aggregate", previousPages: [], currentPages: [11], result: "added", itemId: "added-1", reviewed: false, note: "Added (structural): the 2024 report has a Cyber-Enabled Fraud section (p. 11) with its own aggregate. An equivalent aggregate was not found by text match in the 2023 report; all 34 pages returned text. The category basket needs to be confirmed before any year-over-year comparison. The two hits for cyber-enabled in the 2023 report are on pp. 4 and 15; neither is an aggregate." },
    { topic: "Cyber threats aggregate", previousPages: [13, 14], currentPages: [12, 15], result: "structural", itemId: "changed-16", reviewed: false, note: "The 2024 report's cyber-threat language covers ransomware, viruses and malware, data breaches, Denial of Service attacks and other attack vectors. The 2023 critical-infrastructure count is for ransomware only. The two counts are not the same scope and are not compared." },
    { topic: "Dedicated report sections", previousPages: [12, 17], currentPages: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40], result: "added", itemId: "added-2", reviewed: false, note: "The 2024 report gives elder fraud (pp. 26 to 33) and cryptocurrency fraud (pp. 34 to 40) their own sections. Absence check: searched all 34 pages of the 2023 report. Not found by text match: the phrase elder fraud on any page, the phrase cryptocurrency fraud on any page, or either heading in the 2023 contents on p. 2. Elder occurs once, on p. 3; older adults on pp. 15 and 34; cryptocurrency on pp. 11, 12, 20, 21 and 34. The 2023 report carries figures for both topics in other sections (age-group table p. 17, investment section p. 12, descriptor tables pp. 20 and 21), so this is recorded as a change in how the report is organised with no new measure. Recorded under added-2, an Added finding tagged structural: what is new is the two standalone 2024 report sections, not elder fraud or cryptocurrency fraud themselves. A person should confirm." },
    { topic: "Ransomware variant rankings", previousPages: [14], currentPages: [12], result: "structural", itemId: "changed-18", reviewed: false, note: "The stated populations differ. The underlying chart populations should be checked before this is read as a change in which variants lead." },
    { topic: "Data and methodology caveats", previousPages: [30, 31, 32, 33], currentPages: [41, 42, 43, 44], result: "structural", itemId: "changed-19", reviewed: false, note: "The caveats are continuous; the appendix lettering changes between the editions." },
    { topic: "Crime-type table descriptors", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "structural", itemId: "dropped-1", reviewed: false, note: "Both editions print descriptors under the crime-type tables. 2023 pp. 20 and 21 list Cryptocurrency and Cryptocurrency Wallet; 2024 pp. 9 and 10 list Cryptocurrency only. Neither edition's three-year tables carry descriptor rows. A wallet descriptor was not found by text match in the 2024 report. The wallet descriptor is listed under Dropped as dropped-1, a structural change to the tables; a person should confirm before it is read as a removal." },
    { topic: "Identity theft", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "Both editions' tables give different complaint and loss figures: 19,778 to 21,403 complaints and $126,203,809 to $174,354,745 in losses. Not written up as a finding." },
    { topic: "Government impersonation", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "14,190 to 17,367 complaints and $394,050,518 to $405,624,084 in losses. Not written up as a finding." },
    { topic: "Harassment and stalking", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "9,587 to 11,672 complaints and $9,677,332 to $10,611,223 in losses. Not written up as a finding." },
    { topic: "Real estate fraud", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "9,521 to 9,359 complaints and $145,243,348 to $173,586,820 in losses. Not written up as a finding." },
    { topic: "Other crime types", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "8,808 to 12,318 complaints and $240,053,059 to $280,278,325 in losses. Not written up as a finding." },
    { topic: "Advanced fee fraud", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "8,045 to 7,097 complaints and $134,516,577 to $102,074,512 in losses. Not written up as a finding." },
    { topic: "Lottery, sweepstakes and inheritance", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "4,168 to 3,690 complaints and $94,502,836 to $102,212,250 in losses. Not written up as a finding." },
    { topic: "Overpayment", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "4,144 to 2,705 complaints and $27,955,195 to $21,452,521 in losses. The 2,705 figure belongs to this category and not to ransomware." },
    { topic: "Data breach", previousPages: [20, 21], currentPages: [9, 10, 12, 18, 19], result: "changed", reviewed: false, note: "3,727 to 3,204 complaints and $534,397,222 to $364,855,818 in losses. Published as a separate category from personal data breach and not written up as a finding." },
    { topic: "Crimes against children", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "2,361 to 4,472 complaints and $2,031,485 to $519,424 in losses. Not written up as a finding." },
    { topic: "Threats of violence", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "1,697 to 1,360 complaints and $13,531,178 to $1,842,186 in losses. Not written up as a finding." },
    { topic: "Intellectual property, copyright and counterfeit", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "1,498 to 1,583 complaints and $7,555,329 to $8,715,512 in losses. Not written up as a finding." },
    { topic: "SIM swap", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "1,075 to 982 complaints and $48,798,103 to $25,983,946 in losses. Not written up as a finding." },
    { topic: "Malware", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "659 to 441 complaints and $1,213,317 to $1,365,945 in losses. Not written up as a finding." },
    { topic: "Botnet", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", reviewed: false, note: "540 to 587 complaints and $22,422,708 to $8,860,202 in losses. Not written up as a finding." },
    { topic: "Cryptocurrency descriptor", previousPages: [20, 21], currentPages: [9, 10, 35], result: "changed", reviewed: false, note: "Printed figures, quoted in dropped-1: 2023 p. 20 'Descriptors* Cryptocurrency 43,653' and p. 21 'Descriptors** Cryptocurrency $3,809,090,856'; 2024 p. 9 'Descriptor** Cryptocurrency 149,686', p. 10 'Descriptor** Cryptocurrency $9,322,335,911' and p. 35 '66% Increase in Losses', with no baseline named for the 66 percent. The page leads with the 66 percent the report states (Mike, Dec 19, 2026). The ratio of the two printed loss totals is 2.447*, a rise of 144.7 percent*, kept as a starred calculation note. * Our calculation from the printed figures; the report does not state it. The basis of the 66 percent is open." },
    { topic: "Cryptocurrency wallet descriptor", previousPages: [20, 21], currentPages: [], result: "dropped", itemId: "dropped-1", reviewed: false, note: "Dropped (structural): present in the 2023 tables on pp. 20 and 21. All 47 pages of the 2024 report were searched and the phrase does not appear, so it is not found by text match. What was removed is the descriptor row, not wallet-related crime. A person should confirm before it is read as a removal." },
    { topic: "Positive Impact", previousPages: [10, 15], currentPages: [14, 15], result: "added", itemId: "added-3", reviewed: false, note: "The 2024 contents on p. 2 lists a standalone POSITIVE IMPACT section on pp. 14 and 15, covering Operation Level Up (p. 14), Call Center Fraud enforcement (p. 14) and ransomware and Financial Fraud Kill Chain success stories (p. 15). Absence check: searched all 34 pages of the 2023 report for positive impact. Not found by text match: a Positive Impact section or heading. The 2023 report carries success stories inside other sections, RAT Successes on p. 10 and Investigative Success Stories on p. 15, so this is recorded as a change in how the report is organised. The case examples were not compared item by item. Recorded under added-3, an Added finding tagged structural: what is new is the standalone Positive Impact section in the 2024 report, not the operations or results it describes. A person should confirm." },
    { topic: "Crime types by age groups", previousPages: [3, 17], currentPages: [24, 25], result: "added", itemId: "added-2", reviewed: false, note: "Added (structural): the 2024 contents on p. 2 lists CRIME TYPES BY AGE GROUPS on p. 24, with a counts table on p. 24 and a losses table on p. 25, each by age group from Under 20 to 50-59 and footnoted that 60+ crime type information is in the 2024 IC3 Elder Fraud Report. Absence check: searched all 34 pages of the 2023 report for crime types by age, by age group and age groups. All 34 pages returned text. Not found by text match: a crime-type-by-age-group table. The 2023 report gives complainants by age group on p. 17 and investment complaints by age range on p. 12, and its introduction on p. 3 says different age groups tended to be impacted by different crimes, with no table by crime type. What is new is the 2024 table layout, not the age pattern itself. Recorded under added-2. A person should confirm." },
    { topic: "Appendix E: Educational materials published", previousPages: [34], currentPages: [47], result: "added", itemId: "added-2", reviewed: false, note: "Added (structural): the 2024 contents on p. 2 lists APPENDIX E: EDUCATIONAL MATERIALS PUBLISHED on p. 47, which lists items such as 'Check – Call – Wait' and 'IC3 Fraud Flyer'. Absence check: searched all 34 pages of the 2023 report for educational. All 34 pages returned text. Not found by text match: educational on any page. The 2023 report lists public service announcements in Appendix C on p. 34. What is new is the 2024 appendix, not the educational material itself. Recorded under added-2. A person should confirm." },
    { topic: "IC3's role in combatting cyber crime", previousPages: [5], currentPages: [5], result: "unchanged", reviewed: false, note: "Both contents pages list the section (2023 p. 2, 2024 p. 2), and both editions print it on p. 5 as an image; the only text on each page is the accessibility description of the image, and the two descriptions match by a machine text check apart from one word (the 2023 description says \"the FBI's LEEP website\" and the 2024 description says \"FBI's LEEP website\"). Boilerplate section added for contents accounting. Not yet checked by a person." },
    { topic: "IC3 core functions", previousPages: [6], currentPages: [6], result: "unchanged", reviewed: false, note: "Both contents pages list the section (2023 p. 2, 2024 p. 2), and both editions print it on p. 6 as an image; the accessibility descriptions name the same core functions, Collection, Analysis, Public Awareness and Referrals, by a machine text check. Boilerplate section added for contents accounting. Not yet checked by a person." },
    { topic: "Recovery Asset Team", previousPages: [3, 9, 10], currentPages: [13, 15, 17], result: "changed", reviewed: false, note: "Both editions report Financial Fraud Kill Chain outcomes on different measures: the 2023 edition gives 3,008 incidents, $758.05 million in potential losses, a $538.39 million monetary hold and a 71 percent success rate; the 2024 report gives 3,020 complaints, $848.4 million attempted theft, $469.1 million frozen domestically and $92.5 million internationally, and a 66 percent success rate. The two sets are not the same measure, so no comparison is published." },
    { topic: "State and international complaint geography", previousPages: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29], currentPages: [16, 17, 18, 19, 20, 21, 22, 23, 32, 33, 39, 40], result: "changed", reviewed: false, note: "Both editions publish international complaint country tables and state complaint tables. The 2024 report also gives state loss tables. Rankings and denominators were not compared entry by entry in this pass." },
    { topic: "Definitions", previousPages: [30, 31, 32], currentPages: [42, 43], result: "changed", reviewed: false, note: "Both editions publish a definitions appendix. The wording was not compared term by term in this pass." },
    { topic: "Public service announcements and educational material", previousPages: [34], currentPages: [45, 46, 47], result: "changed", reviewed: false, note: "The 2023 edition lists published announcements in Appendix C on p. 34. The 2024 report lists them in Appendix D on pp. 45 and 46 and adds Appendix E: Educational Materials Published on p. 47. Individual entries were not compared. The new appendix is noted under added-2." },
  ],
  reviewStatus: "draft",
};

// The FBI IC3 Internet Crime Report 2024 to 2025 comparison, rebuilt with the comparative
// analysis protocol in AGENTS.md (roadmap M2-2). Every quote below is checked against the
// text layer of the official PDFs (2024: 47 pages; 2025: 66 pages) via scripts/verify-quotes/verify_ic3_quotes.py.
// Review output: docs/reviews/fbi-ic3-2025-review.md. Page stays draft pending Mike's review.
const ic3DraftPage: ChangePage = {
  editionId: "fbi-ic3-2025",
  themes: ["fraud-and-scams", "ransomware", "artificial-intelligence", "critical-infrastructure"],
  summary:
    "The 2025 report records higher overall complaints and losses, larger cryptocurrency and 60 and older cohorts, and a new standalone AI section classified as a structural reporting change.",
  topChanges: [
    {
      kind: "changed",
      title: "Reported complaints and losses both rise in 2025",
      text: "IC3 reports 859,532 complaints and $16.6 billion in losses in 2024.\nIn 2025, IC3 reports 1,008,597 complaints and $20.877 billion in losses.",
      anchor: "changed-1",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Cryptocurrency investment fraud rises in complaints and losses",
      text: "The 2024 report lists 41,557 cryptocurrency investment complaints and $5.8 billion in losses.\nThe 2025 report lists 61,559 complaints and $7.228 billion in losses.",
      anchor: "changed-9",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Complainants aged 60 and older report substantially higher totals",
      text: "The 2024 elder-fraud section reports 147,127 complaints and $4.885 billion in losses.\nThe 2025 elder-fraud section reports 201,266 complaints and $7.748 billion in losses.",
      anchor: "changed-7",
      placeholder: false,
    },
  ],
  changes: [
    {
      id: "changed-1",
      block: "changed",
      title: "Overall complaints and reported losses rise",
      summary:
        "The 2024 report records 859,532 complaints and $16.6 billion in losses.\nThe 2025 report records 1,008,597 complaints and $20.877 billion in losses (a reported 26 percent increase from 2024).",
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
      question:
        "How should the page distinguish report totals from changes in underlying criminal activity, given IC3's data limitations?",
      placeholder: false,
      classification: "substantive",
      topic: "Overall complaints and reported losses",
      dimensions: ["scale"],
      previousAssessment: "The 2024 report records 859,532 complaints and $16.6 billion in reported losses.",
      currentAssessment: "The 2025 report records 1,008,597 complaints and $20.877 billion in reported losses, stating losses rose 26 percent from 2024.",
      change: "Both overall complaints and reported losses rise in the 2025 IC3 totals.",
      significance: "These are the headline scale figures for the whole report, and both move upward together in 2025.",
      numericNote: "Unit: IC3 complaints and nominal USD reported losses; time window: calendar year; self-reported, complaint-based data. Not a census of crime.",
      reviewerNote: "Publication dates: 2024 report released April 23, 2025; 2025 report released April 6, 2026.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-2",
      block: "changed",
      title: "Ransomware complaints and adjusted losses rise",
      summary:
        "The 2024 report lists 3,156 ransomware complaints and $12,473,156 in adjusted losses.\nThe 2025 report lists 3,611 ransomware complaints and $32,320,105 in adjusted losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Ransomware 3,156 2,825 2,385", 18, "2024 column, three-year complaint table"),
        tableEvidence("current", "Ransomware 3,611", 7, "2025 single-year complaint table"),
        tableEvidence("previous", "Ransomware * $12,473,156", 10, "2024 single-year loss table"),
        tableEvidence("current", "Ransomware $32,320,105 $12,473,156 $59,641,384", 26, "2025 column, three-year loss table"),
      ],
      terms: [],
      question: "How do the 2024 and 2025 ransomware counts compare with the reports' notes about adjusted-loss limitations?",
      placeholder: false,
      classification: "substantive",
      topic: "Ransomware",
      dimensions: ["scale"],
      previousAssessment: "The 2024 report lists 3,156 ransomware complaints and $12,473,156 in adjusted losses.",
      currentAssessment: "The 2025 report lists 3,611 ransomware complaints and $32,320,105 in adjusted losses.",
      change: "Reported ransomware complaints and adjusted losses both increase in 2025.",
      significance: "This tracks the ransomware complaints and direct reported losses that IC3 publishes, alongside the reports' caveats about omitted indirect costs.",
      numericNote: "Unit: IC3 complaints and nominal USD adjusted losses; calendar year. Excludes lost business, time, wages, files, equipment, third-party remediation, and direct FBI field-office reporting (2024 p. 10; 2025 p. 62).",
      reviewerNote: "2024 table counts are consistent at 3,156 across 2024 p. 9, 2024 p. 18, and 2025 p. 25 once column alignment is read properly (2,705 is Overpayment). The 2024 p. 3 intro states 'rising 9% from 2023'; the page leads with that figure, which the FBI states in prose. The table ratio 3,156 / 2,825 is +11.7%*, kept as a starred calculation note. * Our calculation from the printed figures; the report does not state it.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-3",
      block: "changed",
      title: "Investment fraud remains the largest loss category and grows",
      summary:
        "2024: 47,919 investment fraud complaints and $6,570,639,864 in reported losses.\n2025: 72,984 investment fraud complaints and $8,648,617,756 in reported losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Investment 47,919", 9, "2024 single-year complaint table"),
        tableEvidence("current", "Investment 72,984", 7, "2025 single-year complaint table"),
        tableEvidence("previous", "Investment $6,570,639,864", 10, "2024 single-year loss table"),
        tableEvidence("current", "Investment $8,648,617,756", 8, "2025 single-year loss table"),
        evidence("current", "Investment-related fraud was once again the largest component of these losses", 3),
      ],
      terms: [],
      question: "Should the page include the complaint count alongside reported losses?",
      placeholder: false,
      classification: "substantive",
      topic: "Investment fraud",
      dimensions: ["scale"],
      previousAssessment: "The 2024 report lists 47,919 complaints and $6,570,639,864 in Investment losses, ranking it first by loss.",
      currentAssessment: "The 2025 report lists 72,984 complaints and $8,648,617,756 in Investment losses and calls it again the largest component of reported losses.",
      change: "Investment fraud complaints and losses both increase substantially in 2025.",
      significance: "Investment fraud is the single largest reported loss category in both editions.",
      numericNote: "Unit: IC3 complaints and nominal USD adjusted losses; single crime-type classification. This category is kept distinct from the cryptocurrency investment subset.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-4",
      block: "changed",
      title: "Business email compromise complaints and losses rise",
      summary:
        "2024: 21,442 business email compromise complaints and $2,770,151,146 in reported losses.\n2025: 24,768 business email compromise complaints and $3,046,598,558 in reported losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Business Email Compromise 21,442", 9, "2024 single-year complaint table"),
        tableEvidence("current", "Business Email Compromise 24,768", 7, "2025 single-year complaint table"),
        tableEvidence("previous", "Business Email Compromise $2,770,151,146", 10, "2024 single-year loss table"),
        tableEvidence("current", "Business Email Compromise $3,046,598,558", 8, "2025 single-year loss table"),
      ],
      terms: [],
      question: "How should the page preserve the caveat that BEC counts may include complaints filed by someone aged 60 and older on behalf of a business?",
      placeholder: false,
      classification: "substantive",
      topic: "Business email compromise",
      dimensions: ["scale"],
      previousAssessment: "The 2024 report lists 21,442 BEC complaints and $2,770,151,146 in reported losses.",
      currentAssessment: "The 2025 report lists 24,768 BEC complaints and $3,046,598,558 in reported losses.",
      change: "Both BEC complaint counts and reported losses increase in 2025.",
      significance: "Business email compromise remains one of the largest reported loss categories affecting businesses and organizations.",
      numericNote: "Unit: IC3 complaints and nominal USD adjusted losses; calendar year; not a per-victim measure. 2025 p. 62 notes counts may include complaints filed by someone aged 60 and older on behalf of a business.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-5",
      block: "changed",
      title: "Tech/customer support fraud rises under an expanded table label",
      summary:
        "The 2024 Tech Support table row lists 36,002 complaints and $1,464,755,976 in losses.\nThe 2025 Tech/Customer Support table row lists 47,794 complaints and $2,134,675,818 in losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Tech Support 36,002", 9, "2024 single-year complaint table"),
        tableEvidence("current", "Tech/Customer Support 47,794", 7, "2025 single-year complaint table"),
        tableEvidence("previous", "Tech Support $1,464,755,976", 10, "2024 single-year loss table"),
        tableEvidence("current", "Tech/Customer Support $2,134,675,818", 8, "2025 single-year loss table"),
      ],
      terms: [],
      question: "Does the expanded table label reflect a revised coding rule, or can the 2025 Tech/Customer Support row be read as a directly comparable series with the 2024 Tech Support row?",
      placeholder: false,
      classification: "substantive",
      topic: "Tech/customer support fraud",
      dimensions: ["scale"],
      previousAssessment: "The 2024 table uses the label 'Tech Support' (36,002 complaints; $1,464,755,976), while 2024 p. 14 prose already refers to 'Tech/Customer Support'.",
      currentAssessment: "The 2025 table expands the label to 'Tech/Customer Support' (47,794 complaints; $2,134,675,818).",
      change: "Reported complaints and losses rise under an expanded table label; definitions in both editions (2024 p. 43; 2025 p. 60) cover subjects posing as technical or customer support/service.",
      significance: "One of the largest reported loss categories in both editions, and the table label changes from Tech Support to Tech/Customer Support in 2025.",
      numericNote: "Unit: IC3 complaints and nominal USD adjusted losses; calendar year.",
      reviewerNote: "2024 p. 14 already writes 'Tech/Customer Support' in the call-center fraud prose.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-6",
      block: "changed",
      title: "Call-center fraud totals rise in 2025",
      summary:
        "The 2024 report records 53,369 complaints and $1.9 billion in losses for call-center fraud.\nThe 2025 report states more than 80,000 complaints and losses exceeding $2.9 billion.",
      category: "numbers",
      quotes: [
        evidence("previous", "53,369 complaints; $1.9 billion in losses", 11),
        evidence(
          "current",
          "Two categories of call center fraud reported to the IC3 are Tech/Customer Support and Government Impersonation. In 2025, the number of complaints totaled more than 80,000, with losses exceeding $2.9 billion.",
          21,
        ),
      ],
      terms: [],
      question: "How should the page present the 2025 rounded 'more than' phrasing without deriving a precise sum from individual categories?",
      placeholder: false,
      classification: "substantive",
      topic: "Call-center fraud",
      dimensions: ["scale"],
      previousAssessment: "The 2024 report cites 53,369 complaints and $1.9 billion in losses across Tech/Customer Support and Government Impersonation.",
      currentAssessment: "The 2025 report cites more than 80,000 complaints and losses exceeding $2.9 billion for the same two categories.",
      change: "Aggregate reported call-center fraud volume and losses rise substantially.",
      significance: "This summarizes the combined scale of two major fraud categories driven by impersonation.",
      numericNote: "2025 figures are rounded and phrased as 'more than' / 'exceeding'; do not replace with derived sums from separate category tables.",
      reviewerNote: "Both editions name the same two categories (2024 p. 14; 2025 p. 21).",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-7",
      block: "changed",
      title: "Complainants aged 60 and older report substantially more complaints and losses",
      summary:
        "The 2024 elder-fraud section reports 147,127 complaints and $4.885 billion in losses.\nThe 2025 elder-fraud section reports 201,266 complaints and $7.748 billion in losses (stated increases of 37 percent and 59 percent).",
      category: "numbers",
      quotes: [
        chartEvidence("previous", "147,127 Complaints", 27, "2024 elder-fraud panel"),
        chartEvidence("current", "201,266 Complaints", 44, "2025 elder-fraud panel"),
        chartEvidence("previous", "$4.885 Billion in Losses", 27, "2024 elder-fraud panel"),
        chartEvidence("current", "$7.748 Billion in Losses", 44, "2025 elder-fraud panel"),
      ],
      terms: [],
      question: "How should the page keep the cohort aged 60 and older distinct from all-complainant totals and note age-reporting exclusions?",
      placeholder: false,
      classification: "substantive",
      topic: "Complainants aged 60 and older",
      dimensions: ["scale"],
      previousAssessment: "The 2024 elder-fraud section reports 147,127 complaints and $4.885 billion in losses for complainants aged 60 and older.",
      currentAssessment: "The 2025 elder-fraud section reports 201,266 complaints and $7.748 billion in losses, stating 37 percent and 59 percent increases.",
      change: "Both complaint counts and losses reported by complainants aged 60 and older increase markedly in 2025.",
      significance: "Complaints and losses reported by people aged 60 and older rise on both measures, so this group accounts for a growing share of the reported totals.",
      numericNote: "Age-range tables exclude complaints without reported age information (2025 p. 62). Keep distinct from the narrower FFKC elder-fraud subset. The 2025 elder-fraud section's tables on pp. 45–48 differ from each other by 1 complaint and $149,200* for Tech/Customer Support, so this finding uses the headline totals.",
      reviewerNote: "The 2025 elder-fraud section's tables on pp. 45–46 and pp. 47–48 differ by 1 complaint and $149,200* between Tech/Customer Support and Threats of Violence. * Our calculation from the printed figures; the report does not state it. The disputed 2025 elder-fraud sub-table cells are not quoted, and the caveat stays on the headline totals, so this finding quotes only the headline panels for complainants aged 60 and older (2024 p. 27; 2025 p. 44).",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-8",
      block: "changed",
      title: "Complaints involving cryptocurrency increase",
      summary:
        "2024: 149,686 complaints and $9,322,335,911 in losses for the broad cryptocurrency descriptor.\n2025: 181,565 complaints and $11.366 billion in losses for the broad cryptocurrency descriptor.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Cryptocurrency 149,686", 9, "2024 descriptor complaint table"),
        chartEvidence("current", "181,565 Complaints", 52, "2025 cryptocurrency descriptor panel"),
        tableEvidence("previous", "Cryptocurrency $9,322,335,911", 10, "2024 descriptor loss table"),
        chartEvidence("current", "$11.366 Billion in Losses", 52, "2025 cryptocurrency descriptor panel"),
      ],
      terms: [],
      question: "How can the page keep the descriptor distinction clear, so readers do not add this total to crime-type totals or confuse it with cryptocurrency investment fraud?",
      placeholder: false,
      classification: "substantive",
      topic: "Cryptocurrency descriptor",
      dimensions: ["scale"],
      previousAssessment: "The 2024 report lists 149,686 complaints and $9,322,335,911 referencing cryptocurrency.",
      currentAssessment: "The 2025 report lists 181,565 complaints and $11.366 billion referencing cryptocurrency (stated +21 percent complaints, +22 percent losses).",
      change: "Both the broad cryptocurrency descriptor count and associated reported losses rise in 2025.",
      significance: "This tracks complaints that reference virtual currency across several crime types.",
      numericNote: "Descriptor, not a mutually exclusive crime type (2025 p. 61). Overlaps the crime-type rows and includes cryptocurrency investment fraud; do not sum together.",
      reviewerNote: "Exact single-year loss table on 2025 p. 8 prints $11,366,669,732.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-9",
      block: "changed",
      title: "Cryptocurrency investment fraud rises sharply in complaints and losses",
      summary:
        "2024: 41,557 cryptocurrency investment complaints and $5.8 billion in losses.\n2025: 61,559 cryptocurrency investment complaints and $7.228 billion in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "41,557 Complaints; $5.8 Billion in Losses", 36),
        evidence("current", "61,559 Complaints; $7.228 billion", 53),
      ],
      terms: [],
      question: "How should this investment subset be kept separate from the broader cryptocurrency descriptor?",
      placeholder: false,
      classification: "substantive",
      topic: "Cryptocurrency investment fraud",
      dimensions: ["scale"],
      previousAssessment: "The 2024 report lists 41,557 cryptocurrency investment complaints and $5.8 billion in losses.",
      currentAssessment: "The 2025 report lists 61,559 cryptocurrency investment complaints and $7.228 billion in losses (stated +48 percent complaints, +25 percent losses).",
      change: "Reported cryptocurrency investment fraud volume and losses both increase substantially.",
      significance: "Cryptocurrency investment fraud is a large part of both overall Investment fraud losses and cryptocurrency-related losses, so it accounts for a large share of both totals.",
      numericNote: "A subset of complaints referencing cryptocurrency and of Investment fraud. Do not add to either total.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-10",
      block: "changed",
      title: "Extortion complaints rise while reported losses fall",
      summary:
        "2024: 86,415 extortion complaints and $143,185,736 in reported losses.\n2025: 89,129 extortion complaints and $122,499,133 in reported losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Extortion 86,415", 9, "2024 single-year complaint table"),
        tableEvidence("current", "Extortion 89,129", 7, "2025 single-year complaint table"),
        tableEvidence("previous", "Extortion $143,185,736", 10, "2024 single-year loss table"),
        tableEvidence("current", "Extortion $122,499,133", 8, "2025 single-year loss table"),
      ],
      terms: [],
      question: "How can the count and loss movements be presented separately without inferring changes in typical loss or underlying incidence?",
      placeholder: false,
      classification: "substantive",
      topic: "Extortion",
      dimensions: ["scale"],
      previousAssessment: "The 2024 report lists 86,415 extortion complaints and $143,185,736 in reported losses.",
      currentAssessment: "The 2025 report lists 89,129 extortion complaints and $122,499,133 in reported losses.",
      change: "Complaint count rises slightly while total reported losses decline.",
      significance: "Extortion is a high-volume crime type whose complaint count and loss total move in opposite directions from one year to the next.",
      numericNote: "Unit: IC3 complaints and nominal USD adjusted losses; calendar year.",
      reviewerNote: "Do not compute or interpret per-victim impact from aggregate totals alone.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-11",
      block: "changed",
      title: "Personal data breach complaints rise while losses decline modestly",
      summary:
        "2024: 64,882 Personal Data Breach complaints and $1,453,296,303 in reported losses.\n2025: 67,456 Personal Data Breach complaints and $1,314,923,988 in reported losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Personal Data Breach 64,882", 9, "2024 single-year complaint table"),
        tableEvidence("current", "Personal Data Breach 67,456", 7, "2025 single-year complaint table"),
        tableEvidence("previous", "Personal Data Breach $1,453,296,303", 10, "2024 single-year loss table"),
        tableEvidence("current", "Personal Data Breach $1,314,923,988", 8, "2025 single-year loss table"),
      ],
      terms: [],
      question: "Are the category definitions comparable, and is 'Personal Data Breach' kept distinct from the separate 'Data Breach' category?",
      placeholder: false,
      classification: "substantive",
      topic: "Personal data breach",
      dimensions: ["scale"],
      previousAssessment: "The 2024 report lists 64,882 Personal Data Breach complaints and $1,453,296,303 in reported losses.",
      currentAssessment: "The 2025 report lists 67,456 Personal Data Breach complaints and $1,314,923,988 in reported losses.",
      change: "Complaint volume increases while reported losses decrease modestly.",
      significance: "Personal Data Breach complaints rise while its reported losses fall, and it stays separate from the smaller Data Breach crime type.",
      numericNote: "Unit: IC3 complaints and nominal USD adjusted losses; calendar year. Separate from the 'Data Breach' crime type ($435,240,992 in 2025).",
      reviewerNote: "Checked against the 2025 report tables on p. 8 and p. 26: Personal Data Breach is $1,314,923,988; Other is $512,146,819.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-12",
      block: "changed",
      title: "Phishing and spoofing losses triple while counts stay nearly flat",
      summary:
        "2024: 193,407 Phishing/Spoofing complaints and $70,013,036 in reported losses.\n2025: 191,561 Phishing/Spoofing complaints and $215,843,126 in reported losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Phishing/Spoofing 193,407", 9, "2024 single-year complaint table"),
        tableEvidence("current", "Phishing/Spoofing 191,561", 7, "2025 single-year complaint table"),
        tableEvidence("previous", "Phishing/Spoofing $70,013,036", 10, "2024 single-year loss table"),
        tableEvidence("current", "Phishing/Spoofing $215,843,126", 8, "2025 single-year loss table"),
      ],
      terms: [],
      question: "How should this count/loss divergence be described without implying a change in phishing prevalence or average victim loss?",
      placeholder: false,
      classification: "substantive",
      topic: "Phishing and spoofing",
      dimensions: ["scale"],
      previousAssessment: "The 2024 report lists 193,407 Phishing/Spoofing complaints and $70,013,036 in reported losses.",
      currentAssessment: "The 2025 report lists 191,561 Phishing/Spoofing complaints and $215,843,126 in reported losses.",
      change: "Complaint count dips slightly while reported losses more than triple.",
      significance: "Phishing and spoofing is the largest reported crime type by complaint count in both editions, and its reported losses move sharply while its count stays nearly flat.",
      numericNote: "Unit: IC3 complaints and nominal USD adjusted losses; calendar year.",
      reviewerNote: "Do not attribute the loss rise to a specific cause without supporting report evidence.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-13",
      block: "changed",
      title: "Non-payment/non-delivery complaints rise while losses fall",
      summary:
        "2024: 49,572 Non-Payment/Non-Delivery complaints and $785,436,888 in reported losses.\n2025: 56,478 Non-Payment/Non-Delivery complaints and $503,373,587 in reported losses.",
      category: "numbers",
      quotes: [
        tableEvidence("previous", "Non-Payment/ Non-Delivery 49,572", 9, "2024 single-year complaint table"),
        tableEvidence("current", "Non-Payment/ Non-Delivery 56,478", 7, "2025 single-year complaint table"),
        tableEvidence("previous", "Non-Payment/Non-Delivery $785,436,888", 10, "2024 single-year loss table"),
        tableEvidence("current", "Non-Payment/ Non-Delivery $503,373,587", 8, "2025 single-year loss table"),
      ],
      terms: [],
      question: "Did the category coding and loss methodology remain comparable, given that complaints rise while reported losses fall?",
      placeholder: false,
      classification: "substantive",
      topic: "Non-payment / non-delivery",
      dimensions: ["scale"],
      previousAssessment: "The 2024 report lists 49,572 complaints and $785,436,888 in reported losses.",
      currentAssessment: "The 2025 report lists 56,478 complaints and $503,373,587 in reported losses.",
      change: "Reported complaints rise while total reported losses fall.",
      significance: "Non-payment and non-delivery is a major retail and transaction fraud category whose complaint count and loss total move in opposite directions.",
      numericNote: "Unit: IC3 complaints and nominal USD adjusted losses; calendar year.",
      reviewerNote: "Exact PDF text wraps after the slash as 'Non-Payment/ Non-Delivery' on 2024 p. 9, 2025 p. 7, and 2025 p. 8.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-14",
      block: "changed",
      title: "Operation Level Up annual notifications and savings differ from cumulative totals",
      summary:
        "The 2024 report cites 4,323 victims notified and $285,639,989 in estimated savings.\nThe 2025 report cites 3,780 victims notified and $225,871,319 in estimated savings, plus cumulative totals since launch exceeding 8,000 victims and $500 million.",
      category: "numbers",
      quotes: [
        evidence("previous", "4,323 victims", 14),
        evidence("current", "3,780 victims of cryptocurrency investment fraud were notified", 20),
        evidence("previous", "$285,639,989", 14),
        evidence("current", "Estimated victim savings of $225,871,319", 20),
      ],
      terms: [],
      question: "How should annual figures be distinguished from cumulative totals, without inferring program effectiveness from a lower annual count?",
      placeholder: false,
      classification: "substantive",
      topic: "Operation Level Up",
      dimensions: ["policy", "scale"],
      previousAssessment: "In 2024, Operation Level Up notified 4,323 victims (76 percent unaware), with $285,639,989 in estimated savings and 42 suicide-intervention referrals.",
      currentAssessment: "In 2025, Operation Level Up notified 3,780 victims (78 percent unaware), with $225,871,319 in estimated savings and 38 referrals; cumulative totals since January 2024 exceed 8,000 victims and $500 million.",
      change: "Annual notification and estimated-savings totals are lower in 2025 while cumulative since-launch totals are reported separately.",
      significance: "Keeping the cumulative totals apart from the single-year figures stops the two from being read as the same measure.",
      numericNote: "Unit: notified victims and nominal USD estimated savings; distinguish calendar-year totals from cumulative totals since January 2024.",
      reviewerNote: "Preserve the source's 'estimated' savings qualifier.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-15",
      block: "changed",
      title: "Financial Fraud Kill Chain shifts from complaints to incidents and adds second-hop scope",
      summary:
        "The 2024 report lists 3,020 FFKC complaints and a 66 percent success rate.\nThe 2025 report lists 3,900 incidents, $1,163,919,846 attempted theft, $679,013,183 frozen, a 58 percent success rate, and 'second hop' domestic requests.",
      category: "scope",
      quotes: [
        chartEvidence("previous", "3,020 Complaints", 13, "2024 FFKC panel"),
        chartEvidence("current", "3,900 Incidents", 17, "2025 FFKC panel"),
        chartEvidence("previous", "66% Success Rate", 13, "2024 FFKC panel"),
        chartEvidence("current", "58% Success Rate", 17, "2025 FFKC panel"),
        chartEvidence("current", "$1,163,919,846 Attempted Theft", 17, "2025 FFKC panel"),
        chartEvidence("current", "$679,013,183 Frozen", 17, "2025 FFKC panel"),
      ],
      terms: [],
      question: "Are the definitions and denominators the same, so that the 2024 and 2025 success rates can be treated as directly comparable?",
      placeholder: false,
      classification: "structural",
      topic: "Recovery Asset Team / FFKC",
      dimensions: ["policy", "scale"],
      previousAssessment: "The 2024 report tracks FFKC volume as 'complaints' (3,020; $848.4 million attempted; $469.1 million domestic and $92.5 million international frozen; 66 percent success rate).",
      currentAssessment: "The 2025 report tracks FFKC volume as 'incidents' (3,900; $1,163,919,846 attempted; $679,013,183 frozen; 58 percent success rate) and describes expanding domestic requests to 'second hop' transactions.",
      change: "Both the unit label ('complaints' versus 'incidents') and operational process scope ('second hop') change in 2025.",
      significance: "This is a change in operations and reporting scope, so 66 percent and 58 percent should not be read as a clean like-for-like performance trend.",
      numericNote: "Unit label changes from 'complaints' (2024) to 'incidents' (2025), and domestic scope expands to 'second hop' transactions; denominators are not confirmed identical.",
      reviewerNote: "Classified as a structural change to scope and wording.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "changed-18",
      block: "changed",
      title: "Cyber-threat and critical-infrastructure summary metrics change format",
      summary:
        "The 2024 report gives an aggregate cyber-threat panel (263,455 complaints; 4,878 critical-infrastructure complaints).\nThe 2025 report presents a cyber-threat distribution and notes 63 new ransomware variants identified.",
      category: "scope",
      quotes: [
        chartEvidence("previous", "263,455", 12, "2024 cyber-threat panel"),
        chartEvidence("previous", "4,878 Complaints", 12, "2024 critical-infrastructure complaints"),
        chartEvidence("current", "63 New", 14, "2025 ransomware variants panel"),
      ],
      terms: [],
      question: "Why should the 2024 aggregate not be compared with 2025 chart distributions or variant counts as equivalent metrics?",
      placeholder: false,
      classification: "structural",
      topic: "Cyber threats / critical infrastructure",
      dimensions: ["framing"],
      previousAssessment: "The 2024 report summarizes cyber threats with aggregate complaint, loss, and critical-infrastructure counts (p. 12).",
      currentAssessment: "The 2025 report uses a distribution view alongside expanded ransomware and sector analysis (pp. 13–16).",
      change: "Summary presentation and metric definitions differ between editions.",
      significance: "This is a change in reporting format, and the two editions' aggregate figures do not measure the same thing, so they are not compared directly.",
      numericNote: "2024 aggregate complaints versus the 2025 new-variant count measure different things; do not compare directly.",
      findingStatus: "draft",
    },
    {
      id: "changed-19",
      block: "changed",
      title: "Ransomware variant listing expands from top 5 to top 10",
      summary:
        "The 2024 report lists its 'Top Five Ransomware Variants by IC3 Complaints' (p. 12).\nThe 2025 report lists the 'Top 10 Reported Variants' and impacted sectors (p. 14).",
      category: "structure",
      quotes: [
        evidence("previous", "Top Five Ransomware Variants by IC3 Complaints", 12),
        evidence("current", "Top 10 Reported Variants", 14),
      ],
      terms: [],
      question: "Is expanding a ranked list from 5 to 10 entries a presentation change rather than evidence of new threat activity?",
      placeholder: false,
      classification: "structural",
      topic: "Ransomware variant listing",
      dimensions: ["framing"],
      previousAssessment: "The 2024 report lists 5 ransomware variants on p. 12.",
      currentAssessment: "The 2025 report lists 10 reported variants alongside impacted sectors on p. 14.",
      change: "Expands the displayed variant list from 5 to 10 items.",
      significance: "This is an editorial expansion of detail, and a longer list does not by itself show a change in threat severity.",
      numericNote: "Ranking size changes from 5 to 10 items; not a count of total active variants.",
      reviewerNote: "Kept separate from the ransomware complaint and loss figures because it is a structural presentation change.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "added-1",
      block: "added",
      title: "AI receives a dedicated section and descriptor in 2025",
      summary:
        "The 2025 report adds a standalone 'Artificial Intelligence (AI) Used in Cybercrime' section and an 'AI Related' descriptor reporting more than 22,000 complaints and over $893 million in losses.\nThe 2024 report already addressed generative AI in public-service announcements.",
      category: "structure",
      quotes: [
        evidence("previous", "Generative AI", 45),
        evidence(
          "current",
          "In 2025, IC3 received more than 22,000 complaints reporting AI-related information. Adjusted losses of these complaints exceed $893 million.",
          39,
        ),
      ],
      terms: ["Artificial Intelligence (AI) Used in Cybercrime", "AI Related"],
      question: "How should readers treat AI-related reporting when the report describes AI as a tool or descriptor across crime types?",
      placeholder: false,
      classification: "structural",
      topic: "AI and AI-related fraud",
      dimensions: ["framing"],
      previousAssessment: "An AI section or an AI descriptor was not found by text match in the 2024 report; the 2024 report does list generative AI public-service announcements in Appendix D (pp. 45–46).",
      currentAssessment: "The 2025 report introduces a standalone AI section (pp. 39–42) and 'AI Related' descriptor (22,364 complaints; $893,346,472 losses) and cautions that 'not all' BEC tactics are AI-enabled.",
      change: "Reorganizes AI reporting into a dedicated section and adds a tracking descriptor; does not establish that AI-enabled crime began in 2025.",
      significance: "A new section or descriptor changes how AI-related complaints are reported; it is not evidence that AI-related crime began in 2025.",
      numericNote: "Unit: IC3 complaints and nominal USD adjusted losses carrying the 'AI Related' descriptor; overlaps crime-type rows.",
      reviewerNote: "What is new is the report section and descriptor, not AI-related crime itself. Absence check: searched all 47 pages of the 2024 report for artificial intelligence, generative and AI as a whole word. Every page returned text (p. 1 is a cover image whose only text is the running footer). Not found by text match: an AI section or an AI descriptor. The only hits are two public-service announcement titles in Appendix D, on p. 45 and p. 46.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "added-2",
      block: "added",
      title: "Minors 17 or younger receive a standalone section in 2025",
      summary:
        "The 2025 report adds a standalone section for complainants 17 or younger (13,168 complaints; $12,988,892 losses).\nBy contrast, 2024 reported an 'Under 20' age band (17,993 complaints; $22.5 million in losses).",
      category: "scope",
      quotes: [
        evidence("previous", "Under 20: 17,993 complaints, $22.5 million in losses", 8),
        chartEvidence("current", "13,168 Complaints", 34, "2025 minors 17-or-younger panel"),
        chartEvidence("current", "$12,988,892 Losses", 34, "2025 minors 17-or-younger panel"),
      ],
      terms: [],
      question: "Why should the 2025 17-or-younger cohort not be compared directly with the 2024 Under 20 age band?",
      placeholder: false,
      classification: "structural",
      topic: "Complainants under 20 / 17 or younger",
      dimensions: ["geography"],
      previousAssessment: "The 2024 report includes an 'Under 20' age band and a 'Crimes Against Children' crime type.",
      currentAssessment: "The 2025 report adds a standalone section for complainants 17 years old or younger (pp. 34–38).",
      change: "Population definition narrows (17 or younger versus Under 20) and receives its own section.",
      significance: "This is a structural change to the cohort the report covers, so the 2025 figures for complainants 17 or younger cannot be subtracted directly from the 2024 Under 20 figures.",
      numericNote: "Age cutoffs differ (Under 20 versus 17 or younger); not directly comparable.",
      reviewerNote: "What is new is the standalone 2025 report section for complainants 17 years old or younger (pp. 34–38), not crimes against minors. The 2024 report had only an Under 20 age-group row (p. 8), so the two cohorts use different age cutoffs and are not compared.",
      quoteLayout: "rows",
      findingStatus: "draft",
    },
    {
      id: "added-3",
      block: "added",
      title: "Charity is a crime type in 2025, and Crimes Against Children is listed as a descriptor",
      summary:
        "The 2025 crime-type tables list Charity as a crime type, with 662 complaints and $7,907,609 in losses, and list Crimes Against Children under Descriptors.\nThe 2024 tables list Crimes Against Children as a crime type, with 4,472 complaints and $519,424 in losses. A Charity crime type was not found by text match in the 2024 report.",
      category: "structure",
      quotes: [
        tableEvidence("previous", "Crimes Against Children 4,472", 9, "2024 single-year complaint table"),
        tableEvidence("previous", "Crimes Against Children $519,424", 10, "2024 single-year loss table"),
        evidence(
          "previous",
          "Crimes Against Children: Anything related to the exploitation of children, including child abuse.",
          42,
        ),
        tableEvidence("current", "Charity 662", 7, "2025 single-year complaint table"),
        tableEvidence("current", "Charity $7,907,609", 8, "2025 single-year loss table"),
        tableEvidence("current", "Charity 662 * *", 25, "2025 three-year complaint table; the 2024 and 2023 columns print *"),
        tableEvidence(
          "current",
          "Crimes Against Children * 4,472 2,361",
          25,
          "2025 three-year complaint table; the 2025 column prints *",
        ),
        tableEvidence(
          "current",
          "* Crime Type or Descriptor was not captured in these years.",
          25,
          "Footnote to the 2025 three-year complaint table",
        ),
        evidence(
          "current",
          "Charity: Using deception to get money from individuals believing they are making donations",
          59,
        ),
        evidence(
          "current",
          "Crimes Against Children: Related to the sexual abuse/exploitation of children, including",
          61,
        ),
      ],
      terms: [],
      question:
        "How should the page present the 2025 Charity figures and the 2025 Crimes Against Children descriptor figures, given that the 2025 three-year tables mark the other years as not captured?",
      placeholder: false,
      classification: "structural",
      topic: "Crime-type taxonomy: Charity and Crimes Against Children",
      dimensions: ["framing"],
      previousAssessment:
        "The 2024 crime-type tables list Crimes Against Children as a crime type, with 4,472 complaints (p. 9) and $519,424 in losses (p. 10), and Appendix B defines it as a crime type (p. 42). A Charity crime type was not found by text match in the 2024 report.",
      currentAssessment:
        "The 2025 crime-type tables list Charity as a crime type, with 662 complaints (p. 7) and $7,907,609 in losses (p. 8), and list Crimes Against Children under Descriptors, with 7,239 complaints (p. 7) and $6,694,350 in losses (p. 8). Appendix B defines Charity (p. 59) and lists Crimes Against Children under Descriptors (p. 61). In the 2025 three-year tables (pp. 25–26), the 2024 and 2023 columns for Charity and the 2025 column for Crimes Against Children print *, footnoted 'Crime Type or Descriptor was not captured in these years.'",
      change:
        "The 2025 report lists Charity as a crime type, which was not found by text match in the 2024 report, and lists Crimes Against Children under Descriptors rather than among the crime types. This is a change in how the report classifies complaints, not a measured change in either topic.",
      significance:
        "A reader comparing the two crime-type tables sees a different set of rows: Charity appears in 2025, and Crimes Against Children moves from the crime-type rows to the descriptor rows, so the two editions' rows for these topics are not a like-for-like series.",
      numericNote:
        "Unit: IC3 complaints and nominal USD adjusted losses. Denominator: none; category totals. Window: 2024 against 2025. Definition: IC3 says a descriptor relates to the medium or tool used to facilitate crime, is used for tracking purposes only and is available only after a crime type has been selected (2024 p. 9; 2025 p. 61). The 2025 three-year tables footnote * as 'Crime Type or Descriptor was not captured in these years' (pp. 25–26), so no year-over-year change is calculated for either topic.",
      reviewerNote:
        "What is new is the Charity crime type in the 2025 report, not charity fraud itself; Crimes Against Children appears in both editions and moves from a crime type in 2024 to a descriptor in 2025. Absence check: searched all 47 pages of the 2024 report, and all 34 pages of the 2023 report, for charity and charit. Every page returned text (each cover on p. 1 is an image whose only text is the running footer). Not found by text match: charity on any page of either report. Charity appears on 17 pages of the 2025 report. The 2025 descriptor rows on pp. 7 and 8 wrap the label 'Crimes Against Children' across two lines around the figure, so the 2025 three-year table row on p. 25 is quoted instead. The report does not say why the classification changed.",
      findingStatus: "draft",
    },
    {
      id: "added-4",
      block: "added",
      title: "Industry Alerts appear as a distinct appendix in 2025",
      summary:
        "The 2025 report adds a separate 'Industry Alerts' appendix (pp. 65–66).\nThe 2024 report lists public service announcements and educational materials (pp. 45–47).",
      category: "structure",
      quotes: [
        evidence("previous", "Title Date Chinese Police Imposters", 45),
        evidence("current", "Industry Alerts", 65),
      ],
      terms: [],
      question: "What would an item-by-item comparison of the individual PSAs and industry alerts show?",
      placeholder: false,
      classification: "structural",
      topic: "PSAs, educational materials, and industry alerts",
      dimensions: ["framing"],
      previousAssessment: "The 2024 report appendices list PSAs and educational materials (pp. 45–47).",
      currentAssessment: "The 2025 report lists PSAs and adds a distinct Industry Alerts appendix (pp. 63–66).",
      change: "Publication appendix structure expands to include a distinct Industry Alerts section.",
      significance: "This is a change in how the report publishes its materials only; the contents of the individual alerts were not compared.",
      reviewerNote: "What is new is the distinct 2025 appendix, Appendix E: Industry Alerts Published in 2025 (p. 65), not the alerts themselves. The 2024 report had Appendix E: Educational Materials Published (p. 47) instead. Individual publication items remain open for review.",
      quoteLayout: "rows",
      findingStatus: "draft",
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
  coverage: [
    { topic: "Overall complaints and reported losses", previousPages: [3, 4, 5, 6, 7], currentPages: [3, 4, 5, 6], result: "changed", itemId: "changed-1", reviewed: false, note: "Pending Mike's verification of quote and limits. Release dates: 2024 report April 23, 2025; 2025 report April 6, 2026 (L-2)." },
    { topic: "Ransomware", previousPages: [3, 9, 10, 12, 15, 18, 19], currentPages: [7, 8, 13, 14, 15, 16, 22, 25, 26, 65, 66], result: "changed", itemId: "changed-2", reviewed: false, note: "The page leads with the 2024 p. 3 prose figure (9 percent), which the FBI states (Mike, Dec 19, 2026); the aligned table ratio (+11.7%*) is kept as a starred calculation note. * Our calculation from the printed figures; the report does not state it." },
    { topic: "Investment fraud", previousPages: [9, 10, 36], currentPages: [7, 8, 11, 12, 53], result: "changed", itemId: "changed-3", reviewed: false, note: "Keep distinct from cryptocurrency investment subset (changed-9)." },
    { topic: "Business email compromise", previousPages: [9, 10, 13, 18, 19], currentPages: [7, 8, 17, 25, 26], result: "changed", itemId: "changed-4", reviewed: false, note: "Verify 60+ filing-on-behalf-of-business caveat (2025 p. 62)." },
    { topic: "Tech/customer support fraud", previousPages: [9, 10, 11, 14], currentPages: [7, 8, 11, 12, 17, 21, 25, 26], result: "changed", itemId: "changed-5", reviewed: false, note: "Confirm label expansion does not reflect a revised coding rule." },
    { topic: "Call-center fraud", previousPages: [11, 14], currentPages: [21], result: "changed", itemId: "changed-6", reviewed: false, note: "2025 totals are rounded and phrased as 'more than'." },
    { topic: "Complainants aged 60 and older", previousPages: [8, 26, 27, 28, 29, 30, 31, 32, 33], currentPages: [6, 18, 44, 45, 46, 47, 48, 49, 50], result: "changed", itemId: "changed-7", reviewed: false, note: "C-02 internal table shift (1 complaint / $149,200*) between 2025 pp. 45–46 and pp. 47–48. * Our calculation from the printed figures; the report does not state it. Mike decided on Dec 19, 2026 to keep the disputed sub-table cells out of quotes and keep the caveat on headline totals." },
    { topic: "Cryptocurrency descriptor", previousPages: [9, 10, 35], currentPages: [52, 54, 55, 61], result: "changed", itemId: "changed-8", reviewed: false, note: "Descriptor only; do not add to crime-type totals." },
    { topic: "Cryptocurrency investment fraud", previousPages: [12, 36, 37, 38], currentPages: [11, 12, 20, 53, 54, 55], result: "changed", itemId: "changed-9", reviewed: false, note: "Subset of changed-8 and changed-3." },
    { topic: "Extortion", previousPages: [9, 10], currentPages: [7, 8], result: "changed", itemId: "changed-10", reviewed: false, note: "Verify count and loss divergence wording." },
    { topic: "Personal data breach", previousPages: [9, 10], currentPages: [7, 8], result: "changed", itemId: "changed-11", reviewed: false, note: "Corrected to $1,314,923,988 via pypdf; keep distinct from Data Breach." },
    { topic: "Phishing and spoofing", previousPages: [9, 10], currentPages: [7, 8], result: "changed", itemId: "changed-12", reviewed: false, note: "Verify neutral wording for count/loss divergence." },
    { topic: "Non-payment / non-delivery", previousPages: [9, 10], currentPages: [7, 8], result: "changed", itemId: "changed-13", reviewed: false, note: "Confirm coding continuity." },
    { topic: "Operation Level Up", previousPages: [14], currentPages: [3, 20], result: "changed", itemId: "changed-14", reviewed: false, note: "Distinguish annual figures from cumulative since-launch totals." },
    { topic: "Recovery Asset Team / FFKC", previousPages: [13, 14, 15], currentPages: [17, 18, 23], result: "structural", itemId: "changed-15", reviewed: false, note: "Unit changes from complaints to incidents; domestic scope adds second hop." },
    { topic: "AI and AI-related fraud", previousPages: [45, 46], currentPages: [39, 40, 41, 42, 61], result: "added", itemId: "added-1", reviewed: false, note: "Added (structural): the 2025 report has a standalone Artificial Intelligence (AI) Used in Cybercrime section (pp. 39–42) and an AI Related descriptor. An AI section or an AI descriptor was not found by text match in the 2024 report; the 2024 report lists two generative AI public-service announcement titles in Appendix D (pp. 45–46). What is new is the report section and descriptor, not AI-related crime itself." },
    { topic: "Complainants under 20 / 17 or younger", previousPages: [8, 24, 25, 42, 45], currentPages: [6, 34, 35, 36, 37, 38], result: "added", itemId: "added-2", reviewed: false, note: "Added (structural): the 2025 report has a standalone section for complainants 17 years old or younger (pp. 34–38). The 2024 report had only an Under 20 age-group row (p. 8). Age cutoffs differ, so the cohorts are not compared. What is new is the report section, not crimes against minors." },
    { topic: "Cyber threats / critical infrastructure", previousPages: [12, 15], currentPages: [13, 14, 15, 16, 18, 22, 65, 66], result: "structural", itemId: "changed-18", reviewed: false, note: "Summary metric formats differ." },
    { topic: "Ransomware variant listing", previousPages: [12], currentPages: [14], result: "structural", itemId: "changed-19", reviewed: false, note: "List expands from Top 5 to Top 10." },
    { topic: "PSAs, educational materials, and industry alerts", previousPages: [45, 46, 47], currentPages: [63, 64, 65, 66], result: "added", itemId: "added-4", reviewed: false, note: "Added (structural): the 2025 report has a distinct Appendix E: Industry Alerts Published in 2025 (p. 65, continued on p. 66). The 2024 report had Appendix E: Educational Materials Published (p. 47) instead. Individual entries not compared item by item." },
    { topic: "Call-center investigations and enforcement", previousPages: [14], currentPages: [21], result: "changed", itemId: "changed-6", reviewed: false, note: "Present in both editions, in the Positive Impact(s) Call Center Fraud section. The enforcement outcomes are reported differently: the 2024 report gives over 215 arrests through 11 joint operations and a 700 percent increase in arrests from 2023 (p. 14); the 2025 report gives approximately 175 arrests through 13 joint operations in 2025 and, since 2022, more than 475 arrests across 27 joint operations (p. 21). The outcomes and time windows are not identical measures. Linked to changed-6 (call-center fraud); the enforcement outcomes themselves are not written up as a finding. Not yet checked by a person." },
    { topic: "Country/state geography", previousPages: [16, 17, 18, 19, 20, 21, 22, 23, 32, 33, 39, 40], currentPages: [24, 27, 28, 29, 30, 31, 37, 38, 49, 50, 56, 57], result: "changed", reviewed: false, note: "Present in both editions. Both publish international complaint country tables, top-10 state charts and state tables. The printed leaders differ: the 2024 top-10 states by complaints chart starts California 96,265, Texas 62,347 (p. 17), and the 2025 chart starts California 116,414, Texas 97,912 (p. 27). Rankings, denominators and the remaining geographic tables were not reconciled entry by entry in this pass. Not written up as a finding." },
    { topic: "Definitions and data limitations", previousPages: [41, 42, 43, 44], currentPages: [58, 59, 60, 61, 62], result: "unchanged", reviewed: false, note: "Methodology continuity with additions; verify all definition wording." },
    { topic: "Crime-type taxonomy: Charity and Crimes Against Children", previousPages: [9, 10, 18, 19, 42], currentPages: [7, 8, 25, 26, 59, 61], result: "added", itemId: "added-3", reviewed: false, note: "Added (structural): the 2025 crime-type tables list Charity as a crime type, and list Crimes Against Children under Descriptors rather than as a crime type as in 2024. What is new is the Charity crime type in the 2025 report, not charity fraud itself. Not yet checked by a person." },
    { topic: "Charity", previousPages: [], currentPages: [7, 8, 25, 26, 32, 33, 59], result: "added", itemId: "added-3", reviewed: false, note: "Listed as a crime type in the 2025 tables: 662 complaints (p. 7) and $7,907,609 in losses (p. 8); defined in Appendix B (p. 59). The 2025 three-year tables print * for 2024 and 2023 (pp. 25–26). Absence check: searched all 47 pages of the 2024 report for charity. Not found by text match. Recorded under added-3, an Added finding tagged structural: what is new is the Charity crime type in the 2025 report, not charity fraud itself." },
    { topic: "Crimes against children", previousPages: [9, 10, 18, 19, 42], currentPages: [7, 8, 25, 26, 61], result: "structural", itemId: "added-3", reviewed: false, note: "A crime type in the 2024 tables: 4,472 complaints (p. 9) and $519,424 in losses (p. 10). Listed under Descriptors in the 2025 tables: 7,239 complaints (p. 7) and $6,694,350 in losses (p. 8), defined under Descriptors on p. 61. The 2025 three-year tables print * in the 2025 column (pp. 25–26). Because the classification differs, the two editions' figures are not compared. Recorded under added-3." },
    { topic: "Cyber-enabled fraud aggregate", previousPages: [11], currentPages: [9, 10, 11, 12], result: "changed", reviewed: false, note: "Both editions publish a cyber-enabled fraud section. The 2024 panel gives 333,981 complaints, $13.7 billion in losses, 38 percent of 2024 complaints and 83 percent of 2024 losses (p. 11). The 2025 panel gives 452,868 complaints, $17,697,074,980 in losses, 45 percent of 2025 complaints and 85 percent of 2025 losses (p. 9). The category basket inside the aggregate was not confirmed, and the aggregate is not written up as a finding on this page." },
    { topic: "Positive impacts", previousPages: [14, 15], currentPages: [19, 20, 21, 22, 23], result: "structural", reviewed: false, note: "Both editions have the section: POSITIVE IMPACT on 2024 pp. 14–15 and Positive Impacts on 2025 pp. 19–23. Operation Level Up and call-center fraud are covered by changed-14 and changed-6. The 2025 section adds a Scam Center Strike Force item (p. 19). The other case examples were not compared item by item." },
    { topic: "Crime types by age groups", previousPages: [24, 25], currentPages: [32, 33], result: "changed", reviewed: false, note: "Both editions publish complaint-count and loss tables by crime type and age group, for example Investment, Under 20: 399 complaints (2024 p. 24) and 901 complaints (2025 p. 32). The cells were not compared entry by entry. Not written up as a finding." },
    { topic: "Top 10 states", previousPages: [17], currentPages: [27], result: "changed", reviewed: false, note: "The 2024 contents lists TOP 10 STATES as a standalone entry (p. 17). The 2025 contents lists Complaints by State, and the top-10 state charts by complaints and by loss are on 2025 p. 27, so the charts are present in both editions. See the Country/state geography row." },
    { topic: "Confidence and romance fraud", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "17,910 to 23,159 complaints and $672,009,052 to $929,287,469 in losses. Not written up as a finding." },
    { topic: "Credit card and check fraud", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "12,876 to 18,774 complaints and $199,889,841 to $282,670,235 in losses. Not written up as a finding." },
    { topic: "Employment fraud", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "20,044 to 24,688 complaints and $264,223,271 to $362,934,762 in losses. Not written up as a finding." },
    { topic: "Government impersonation", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "17,367 to 32,424 complaints and $405,624,084 to $797,943,193 in losses. Not written up as a finding." },
    { topic: "Identity theft", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "21,403 to 31,675 complaints and $174,354,745 to $185,832,657 in losses. Not written up as a finding." },
    { topic: "Data breach", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "3,204 to 3,963 complaints and $364,855,818 to $435,240,992 in losses. Published as a separate category from personal data breach. Not written up as a finding." },
    { topic: "Real estate fraud", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "9,359 to 12,368 complaints and $173,586,820 to $275,110,419 in losses. Not written up as a finding." },
    { topic: "Advanced fee fraud", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "7,097 to 7,762 complaints and $102,074,512 to $155,910,852 in losses. Not written up as a finding." },
    { topic: "Lottery, sweepstakes and inheritance", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "3,690 to 5,623 complaints and $102,212,250 to $194,147,851 in losses. Not written up as a finding." },
    { topic: "Harassment and stalking", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "11,672 to 21,557 complaints and $10,611,223 to $27,707,167 in losses. Not written up as a finding." },
    { topic: "Overpayment", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "2,705 to 2,194 complaints and $21,452,521 to $22,898,075 in losses. The 2,705 figure belongs to this category and not to ransomware. Not written up as a finding." },
    { topic: "SIM swap", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "982 to 971 complaints and $25,983,946 to $17,366,758 in losses. Not written up as a finding." },
    { topic: "Malware", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "441 to 893 complaints and $1,365,945 to $19,370,572 in losses. Not written up as a finding." },
    { topic: "Botnet", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "587 to 715 complaints and $8,860,202 to $13,859,049 in losses. Not written up as a finding." },
    { topic: "Threats of violence", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "1,360 to 4,826 complaints and $1,842,186 to $9,509,532 in losses. Not written up as a finding." },
    { topic: "Intellectual property, copyright and counterfeit", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "1,583 to 2,386 complaints and $8,715,512 to $26,667,006 in losses. Not written up as a finding." },
    { topic: "Other crime types", previousPages: [9, 10, 18, 19], currentPages: [7, 8, 25, 26], result: "changed", reviewed: false, note: "12,318 to 20,031 complaints and $280,278,325 to $512,146,819 in losses. Not written up as a finding." },
    { topic: "IC3's role and core functions", previousPages: [5, 6], currentPages: [5], result: "structural", reviewed: false, note: "Boilerplate section added for contents accounting. The 2024 contents lists IC3's ROLE IN COMBATTING CYBER CRIME (p. 5) and IC3 CORE FUNCTIONS (p. 6) as two entries; the 2025 contents lists one entry, OUR ROLE IN COMBATING CYBERCRIME (p. 5). Each page is an image whose only text is its accessibility description. The 2024 descriptions cover partnering and the reporting portal (p. 5) and the core functions Collection, Analysis, Public Awareness and Referrals (p. 6); the 2025 description lists Collection, Analysis, Referral and Enhancement, Coordination, and Public Awareness (p. 5). Checked by eye on the rendered pages; not yet checked by a person." },
    { topic: "Appendix F: IC3 QR codes", previousPages: [], currentPages: [66], result: "structural", reviewed: false, note: "The 2025 contents lists APPENDIX F: IC3 QR CODES on p. 66, which prints two QR codes below the end of the Industry Alerts list. Absence check: searched all 47 pages of the 2024 report for QR. The only hit is a cryptocurrency chart label on p. 36, not a QR-code appendix, and the 2024 contents ends with Appendix E. Boilerplate appendix added for contents accounting." },
  ],
  reviewStatus: "draft",
};

const cisaDraftPage: ChangePage = {
  editionId: "cisa-yir-2025",
  themes: ["critical-infrastructure", "ransomware", "artificial-intelligence"],
  summary: "The 2025 review is organized around mission outcomes and operational resilience, while the 2024 review is organized around program areas and agency activities.",
  topChanges: [
    {
      kind: "changed",
      title: "Vulnerability disclosure becomes a larger 2025 account",
      text: "The 2025 review reports 12,800 vulnerability reports, 1,099 remediated valid findings and seven bug bounty programs.",
      anchor: "changed-2",
      placeholder: false,
    },
    {
      kind: "dropped",
      title: "An election-security section was not found by text match in 2025",
      text: "The 2024 review opens its mission accounts with Election Security. A matching 2025 section and election-security figures were not found by text match.",
      anchor: "dropped-2",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "The two editions report malicious-connection blocks for different scopes",
      text: "The 2024 review reports 1.26 billion protective-DNS blocks for federal agencies. The 2025 review separately reports 2.62 billion blocked on federal civilian networks and 371 million within critical infrastructure.",
      anchor: "changed-4",
      placeholder: false,
    },
  ],
  changes: [
    {
      id: "changed-2",
      block: "changed",
      title: "Vulnerability disclosure and remediation receive a larger 2025 account",
      summary: "The 2024 review reports 861 researcher-enabled remediations, 845 coordinated cases and 427 advisories. The 2025 review reports 12,800 public-researcher reports, 1,099 remediated valid findings and seven bug bounty programs.",
      category: "numbers",
      quotes: [
        sectionEvidence(
          "previous",
          "Through our Vulnerability Disclosure Platform, legitimate security researchers enabled agency remediation of over 861 vulnerabilities this year",
          "Cybersecurity",
        ),
        sectionEvidence(
          "previous",
          "In FY24, CISA coordinated 845 CVD cases and produced 427 vulnerability advisories.",
          "Cybersecurity",
        ),
        sectionEvidence(
          "current",
          "In FY 2025, federal agencies participating in CISA's Vulnerability Disclosure Policy Platform service received over 12,800 vulnerability reports from public security researchers, including over 1,200 valid reports, of which agencies remediated 1,099 (90%). CISA also supported four agencies in managing 7 bug bounty programs",
          "Hardening the Terrain",
        ),
      ],
      terms: ["Vulnerability Disclosure Policy Platform", "bug bounty programs"],
      question: "Do the 2024 and 2025 vulnerability disclosure figures describe comparable populations and outcomes?",
      placeholder: false,
      classification: "substantive",
      topic: "Vulnerability disclosure",
      subtopic: "Public reporting and remediation",
      dimensions: ["scale", "resilience", "policy"],
      previousAssessment: "The 2024 review records researcher-enabled remediation for over 861 vulnerabilities, 845 coordinated disclosure cases and 427 vulnerability advisories.",
      currentAssessment: "The 2025 review records more than 12,800 reports, more than 1,200 valid reports, 1,099 remediated valid findings and seven federal agency bug bounty programs.",
      change: "The 2025 edition gives a more detailed breakdown of reports, validity and remediation, but the report does not establish a directly comparable year-over-year remediation denominator.",
      significance: "The added detail helps a reader see disclosure volume and remediation, but the different measures should not be read as a simple percentage or count change.",
      numericNote: "The 2024 and 2025 figures use different measures: 861 vulnerabilities remediated, 845 CVD cases and 427 advisories in 2024; 12,800 reports, 1,200-plus valid reports and 1,099 remediations in 2025.",
      reviewerNote: "The 2024 figure counts vulnerabilities remediated with the help of researchers, while the 2025 figure counts remediated valid reports. Neither review says whether the two populations are the same.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-3",
      block: "changed",
      title: "2025 gives named accounts to threat visibility and exploited-vulnerability priorities",
      summary: "The 2025 review adds dedicated accounts for endpoint detection across more than 60 agencies, CyberSentry support for 42 critical-infrastructure partners and the addition of 238 high-risk vulnerabilities to the KEV Catalog.",
      category: "scope",
      quotes: [
        sectionEvidence(
          "previous",
          "Through the Joint Cyber Defense Collaborative (JCDC), CISA coordinates with operational cybersecurity partners in industry",
          "Cybersecurity",
        ),
        sectionEvidence(
          "current",
          "In 2025, CISA scaled the deployment of Endpoint Detection and Response to more than 60 agencies with over 500,000 endpoints visible through Persistent Access Capability.",
          "Staying Ahead of the Threat",
        ),
        sectionEvidence(
          "current",
          "CISA also expanded the CyberSentry Program to 42 voluntary critical infrastructure partners",
          "Staying Ahead of the Threat",
        ),
        sectionEvidence(
          "current",
          "In FY 2025, CISA added 238 high-risk vulnerabilities to the KEV catalog",
          "Staying Ahead of the Threat",
        ),
      ],
      terms: [],
      question: "Do these 2025 service accounts replace or extend the 2024 cybersecurity program accounts?",
      placeholder: false,
      classification: "structural",
      topic: "Threat visibility",
      subtopic: "Agency endpoints and critical-infrastructure monitoring",
      dimensions: ["capabilities", "framing"],
      previousAssessment: "The 2024 review describes JCDC products, PRNI notifications, protective DNS, vulnerability disclosure and incident reporting, but it does not present the 2025 edition's dedicated EDR, CyberSentry or KEV panels.",
      currentAssessment: "The 2025 review dedicates a threat-picture section to EDR visibility across more than 60 agencies, 42 CyberSentry partners and 238 high-risk KEV additions.",
      change: "The newer edition changes the organization and level of detail of threat-visibility accounts. The full-document evidence for a substantive program addition or removal remains open.",
      significance: "These accounts show how CISA presents operational capabilities in 2025, but they should not be called new capabilities until the 2024 full page and 2025 linked pages are reviewed for earlier coverage.",
      numericNote: "The 2025 figures cover agencies, endpoints, partners and vulnerabilities; they are not interchangeable counts.",
      reviewerNote: "A dedicated panel like the 2025 EDR, CyberSentry and KEV accounts was not found by text match in the 2024 review. This finding records a difference in organization and detail, not a program addition or removal.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-4",
      block: "changed",
      title: "The two editions report malicious-connection blocks for different scopes",
      summary: "The two editions report independent scopes. The 2024 review reports 1.26 billion malicious connections blocked through protective DNS for federal agencies. Separately, the 2025 review reports 2.62 billion malicious connections blocked on federal civilian networks and 371 million within critical infrastructure.",
      category: "numbers",
      quotes: [
        sectionEvidence(
          "previous",
          "Our Protective Domain Name System (DNS) service blocked 1.26 billion malicious connections targeting federal agencies in FY24",
          "Cybersecurity",
        ),
        sectionEvidence(
          "current",
          "CISA successfully blocked 2.62 billion malicious connections within the federal civilian network and 371 million malicious connections within critical infrastructure.",
          "Staying Ahead of the Threat",
        ),
      ],
      terms: [],
      question: "Do the federal-agency and federal-civilian/critical-infrastructure scopes describe the same population and metric?",
      placeholder: false,
      classification: "substantive",
      topic: "Malicious connections",
      subtopic: "Blocked network activity",
      dimensions: ["scale", "geography"],
      previousAssessment: "The 2024 review reports 1.26 billion malicious connections blocked for federal agencies through protective DNS.",
      currentAssessment: "The 2025 review reports 2.62 billion blocked connections on federal civilian networks and 371 million within critical infrastructure.",
      change: "The two editions report independent scopes: 1.26 billion protective-DNS blocks for federal agencies in 2024, and 2.62 billion blocked on federal civilian networks plus 371 million within critical infrastructure in 2025. Neither edition presents its figures as a change from the other, and the editions do not establish a directly comparable population or measurement method.",
      significance: "The figures show CISA's 2025 network-blocking presentation, but they are not a clean like-for-like rise or fall.",
      numericNote: "The 2024 1.26 billion figure covers protective-DNS connections targeting federal agencies in FY24. The 2025 2.62 billion and 371 million figures cover the federal civilian network and critical infrastructure respectively.",
      reviewerNote: "The 2024 protective-DNS figure for federal agencies and the 2025 figures for federal civilian networks and critical infrastructure describe independent scopes, so they are not read as one figure becoming the other. Whether the scopes overlap, and whether the blocking method is comparable, is not stated in either review.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-7",
      block: "changed",
      title: "Emergency communications reporting shifts between subscriber growth and calls and users",
      summary: "The 2024 review reports 31,446 new GETS subscribers and 247,862 new WPS subscribers, exceeding one million CISA priority users. The 2025 review reports more than two million priority calls and almost 250,000 new users.",
      category: "numbers",
      quotes: [
        sectionEvidence(
          "previous",
          "the Government Emergency Telecommunications Service (GETS) added 31,446 new subscribers and CISA worked to add the Wireless Priority Service (WPS) to all government-issued mobile devices for all federal and contractor employees, adding 247,862 new subscribers",
          "Emergency Communications",
        ),
        sectionEvidence(
          "current",
          "CISA Priority Telecommunication Services: Connected 2+ million priority calls for authorized users of the CISA priority telecommunications capability.",
          "Real World Response: Ready When You Need Us",
        ),
        sectionEvidence(
          "current",
          "Expanded priority communications capabilities by enrolling almost a quarter million new users.",
          "Real World Response: Ready When You Need Us",
        ),
      ],
      terms: [],
      question: "Do the 2024 subscriber additions and the 2025 call and user totals describe service growth or service usage?",
      placeholder: false,
      classification: "substantive",
      topic: "Emergency communications",
      subtopic: "Priority telecommunications",
      dimensions: ["scale", "resilience"],
      previousAssessment: "The 2024 review reports additions to GETS and WPS subscription bases and says CISA passed one million priority users.",
      currentAssessment: "The 2025 review reports two million priority calls and almost a quarter million new users.",
      change: "The 2025 edition emphasizes call activity and new users, while the 2024 edition emphasizes subscriber additions and the existing base.",
      significance: "The figures show both service growth and use, but counts of calls, subscribers and new users cannot be combined.",
      numericNote: "The 2024 figures are subscriber additions. The 2025 figures are priority calls and new users; no direct percentage or like-for-like change is established.",
      reviewerNote: "The 2025 review says almost a quarter million new users. It does not say whether they come from the same programs as the 2024 GETS and WPS subscriber additions.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-8",
      block: "changed",
      title: "Secure by Design remains visible through a different 2025 control framework",
      summary: "The 2024 review gives Secure by Design a dedicated section and reports more than 250 pledge signers. The 2025 review's product-account includes Cross-Sector Cybersecurity Performance Goals 2.0 and a software-bill-of-materials guide.",
      category: "scope",
      quotes: [
        sectionEvidence(
          "previous",
          "More than 250 software manufacturers have committed to the Secure by Design Pledge",
          "Secure by Design",
        ),
        sectionEvidence(
          "current",
          "In December, CISA launched Cross-Sector Cybersecurity Performance Goals 2.0, giving critical infrastructure owners and operators clear, practical steps to reduce risk.",
          "Hardening the Terrain",
        ),
      ],
      terms: ["Secure by Design Pledge", "Cross-Sector Cybersecurity Performance Goals 2.0"],
      question: "Do the 2025 CPG and software-supply-chain resources represent continued Secure by Design work or a separate set of tools?",
      placeholder: false,
      classification: "structural",
      topic: "Secure by Design",
      subtopic: "Manufacturer commitments and partner guidance",
      dimensions: ["policy", "capabilities"],
      previousAssessment: "The 2024 review gives Secure by Design its own section and reports manufacturer pledges and procurement guidance.",
      currentAssessment: "The 2025 review folds similar supplier and procurement concerns into hardening guidance, including CPG 2.0 and a software-bill-of-materials guide.",
      change: "The presentation moves from a named manufacturer-pledge program to a broader set of guidance and performance goals.",
      significance: "The comparison should distinguish continued policy intent from a change in program organization.",
      numericNote: "More than 250 pledge signers is a 2024 commitment count. CPG 2.0 and the software-bill-of-materials guide are policy resources, not equivalent counts.",
      reviewerNote: "Search both editions for Secure by Design and pledge terms before claiming a substantive addition or removal.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-9",
      block: "changed",
      title: "The 2024 dedicated AI account is not a matching 2025 mission heading",
      summary: "The 2024 review has a dedicated Artificial Intelligence section covering risk assessments, exercises and a Chief AI Officer. The 2025 review mentions AI in vulnerability-disclosure and threat contexts, and a matching AI heading was not found by text match.",
      category: "structure",
      quotes: [
        sectionEvidence(
          "previous",
          "CISA works to harness the potential of AI, manage its risks",
          "Artificial Intelligence",
        ),
        sectionEvidence(
          "current",
          "CISA’s Coordinated Vulnerability Disclosure Program identifies, verifies, and coordinates the responsible disclosure of vulnerabilities across critical infrastructure technologies, including information technology, operational technology, industrial control systems, medical devices, Internet of Things, Artificial Intelligence systems, operating systems, and open-source software.",
          "Hardening the Terrain",
        ),
      ],
      terms: ["Artificial Intelligence", "Chief AI Officer"],
      question: "Is AI less prominent as a standalone mission area in 2025, or is it integrated into threat and vulnerability work?",
      placeholder: false,
      classification: "structural",
      topic: "Artificial intelligence",
      subtopic: "Report organization",
      dimensions: ["framing", "policy"],
      previousAssessment: "The 2024 review dedicates a section to AI risk, exercises, a Chief AI Officer and an AI security evaluation partnership.",
      currentAssessment: "A matching standalone AI heading was not found by text match in the 2025 review's extracted text, and the 2025 review mentions AI within a broader vulnerability-disclosure account.",
      change: "The organization differs. This finding does not establish that CISA reduced or ended its AI work.",
      significance: "A reader cannot infer a program change from a heading change; the 2025 page needs semantic full-text review of AI links and services.",
      reviewerNote: "A dedicated 2025 AI mission heading was not found by text match. This finding records a difference in organization, not a change in CISA's AI work.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-10",
      block: "changed",
      title: "2025 adds community, school and global-event resilience accounts",
      summary: "The 2025 review adds detailed accounts for community training, K-12 education, FIFA World Cup preparation and infrastructure assessments. The 2024 review gives regional support and emergency communications accounts rather than the same 2025 section structure.",
      category: "scope",
      quotes: [
        sectionEvidence(
          "previous",
          "CISA works year-round to understand and address unique risks inherent to different areas of the country.",
          "Regional Support",
        ),
        sectionEvidence(
          "current",
          "CISA delivered 1,057 counter-improvised explosive device and risk mitigation training courses to more than 25,000 participants",
          "Securing America",
        ),
      ],
      terms: ["FIFA World Cup", "SchoolSafety.gov", "Sector Risk Management Agencies"],
      question: "Which 2024 regional-support activities continue under the 2025 community and global-event resilience account?",
      placeholder: false,
      classification: "structural",
      topic: "Community resilience",
      subtopic: "Training, education and preparedness",
      dimensions: ["geography", "resilience"],
      previousAssessment: "The 2024 review describes regional support and emergency-communications work across state, local and tribal partners.",
      currentAssessment: "The 2025 review gives more granular accounts for explosives training, active-shooter and conflict-prevention webinars, school safety, exercises and infrastructure assessments.",
      change: "The 2025 edition presents community resilience in a dedicated mission section with new event-specific and training examples.",
      significance: "The added detail changes how CISA's community-resilience work is organized and measured, not necessarily whether the underlying work existed in 2024.",
      reviewerNote: "The 2024 regional-support account and the 2025 community, school and event accounts describe related work in different sections. This finding records a difference in organization and detail, not a new or dropped program.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-11",
      block: "changed",
      title: "Nation-state threats move from a named-country section to a campaign-response account",
      summary: "The 2024 review has a Mitigating Nation-State Threats section that names China, Russia, North Korea and Iran. The 2025 review describes CISA's response to Operation THUNDERSTRUCK, which it calls a global nation-state adversary campaign, and the named countries were not found by text match in the 2025 review.",
      category: "structure",
      quotes: [
        sectionEvidence(
          "previous",
          "Advanced Persistent Threat (APT) actors—particularly those backed by the governments of China, Russia, North Korea, and Iran—are well-resourced and engage in sophisticated malicious cyber activity that is targeted and aimed at prolonged network and system intrusion.",
          "Mitigating Nation-State Threats",
        ),
        sectionEvidence(
          "current",
          "CISA led efforts to reduce risks of disruption and espionage to U.S. government networks during Operation THUNDERSTRUCK, a global nation-state adversary campaign targeting Cisco ASA devices.",
          "Real World Response: Ready When You Need Us",
        ),
      ],
      terms: ["China", "Russia", "North Korea", "Iran", "Volt Typhoon", "Cyber Storm IX"],
      question: "Does the 2025 review address the actors named in 2024 elsewhere, or does it describe nation-state activity only through specific campaigns?",
      placeholder: false,
      classification: "structural",
      topic: "Mitigating nation-state threats",
      subtopic: "Named actors and campaigns",
      dimensions: ["actor-intent", "framing"],
      previousAssessment: "The 2024 review gives nation-state threats their own section. It names China, Russia, North Korea and Iran, describes Volt Typhoon and other PRC activity, and reports the Cyber Storm IX exercise.",
      currentAssessment: "The 2025 review describes nation-state activity through its response to Operation THUNDERSTRUCK and Emergency Directive 25-03, and mentions advanced persistent threats in its endpoint-detection account. A matching nation-state section was not found by text match in the 2025 review.",
      change: "The way nation-state threats are presented changes. The named countries, Volt Typhoon and Cyber Storm were not found by text match on the 2025 page. This finding does not establish a change in CISA's assessment of any actor.",
      significance: "A reader looking for the 2024 country-by-country account will not find it in the 2025 review, so any comparison of actors has to rely on other CISA sources.",
      reviewerNote: "Searched the main content of the 2025 Year in Review page (https://www.cisa.gov/about/2025YIR, fetched Dec 16, 2026), the 38 official cisa.gov pages linked from it and the 2025 release notice, all fetched Dec 16, 2026, case-insensitive, for: nation-state, nation state, China, PRC, Russia, Iran, North Korea, Volt Typhoon, Cyber Storm and advanced persistent. On the 2025 page: one match for nation-state (Operation THUNDERSTRUCK) and one for advanced persistent (Endpoint Detection and Response). No match for any named country, Volt Typhoon or Cyber Storm. On linked pages the country names appear only in a filter list on the advisories page and in a 2024 related-article title; the Cloud Identity page mentions nation-state affiliated actors and the State and Local Cybersecurity Grant Program page mentions nation-state actors; the CISA Exercises page names Cyber Storm as a national exercise, and the grant-funding release lists a 2026 Cyber Storm X article under related articles. Linked pages were fetched live and may differ from their state at the February 11, 2026 release.",
      findingStatus: "reviewed",
    },
    {
      id: "changed-12",
      block: "changed",
      title: "International partnerships move from a dedicated section to joint-product counts",
      summary: "The 2024 review has a Forging Global Alliances section with capacity-development engagements, the first International Strategic Plan and the Critical Five. The 2025 review reports joint products with international partners, and a matching international section was not found by text match.",
      category: "scope",
      quotes: [
        sectionEvidence(
          "previous",
          "CISA has coordinated or contributed to 45+ capacity development engagements with more than 15 partner nations and over 150 international participants using over $400k in interagency funds.",
          "Forging Global Alliances",
        ),
        sectionEvidence(
          "previous",
          "On October 29, we released our first International Strategic Plan to improve coordination with our partners",
          "Forging Global Alliances — CISA's First International Strategic Plan",
        ),
        sectionEvidence(
          "current",
          "CISA published 42 joint products with federal partners - including 23 with both federal and international partners.",
          "Hardening the Terrain",
        ),
      ],
      terms: ["International Strategic Plan", "Critical Five", "partner nations"],
      question: "Is CISA's international partnership work reported elsewhere for 2025, or is it covered only through joint products and guides?",
      placeholder: false,
      classification: "structural",
      topic: "Forging global alliances",
      subtopic: "International partnerships",
      dimensions: ["geography", "framing"],
      previousAssessment: "The 2024 review gives international partnerships their own section, with more than 45 capacity-development engagements, more than 400 activities with international partners, the first International Strategic Plan, the Attaché to the United Kingdom and the Critical Five.",
      currentAssessment: "The 2025 review mentions international partners in its products account: 23 of 42 joint products were with both federal and international partners, and the software bill of materials guide was launched with 19 international partners.",
      change: "International work appears in both editions, but the 2025 review reports it through joint products rather than a dedicated section. The 2024 engagement counts and the strategic plan were not found by text match in 2025.",
      significance: "The two editions count different things, engagements in 2024 and joint products in 2025, so a reader cannot compare the scale of international work across them.",
      numericNote: "The 2024 figures are capacity-development engagements (45+), partner nations (more than 15), international participants (over 150) and interagency funds (over $400k). The 2025 figures are joint products: 42 with federal partners, of which 23 also had international partners. They measure different activities.",
      reviewerNote: "Searched the main content of the 2025 Year in Review page (https://www.cisa.gov/about/2025YIR, fetched Dec 16, 2026), the 38 official cisa.gov pages linked from it and the 2025 release notice, all fetched Dec 16, 2026, case-insensitive, for: international, partner nation, Critical Five, Attaché, Attache, International Strategic Plan and capacity development. On the 2025 page: two matches for international (joint products and the software bill of materials guide); no match for the other terms. On linked pages: international appears in program descriptions (the software bill of materials guide, SAFECOM and CISA Exercises pages) and in organization names, and Attaché appears only in a 2022 related-article title on the release notice. Linked pages were fetched live and may differ from their state at the February 11, 2026 release.",
      findingStatus: "reviewed",
    },
    {
      id: "added-1",
      block: "added",
      title: "Unmanned aircraft system threats get their own 2025 account",
      summary: "The 2025 review describes the Be Air Aware suite of security guides, published in November 2025, to help organizations detect, respond to and manage unmanned aircraft system threats. Unmanned aircraft and drones were not found by text match in the 2024 review.",
      category: null,
      quotes: [
        sectionEvidence(
          "current",
          "While most Unmanned Aircraft System activity is harmless, undetected flights can pose security risks.",
          "Innovating to Fuel the Mission",
        ),
        sectionEvidence(
          "current",
          "CISA published the Be Air Aware™ suite of security guides in November 2025 to help organizations detect, respond to, and safely manage Unmanned Aircraft System threats.",
          "Innovating to Fuel the Mission",
        ),
      ],
      terms: ["Be Air Aware", "Unmanned Aircraft System", "Executive Order 14305"],
      question: "Does CISA's 2025 drone guidance reflect a new area of risk for the agency, or earlier work that the 2024 review did not report?",
      placeholder: false,
      classification: "substantive",
      topic: "Unmanned aircraft systems",
      subtopic: "Facility protection guidance",
      dimensions: ["capabilities", "policy"],
      previousAssessment: null,
      currentAssessment: "The 2025 review says undetected unmanned aircraft flights can pose security risks and that, following Executive Order 14305, CISA published the Be Air Aware guides in November 2025.",
      change: "A risk area that was not found by text match in the 2024 review is described in 2025, with its own guidance.",
      significance: "This is the clearest new physical-security topic in the 2025 review.",
      reviewerNote: "Searched the main content of the 2024 Year in Review page (https://www.cisa.gov/about/2024YIR, fetched Dec 16, 2026), case-insensitive, for unmanned, drone, Be Air Aware and airspace. No match. The 2024 page was not checked against its linked pages for this topic.",
      findingStatus: "reviewed",
    },
    {
      id: "added-2",
      block: "added",
      title: "2025 describes two new incident-response tools, the Eviction Strategies Tool and Thorium",
      summary: "The 2025 review reports that CISA launched the Eviction Strategies Tool and the Thorium malware and forensic analysis platform in July 2025. Neither tool was found by text match in the 2024 review.",
      category: null,
      quotes: [
        sectionEvidence(
          "current",
          "In July, CISA launched the Eviction Strategies Tool to help defenders quickly contain and evict cyber adversaries.",
          "Innovating to Fuel the Mission",
        ),
        sectionEvidence(
          "current",
          "In July, CISA launched Thorium, an automated, scalable malware and forensic analysis platform that can integrate commercial, custom and open-source analysis tools",
          "Innovating to Fuel the Mission",
        ),
      ],
      terms: ["Eviction Strategies Tool", "Playbook-Next Generation", "COUN7ER", "Thorium"],
      question: "Do these tools change what CISA offers defenders after an intrusion, or package earlier services in a new form?",
      placeholder: false,
      classification: "substantive",
      topic: "Incident response tools",
      subtopic: "Adversary eviction and malware analysis",
      dimensions: ["capabilities"],
      previousAssessment: null,
      currentAssessment: "The 2025 review says the Eviction Strategies Tool helps defenders contain and evict cyber adversaries, and that Thorium is an automated malware and forensic analysis platform. Both launched in July 2025.",
      change: "Two named tools that were not found by text match in the 2024 review are described in 2025.",
      significance: "These are tools defenders can use directly, so a reader comparing CISA's services would look for them.",
      reviewerNote: "Searched the main content of the 2024 Year in Review page (https://www.cisa.gov/about/2024YIR, fetched Dec 16, 2026), case-insensitive, for eviction, Thorium, COUN7ER and playbook. No match for eviction, Thorium or COUN7ER; playbook matches only the AI Cybersecurity Collaboration Playbook and an IRPF Playbook, which are different products.",
      findingStatus: "reviewed",
    },
    {
      id: "added-3",
      block: "added",
      title: "2025 introduces an industry engagement platform",
      summary: "The 2025 review describes the Industry Engagement Platform, launched December 4, 2025, and reports 134 access requests approved in its first month. The platform was not found by text match in the 2024 review.",
      category: null,
      quotes: [
        sectionEvidence(
          "current",
          "To accelerate innovation, CISA introduced the Industry Engagement Platform.",
          "Innovating to Fuel the Mission",
        ),
        sectionEvidence(
          "current",
          "Launched on December 4, 2025, in its first month CISA approved 134 access requests.",
          "Innovating to Fuel the Mission",
        ),
      ],
      terms: ["Industry Engagement Platform"],
      question: "How does the Industry Engagement Platform relate to the industry partnerships described in the 2024 review?",
      placeholder: false,
      classification: "substantive",
      topic: "Industry engagement",
      subtopic: "Channel for industry solutions",
      dimensions: ["policy"],
      previousAssessment: null,
      currentAssessment: "The 2025 review says the Industry Engagement Platform gives industry a direct channel to share cybersecurity and infrastructure solutions with CISA, and reports first-month use.",
      change: "A named channel for industry that was not found by text match in the 2024 review is described in 2025.",
      significance: "It shows a new way for companies to reach CISA, but the review gives only first-month figures.",
      numericNote: "134 access requests approved, 113 organization profiles and 16 capability briefings, all in the platform's first month after its December 4, 2025 launch. A comparable 2024 figure was not found by text match.",
      reviewerNote: "Searched the main content of the 2024 Year in Review page (https://www.cisa.gov/about/2024YIR, fetched Dec 16, 2026), case-insensitive, for industry engagement and engagement platform. No match for engagement platform; industry engagement matches one phrase about engagement to mitigate PRC threats, not the platform. The 2024 review describes industry partnerships, for example through JCDC, which is a different program. The platform's own page (myservices.cisa.gov) was not fetched because it is a sign-in service.",
      findingStatus: "reviewed",
    },
    {
      id: "added-4",
      block: "added",
      title: "2025 adds a modernization section on CISA's own network and CDM dashboards",
      summary: "The 2025 review's modernization section describes CISANet, CISA's own segmented enterprise network, and reports that 54 agencies moved to a CDM Dashboard-as-a-Service model. Neither was found by text match in the 2024 review.",
      category: null,
      quotes: [
        sectionEvidence(
          "current",
          "Building on lessons learned from the 2020 SolarWinds campaign, CISA embarked on an initiative to build its own enterprise ecosystem, segmented from the rest of the federal government ecosystem.",
          "Modernizing to Scale Security and Shrink Costs",
        ),
        sectionEvidence(
          "current",
          "Through the Continuous Diagnostics and Mitigation Program, 54 agencies migrated to a Dashboard-as-a-Service model, lowering hosting costs and accelerating updates to federal end-users to improve their cyber posture awareness.",
          "Modernizing to Scale Security and Shrink Costs",
        ),
      ],
      terms: ["CISANet", "Continuous Diagnostics and Mitigation", "Dashboard-as-a-Service"],
      question: "Is the 2025 modernization account a new focus, or work that the 2024 review did not report?",
      placeholder: false,
      classification: "substantive",
      topic: "Modernization",
      subtopic: "Internal network and federal dashboards",
      dimensions: ["resilience", "economic"],
      previousAssessment: null,
      currentAssessment: "The 2025 review describes CISANet, built on lessons from the 2020 SolarWinds campaign, and a move by 54 agencies to a CDM Dashboard-as-a-Service model that it says lowers hosting costs.",
      change: "A cost and modernization account that was not found by text match in the 2024 review is described in 2025.",
      significance: "The 2025 review presents cost and efficiency as part of CISA's mission; a matching section was not found by text match in the 2024 review.",
      numericNote: "54 is the number of agencies that migrated to the CDM Dashboard-as-a-Service model; the review does not give the time window or the total number of CDM agencies. A comparable 2024 figure was not found by text match.",
      reviewerNote: "Searched the main content of the 2024 Year in Review page (https://www.cisa.gov/about/2024YIR, fetched Dec 16, 2026), case-insensitive, for CISANet, Continuous Diagnostics, CDM, dashboard, SolarWinds and moderniz. No match. The CDM program itself predates 2025 (the 2025 review links to its program page), so this finding records that the account is new to the report, not that the program is new.",
      findingStatus: "reviewed",
    },
    {
      id: "dropped-1",
      block: "dropped",
      title: "The pre-ransomware notification figures",
      summary: "The 2024 review reports 3,368 pre-ransomware notifications since the initiative began, 2,131 of them in 2024. Pre-ransomware notifications, and the word ransomware, were not found by text match in the 2025 review or on the CISA pages it links to.",
      category: null,
      quotes: [
        sectionEvidence(
          "previous",
          "These notifications warn entities of early-stage ransomware activity so they can prevent encryption and evict ransomware gangs from their networks.",
          "Cybersecurity",
        ),
        sectionEvidence(
          "previous",
          "CISA has conducted 3,368 Pre-Ransomware Notifications since the inception of the initiative 2 years ago, with 2,131 conducted this year as of November 2024.",
          "Cybersecurity",
        ),
      ],
      terms: ["Pre-Ransomware Notification Initiative", "PRNI"],
      question: "Did the pre-ransomware notification work continue in 2025 under another name or in a source not searched, and if not, why?",
      placeholder: false,
      classification: "substantive",
      topic: "Ransomware",
      subtopic: "Pre-ransomware notifications",
      dimensions: ["scale", "resilience"],
      previousAssessment: "The 2024 review describes the Pre-Ransomware Notification Initiative, which warns entities of early-stage ransomware activity, and reports 3,368 notifications since it began, 2,131 of them in 2024 as of November 2024.",
      currentAssessment: null,
      change: "Pre-ransomware notifications and a comparable figure were not found by text match in the 2025 review.",
      significance: "This is the only ransomware-specific measure in the 2024 review, and a reader comparing the two editions would look for it.",
      numericNote: "3,368 is a cumulative count since the initiative began about two years before the 2024 review. 2,131 is the 2024 count as of November 2024. A comparable 2025 figure was not found by text match.",
      reviewerNote: "Searched the main content of the 2025 Year in Review page (https://www.cisa.gov/about/2025YIR, fetched Dec 16, 2026), the 38 official cisa.gov pages linked from it and the 2025 release notice, all fetched Dec 16, 2026, case-insensitive, for: pre-ransomware, PRNI, ransomware and notification. No match on the 2025 page for any term. On linked pages, ransomware appears only in the Known Exploited Vulnerabilities Catalog field 'Known To Be Used in Ransomware Campaigns?', a topic menu, a cybersecurity performance goal, a tabletop exercise package description and a grant-program description; none mentions pre-ransomware notifications. Not found in the material reviewed. Linked pages were fetched live and may differ from their state at the February 11, 2026 release.",
      findingStatus: "reviewed",
    },
    {
      id: "dropped-2",
      block: "dropped",
      title: "The election-security mission section",
      summary: "The 2024 review opens its mission accounts with an Election Security section, including #Protect2024 and assessments for election stakeholders. A matching section, and the word election, were not found by text match in the 2025 review.",
      category: null,
      quotes: [
        sectionEvidence(
          "previous",
          "Since the designation of election infrastructure as critical infrastructure in 2017, CISA has proudly served as the lead federal government agency for the subsector.",
          "Election Security",
        ),
        sectionEvidence(
          "previous",
          "Since January 2023, CISA conducted over 700 cyber assessments and nearly 1300 physical security assessments for election stakeholders across the country.",
          "Election Security",
        ),
      ],
      terms: ["Election Security", "#Protect2024", "election infrastructure"],
      question: "Is CISA's election-security work reported somewhere other than the 2025 review, and if not, why is it not covered?",
      placeholder: false,
      classification: "substantive",
      topic: "Election security",
      subtopic: "Mission section and assessments",
      dimensions: ["framing", "scale"],
      previousAssessment: "The 2024 review describes CISA as the lead federal agency for the election infrastructure subsector and reports #Protect2024 products, regional election security advisors, more than 700 cyber and nearly 1,300 physical security assessments since January 2023, and weekly scanning for almost 1,000 election stakeholders.",
      currentAssessment: null,
      change: "An election-security section and election-security figures were not found by text match in the 2025 review. The 2024 election-specific exercise and training totals and the 2025 combined cyber and physical exercise count use unrelated scopes and are not compared as a change.",
      significance: "Election security is the first mission section in the 2024 review, so a reader would expect to find it or its successor in 2025.",
      numericNote: "Over 700 cyber assessments and nearly 1,300 physical security assessments are cumulative counts since January 2023, for election stakeholders. A comparable 2025 figure was not found by text match.",
      reviewerNote: "Searched the main content of the 2025 Year in Review page (https://www.cisa.gov/about/2025YIR, fetched Dec 16, 2026), the 38 official cisa.gov pages linked from it and the 2025 release notice, all fetched Dec 16, 2026, case-insensitive, for: election, Protect2024, vote, voting and ballot. No match on the 2025 page for any term. On linked pages, election appears only in an Election Security topic menu, a National Critical Functions note on ongoing efforts for Election Security, and a CISA Exercises description of tabletop scenarios for elections infrastructure; other matches are the word selection. No 2025 election-security figures were found. Not found in the material reviewed. Linked pages were fetched live and may differ from their state at the February 11, 2026 release.",
      findingStatus: "reviewed",
    },
    {
      id: "dropped-4",
      block: "dropped",
      title: "The Secure Our World awareness campaign",
      summary: "The 2024 review has a Secure Our World section on CISA's public cybersecurity awareness program and its second public service announcement. The campaign was not found by text match in the 2025 review or on the CISA pages it links to.",
      category: null,
      quotes: [
        sectionEvidence(
          "previous",
          "As part of CISA’s enduring cybersecurity awareness program that promotes four easy steps to stay safe online, CISA unveiled We Can Secure Our World in May 2024, its second Public Service Announcement (PSA) designed to educate and empower individuals to take proactive steps to keep them safe online.",
          "Secure Our World",
        ),
      ],
      terms: ["Secure Our World", "Public Service Announcement"],
      question: "Does the Secure Our World program continue under another name in 2025, and if not, why is it not covered?",
      placeholder: false,
      classification: "substantive",
      topic: "Secure Our World",
      subtopic: "Public awareness campaign",
      dimensions: ["policy"],
      previousAssessment: "The 2024 review describes Secure Our World as CISA's enduring cybersecurity awareness program, promoting four steps to stay safe online, with a second public service announcement in May 2024.",
      currentAssessment: null,
      change: "The Secure Our World program and a matching public-awareness account were not found by text match in the 2025 review.",
      significance: "This was CISA's main public-facing awareness program in the 2024 review, so a reader would look for its 2025 status.",
      reviewerNote: "Searched the main content of the 2025 Year in Review page (https://www.cisa.gov/about/2025YIR, fetched Dec 16, 2026), the 38 official cisa.gov pages linked from it and the 2025 release notice, all fetched Dec 16, 2026, case-insensitive, for: Secure Our World, public service announcement, PSA, awareness month, four easy steps, four simple steps and Joan the Phone. No match on the 2025 page for any term. On linked pages, PSA appears only as an abbreviation for Protective Security Advisors on the Find Help Locally page, which is a different subject. Not found in the material reviewed. Linked pages were fetched live and may differ from their state at the February 11, 2026 release.",
      findingStatus: "reviewed",
    },
  ],
  coverage: [
    { topic: "Report structure", previousPages: [], currentPages: [], result: "structural", reviewed: true, note: "Compared by HTML section headings. The 2024 review is organized by program-area headings and the 2025 review by mission-outcome headings. This heading shift is noted in the page summary rather than carried as a standalone finding." },
    { topic: "Vulnerability disclosure", previousPages: [], currentPages: [], result: "changed", itemId: "changed-2", reviewed: true, note: "The 2024 and 2025 figures use different measures and populations, so they are not read as a like-for-like change." },
    { topic: "Threat visibility", previousPages: [], currentPages: [], result: "structural", itemId: "changed-3", reviewed: true, note: "The 2025 review gives named EDR, CyberSentry and KEV accounts; a matching dedicated panel was not found by text match in the 2024 review." },
    { topic: "Malicious connections", previousPages: [], currentPages: [], result: "changed", itemId: "changed-4", reviewed: true, note: "The 2024 federal-agency protective-DNS figure and the 2025 federal-civilian and critical-infrastructure figures describe independent scopes and are not read as one figure becoming the other." },
    { topic: "Ransomware", subtopic: "Pre-ransomware notifications", previousPages: [], currentPages: [], result: "dropped", itemId: "dropped-1", reviewed: true, note: "Not found by text match on the 2025 page or its 38 linked cisa.gov pages (Dec 16, 2026). It is kept as a Dropped question rather than a statement that the work ended." },
    { topic: "Election security", subtopic: "Mission section and assessments", previousPages: [], currentPages: [], result: "dropped", itemId: "dropped-2", reviewed: true, note: "Not found by text match on the 2025 page; linked pages mention election security only in menus, a National Critical Functions note and an exercise-package description. The 2024 election-specific exercise totals and the 2025 combined exercise count use unrelated scopes and are not compared as a change." },
    { topic: "Exercises", subtopic: "Tabletop and training delivery", previousPages: [], currentPages: [], result: "not-applicable", reviewed: true, note: "The 2024 election-specific trainings and tabletop exercises (counted since January 2023) and the 2025 combined cyber and physical security exercises use unrelated scopes, so they are not compared as a change and no finding is published." },
    { topic: "Emergency communications", subtopic: "Priority telecommunications", previousPages: [], currentPages: [], result: "changed", itemId: "changed-7", reviewed: true, note: "Subscriber additions are not directly comparable with calls and new users." },
    { topic: "Secure by Design", previousPages: [], currentPages: [], result: "structural", itemId: "changed-8", reviewed: true, note: "The 2024 review gives Secure by Design its own section and pledge count; the 2025 review presents CPG 2.0 and software supply-chain guidance. Whether the pledge work continues is not stated in the 2025 review." },
    { topic: "Artificial intelligence", subtopic: "Report organization", previousPages: [], currentPages: [], result: "structural", itemId: "changed-9", reviewed: true, note: "A matching 2025 AI heading was not found by text match; the 2025 review mentions AI within its vulnerability-disclosure account." },
    { topic: "Community resilience", subtopic: "Training, education and preparedness", previousPages: [], currentPages: [], result: "structural", itemId: "changed-10", reviewed: true, note: "The 2024 regional-support account and the 2025 community, school and event accounts describe related work in different sections." },
    { topic: "CISA Goes Live", subtopic: "Public live events", previousPages: [], currentPages: [], result: "dropped", reviewed: true, note: "Coverage audit only, no standalone finding. The 2024 CISA Goes Live! section reports 12 CISA Live! events. Not found by text match on the 2025 page; linked pages show CISA Live! only as a menu item (Dec 16, 2026). Whether the series continued is not stated in the 2025 review." },
    { topic: "Secure Our World", subtopic: "Public awareness campaign", previousPages: [], currentPages: [], result: "dropped", itemId: "dropped-4", reviewed: true, note: "Not found by text match on the 2025 page or its 38 linked cisa.gov pages (Dec 16, 2026). Whether the program continues under another name is not stated in the 2025 review." },
    { topic: "Mitigating nation-state threats", subtopic: "Named actors and campaigns", previousPages: [], currentPages: [], result: "structural", itemId: "changed-11", reviewed: true, note: "Named countries, Volt Typhoon and Cyber Storm not found by text match on the 2025 page; 2025 describes Operation THUNDERSTRUCK. The 2025 review does not name the actors it describes." },
    { topic: "Forging global alliances", subtopic: "International partnerships", previousPages: [], currentPages: [], result: "structural", itemId: "changed-12", reviewed: true, note: "2024 engagement counts and 2025 joint-product counts measure different things; the strategic plan and Critical Five were not found by text match in 2025." },
    { topic: "Unmanned aircraft systems", subtopic: "Facility protection guidance", previousPages: [], currentPages: [], result: "added", itemId: "added-1", reviewed: true, note: "From the 2025 Innovating to Fuel the Mission section. Not found by text match in the 2024 page; 2024 linked pages not searched." },
    { topic: "Incident response tools", subtopic: "Adversary eviction and malware analysis", previousPages: [], currentPages: [], result: "added", itemId: "added-2", reviewed: true, note: "From the 2025 Innovating to Fuel the Mission section. Eviction Strategies Tool and Thorium not found by text match in the 2024 page." },
    { topic: "Industry engagement", subtopic: "Channel for industry solutions", previousPages: [], currentPages: [], result: "added", itemId: "added-3", reviewed: true, note: "From the 2025 Innovating to Fuel the Mission section. The 2025 review does not say how the platform relates to 2024 industry partnerships such as JCDC." },
    { topic: "Modernization", subtopic: "Internal network and federal dashboards", previousPages: [], currentPages: [], result: "added", itemId: "added-4", reviewed: true, note: "From the 2025 Modernizing to Scale Security and Shrink Costs section. The CDM program predates 2025; the account is new to the report." },
    { topic: "Target Rich, Cyber Poor Outreach", subtopic: "Water, K-12 education and healthcare outreach", previousPages: [], currentPages: [], result: "not-found", reviewed: true, note: "2024 top-level section on outreach to Water and Wastewater Systems, the K-12 community and Healthcare and Public Health. Added to the audit after QA (Dec 19, 2026). The section heading was not found by text match in the 2025 page (fetched Dec 19, 2026); the 2025 page does mention K-12 education (Protecting K-12 Education, SchoolSafety.gov) and water and wastewater sectors. The 2025 accounts are not presented as a continuation of the 2024 section, so this row stays not found." },
    { topic: "Reducing Risk Together", subtopic: "Resilience planning, risk analysis and supply chains", previousPages: [], currentPages: [], result: "not-found", reviewed: true, note: "2024 top-level section on planning for resilience, risk-informed decisions and partnering with industry on supply chains. Added to the audit after QA (Dec 19, 2026). The section heading was not found by text match in the 2025 page (fetched Dec 19, 2026); the 2025 page does mention supply chains, including information and communications technology supply chains. The 2025 accounts are not presented as a continuation of the 2024 section, so this row stays not found." },
    { topic: "CIRCIA", subtopic: "Cyber incident reporting rulemaking", previousPages: [], currentPages: [], result: "not-found", reviewed: true, note: "2024 subsection on the CIRCIA Notice of Proposed Rulemaking published April 4, 2024. Added to the audit after QA (Dec 19, 2026). CIRCIA, its full name and incident reporting were not found by text match in the 2025 page (fetched Dec 19, 2026); incident reporting appears on the 38 linked cisa.gov pages only in CPG 2.0 practices (Dec 16, 2026). The row stays not found rather than dropped." },
  ],
  stated: [
    {
      id: "impacts-1",
      kind: "impact",
      title: "Emergency directives can reach patching or disconnection targets",
      quote: sectionEvidence(
        "current",
        "In response, CISA issued Emergency Directive 25-03, which required federal agencies to identify, analyze, and mitigate potential compromises immediately. As a result, 93% of more than 7,000 in-scope devices across 53 federal agencies were patched or disconnected within 54 days.",
        "Real World Response: Ready When You Need Us",
      ),
      reading: {
        text: "Strong compliance on a concrete deadline, with a visible tail left unexplained. Patching or disconnecting 93% of more than 7,000 in-scope devices across 53 federal agencies in 54 days shows CISA's Emergency Directive authority can drive rapid federal remediation at scale. Still, the report does not say what happened to the remaining in-scope devices or how many were patched versus disconnected — details that matter for judging residual risk.",
        approved: true,
        approvedBy: "Team",
        approvedOn: "2026-12-20",
      },
      placeholder: false,
    },
    {
      id: "impacts-2",
      kind: "impact",
      title: "Community resilience",
      quote: sectionEvidence(
        "current",
        "CISA delivered 1,057 counter-improvised explosive device and risk mitigation training courses to more than 25,000 participants",
        "Securing America",
      ),
      reading: {
        text: "From broad mission language to concrete field output. In 2024, CISA described regional support in general terms (\"understand and address unique risks inherent to different areas of the country\"). In 2025, it shifts to countable delivery: 1,057 counter-IED and risk-mitigation courses for more than 25,000 participants, plus named school-safety and World Cup preparations. Whether field activity grew or was simply reported differently, CISA is now choosing to show tangible operational output rather than broad intent.",
        approved: true,
        approvedBy: "Team",
        approvedOn: "2026-12-20",
      },
      placeholder: false,
    },
    {
      id: "impacts-3",
      kind: "impact",
      title: "Nation-state threats",
      quote: sectionEvidence(
        "current",
        "CISA led efforts to reduce risks of disruption and espionage to U.S. government networks during Operation THUNDERSTRUCK, a global nation-state adversary campaign targeting Cisco ASA devices.",
        "Real World Response: Ready When You Need Us",
      ),
      reading: {
        text: "From naming adversaries to showing an operational response. The 2024 edition named China, Russia, North Korea, and Iran as persistent threats; the 2025 edition drops the named-country roll call and leads instead with an operation it ran — Operation THUNDERSTRUCK and Emergency Directive 25-03 (patching or disconnecting 93% of 7,000+ in-scope federal devices across 53 agencies within 54 days). That reframes the story around executed defense, though readers lose the year-over-year country scorecard.",
        approved: true,
        approvedBy: "Team",
        approvedOn: "2026-12-20",
      },
      placeholder: false,
    },
    {
      id: "impacts-4",
      kind: "risk",
      title: "Election security",
      quote: sectionEvidence(
        "previous",
        "Since January 2023, CISA conducted over 700 cyber assessments and nearly 1300 physical security assessments for election stakeholders across the country.",
        "Election Security",
      ),
      reading: {
        text: "The most conspicuous omission between the two editions. Election Security opened the 2024 mission sections (700+ cyber and nearly 1,300 physical assessments since January 2023), yet neither the section nor the word \"election\" appears on the 2025 page. Even in an off-year after the 2024 presidential cycle, leaving out any continuity update means readers cannot tell from the flagship review what CISA's baseline election-infrastructure posture looks like heading into 2026.",
        approved: true,
        approvedBy: "Team",
        approvedOn: "2026-12-20",
      },
      placeholder: false,
    },
    {
      id: "impacts-5",
      kind: "risk",
      title: "Ransomware",
      quote: sectionEvidence(
        "previous",
        "CISA has conducted 3,368 Pre-Ransomware Notifications since the inception of the initiative 2 years ago, with 2,131 conducted this year as of November 2024.",
        "Cybersecurity",
      ),
      reading: {
        text: "A key early-warning metric disappears without replacement. In 2024, CISA highlighted 3,368 cumulative Pre-Ransomware Notifications (2,131 in 2024 alone) as its headline ransomware figure. In 2025, neither the initiative nor the word \"ransomware\" appears on the main page or its linked CISA pages, leaving a blind spot on one of the highest-impact threats to U.S. organizations.",
        approved: true,
        approvedBy: "Team",
        approvedOn: "2026-12-20",
      },
      placeholder: false,
    },
  ],
  reviewStatus: "reviewed",
};

// The National Cybersecurity Strategy 2023 to the March 2026 Cyber Strategy comparison (roadmap V1-4 / M2-4),
// built with the comparative analysis protocol in AGENTS.md from a draft source analysis. Every quote below
// was checked against the official PDFs: the 2023 edition (39 PDF pages) and the 2026 edition (7 PDF pages).
// Page numbers are PDF page numbers. In the 2023 PDF the printed page is the PDF page minus 4.
// The 2026 PDF p. 2, the signed introductory letter, is an image with no text layer; its quotes were checked by eye.
// Draft: pending human review. No Our Take is drafted.
const ncsDraftPage: ChangePage = {
  editionId: "national-cyber-strategy-2026",
  themes: ["federal-cyber-policy", "critical-infrastructure", "artificial-intelligence", "ransomware"],
  summary: null,
  topChanges: [
    {
      kind: "changed",
      title: "Regulation moves from mandatory requirements to streamlining",
      text:
        "The 2023 strategy says the lack of mandatory requirements has resulted in inadequate and inconsistent outcomes.\nThe 2026 strategy says it will remove burdensome, ineffective regulations and streamline cyber regulations to reduce compliance burdens.",
      anchor: "changed-1",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Offensive cyber operations and private-sector disruption",
      text:
        "The 2023 strategy describes defending forward and nonprofit hubs for operational collaboration.\nThe 2026 strategy calls for the full suite of defensive and offensive cyber operations and incentives to unleash the private sector to identify and disrupt adversary networks.",
      anchor: "changed-3",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Artificial intelligence takes on an operational role",
      text:
        "The 2023 strategy treats artificial intelligence as a source of complexity and risk and as a research area.\nThe 2026 strategy calls for AI-powered defense, agentic AI and securing the AI technology stack, including data centers.",
      anchor: "changed-4",
      placeholder: false,
    },
  ],
  changes: [
    {
      id: "changed-1",
      block: "changed",
      title: "Critical infrastructure regulation shifts from mandatory sector requirements to removing and streamlining regulations",
      summary:
        "The 2023 strategy says the lack of mandatory requirements has led to inadequate and inconsistent outcomes, and says the Administration will work with Congress to close gaps in statutory authorities.\nThe 2026 strategy says it will remove burdensome, ineffective regulations and streamline cyber regulations to reduce compliance burdens.",
      category: null,
      quotes: [
        evidence("previous", "While voluntary approaches to critical infrastructure cybersecurity have produced meaningful improvements, the lack of mandatory requirements has resulted in inadequate and inconsistent outcomes.", 12),
        evidence("previous", "Where Federal departments and agencies have gaps in statutory authorities to implement minimum cybersecurity requirements or mitigate related market failures, the Administration will work with Congress to close them.", 12),
        evidence("current", "We will remove burdensome, ineffective regulations so that our industry partners innovate quickly in emerging technologies.", 4),
        evidence("current", "Cyber defense should not be reduced to a costly checklist that delays preparedness, action, and response. We will streamline cyber regulations to reduce compliance burdens, address liability, and better align regulators and industry globally.", 5),
      ],
      terms: [],
      question:
        "Will follow-on policy vehicles roll back existing sector-specific cybersecurity mandates (such as TSA pipeline, rail and aviation or EPA water rules), or focus mainly on harmonizing overlapping compliance checklists?",
      placeholder: false,
      classification: "substantive",
      topic: "Critical infrastructure regulation and harmonization",
      dimensions: ["framing","policy"],
      previousAssessment:
        "The 2023 strategy concludes that voluntary approaches have been insufficient and commits to cybersecurity regulations across critical infrastructure sectors, seeking new statutory authorities from Congress where gaps exist, while also calling for rules to be harmonized to reduce duplication.",
      currentAssessment:
        "The 2026 strategy frames regulation primarily as a compliance burden to cut and streamline. New mandatory sector rules or new statutory regulatory authorities are not mentioned in the quoted passages.",
      change:
        "The 2023 strategy calls for mandatory requirements and, where needed, new statutory authorities. The 2026 strategy says it will remove burdensome, ineffective regulations and streamline cyber regulations to reduce compliance burdens.",
      significance:
        "Regulation of critical infrastructure is one of the central policy choices in both strategies, and the two editions frame it in opposite directions.",
      reviewerNote:
        "Mandatory requirements and new statutory authorities are discussed on 2023 PDF p. 12 (printed p. 8). The 2026 regulatory passages are on PDF pp. 4 and 5, under Moving Forward and Pillar 2, Promote Common Sense Regulation.",
      findingStatus: "draft",
    },
    {
      id: "changed-2",
      block: "changed",
      title: "Responsibility and software liability shift from rebalancing responsibility and vendor-liability legislation to individual practical steps and regulatory streamlining",
      summary:
        "The 2023 strategy says collective cyber resilience cannot rely on the constant vigilance of the smallest organizations and individual citizens, and calls for legislation establishing liability for software products and services.\nThe 2026 strategy says every American should take practical steps to protect themselves and their families, and mentions liability once, as something to address while streamlining cyber regulations.",
      category: null,
      quotes: [
        evidence("previous", "Our collective cyber resilience cannot rely on the constant vigilance of our smallest organizations and individual citizens.", 8),
        evidence("previous", "The Administration will work with Congress and the private sector to develop legislation establishing liability for software products and services. Any such legislation should prevent manufacturers and software publishers with market power from fully disclaiming liability by contract, and establish higher standards of care for software in specific high-risk scenarios.", 25),
        evidence("current", "Every American should take practical steps to protect themselves and their families in cyberspace, but America’s citizens do not stand alone.", 3),
        evidence("current", "We will streamline cyber regulations to reduce compliance burdens, address liability, and better align regulators and industry globally.", 5),
      ],
      terms: [],
      question:
        "Does \"address liability\" in Pillar 2 mean limiting corporate cyber liability (for example for incident sharing or defensive disruption) rather than expanding software-vendor liability as the 2023 strategy proposed?",
      placeholder: false,
      classification: "substantive",
      topic: "Responsibility allocation and software liability",
      dimensions: ["framing","policy"],
      previousAssessment:
        "The 2023 strategy makes rebalancing responsibility away from individuals and small organizations one of two fundamental shifts, and calls for Congressional legislation shifting liability onto software makers, with an adaptable safe harbor.",
      currentAssessment:
        "The 2026 strategy expects citizens to take practical self-protection steps alongside government action, and mentions \"address liability\" once, in the context of streamlining regulations.",
      change:
        "Software liability legislation, a safe harbor and a duty of care are not found by text match in the 2026 strategy. The 2026 strategy places practical steps with individuals and mentions liability only within regulatory streamlining.",
      significance:
        "Who bears responsibility for insecure software and cyber risk is a core question for software makers, businesses and individuals.",
      reviewerNote:
        "Absence check for software liability legislation, a safe harbor and a duty of care: searched all 7 PDF pages of the 2026 strategy for software liability, safe harbor, duty of care, disclaim liability, shift liability and rebalance, including the image-only p. 2 letter, which was checked by eye. Not found by text match.",
      findingStatus: "draft",
    },
    {
      id: "changed-3",
      block: "changed",
      title: "Offensive cyber operations and private-sector disruption go beyond \"defending forward\" and nonprofit collaboration hubs",
      summary:
        "The 2023 strategy describes the Department of Defense's approach of defending forward and encourages private-sector partners to organize through nonprofit hubs for operational collaboration with the Federal Government.\nThe 2026 strategy calls for the full suite of defensive and offensive cyber operations and for incentives to unleash the private sector to identify and disrupt adversary networks, and its introductory letter refers to offensive and defensive missions.",
      category: null,
      quotes: [
        evidence("previous", "The Department of Defense’s strategic approach of defending forward has helped generate insights on threat actors, identify and expose malware, and disrupt malicious activity before it could affect its intended targets.", 18),
        evidence("previous", "Private sector partners are encouraged to come together and organize their efforts through one or more nonprofit organizations that can serve as hubs for operational collaboration with the Federal Government, such as the National Cyber-Forensics and Training Alliance (NCFTA).", 19),
        letterImage("current", "It calls for unprecedented coordination across government and the private sector to invest in the best technologies and continue world-class innovation, and to make the most of America's cyber capabilities for both offensive and defensive missions.", 2, "From the signed introductory letter on p. 2 of the 2026 PDF, which is an image with no text layer. Checked by eye on the rendered page."),
        evidence("current", "We will not confine our responses to the “cyber” realm.", 4),
        evidence("current", "We will deploy the full suite of U.S. government defensive and offensive cyber operations. We will unleash the private sector by creating incentives to identify and disrupt adversary networks and scale our national capabilities.", 4),
      ],
      terms: [],
      question:
        "What legal authorities or guardrails will follow-on policy vehicles set for private-sector incentives to \"identify and disrupt adversary networks\"?",
      placeholder: false,
      classification: "substantive",
      topic: "Offensive cyber, non-cyber response and private-sector disruption",
      dimensions: ["capabilities","policy"],
      previousAssessment:
        "The 2023 strategy emphasizes law enforcement disruption and the Department of Defense's \"defending forward\" approach, with private-sector operational collaboration channeled through nonprofit hubs such as the NCFTA that work with Federal agencies.",
      currentAssessment:
        "The 2026 strategy highlights offensive cyber operations, says it will not confine responses to the \"cyber\" realm, and says it will create incentives to unleash the private sector to identify and disrupt adversary networks. The introductory letter on p. 2 refers to offensive and defensive missions.",
      change:
        "The 2023 strategy describes disruption through defending forward and nonprofit collaboration hubs. The 2026 strategy names offensive cyber operations directly and proposes incentives for private-sector disruption of adversary networks.",
      significance:
        "The role of offensive operations and of private companies in disrupting adversaries affects legal authorities, industry risk and allied expectations.",
      reviewerNote:
        "The p. 2 quote is from the image-only introductory letter and was checked by eye on the rendered page. The other 2026 quotes are on PDF p. 4, under Moving Forward and Pillar 1, Shape Adversary Behavior.",
      findingStatus: "draft",
    },
    {
      id: "changed-4",
      block: "changed",
      title: "Artificial intelligence moves from an emerging risk and research topic to AI-powered defense, agentic AI and AI-stack security",
      summary:
        "The 2023 strategy describes artificial intelligence systems as heightening complexity and risk, and lists artificial intelligence among areas for federal cybersecurity research and development.\nThe 2026 strategy says it will adopt AI-powered cybersecurity solutions, secure the AI technology stack including data centers, and rapidly adopt and promote agentic AI for network defense and disruption.",
      category: null,
      quotes: [
        evidence("previous", "The widespread introduction of artificial intelligence systems—which can act in ways unexpected to even their own creators—is heightening the complexity and risk associated with many of our most important technological systems.", 6),
        evidence("previous", "Departments and agencies will direct RD&D projects to advance cybersecurity and resilience in areas such as artificial intelligence, operational technologies and industrial control systems, cloud infrastructure, telecommunications, encryption, system transparency, and data analytics used in critical infrastructure.", 28),
        evidence("current", "We will work to adopt AI-powered cybersecurity solutions to defend federal networks and deter intrusions at scale.", 5),
        evidence("current", "And we will secure the AI technology stack—including our data centers—and promote innovation in AI security. We will swiftly implement AI-enabled cyber tools to detect, divert, and deceive threat actors. We will rapidly adopt and promote agentic AI in ways that securely scale network defense and disruption.", 6),
      ],
      terms: [],
      question:
        "How will agencies put \"agentic AI\" to work for network defense and disruption, and govern it, while managing the unexpected-behavior risks flagged in 2023?",
      placeholder: false,
      classification: "substantive",
      topic: "Artificial intelligence and agentic AI",
      dimensions: ["capabilities","framing"],
      previousAssessment:
        "The 2023 strategy treats artificial intelligence primarily as a driver of system complexity and risk, and as one area of federal cybersecurity research, development and demonstration.",
      currentAssessment:
        "The 2026 strategy makes AI part of federal network defense, disruption and AI-stack security, and names generative AI and agentic AI.",
      change:
        "The 2023 strategy discusses AI as a risk and a research area. The 2026 strategy commits to AI-powered defense, AI-enabled disruption tools, agentic AI and securing the AI technology stack.",
      significance:
        "AI is the thread that runs through the cyber threat picture, and the 2026 strategy gives it an operational role that the 2023 strategy does not describe.",
      reviewerNote:
        "The 2023 passages are on PDF p. 6 (printed p. 2) and PDF p. 28 (printed p. 24). The 2026 passages are on PDF p. 5 (Pillar 3) and PDF p. 6 (Pillar 5).",
      findingStatus: "draft",
    },
    {
      id: "changed-5",
      block: "changed",
      title: "Cryptocurrency and blockchain move from an illicit-finance concern to a technology whose security the strategy supports",
      summary:
        "The 2023 strategy describes targeting illicit cryptocurrency exchanges and supporting international AML/CFT standards to mitigate the use of cryptocurrencies for illicit activities.\nThe 2026 strategy says it will build secure technologies and supply chains that protect user privacy, including supporting the security of cryptocurrencies and blockchain technologies.",
      category: null,
      quotes: [
        evidence("previous", "Our approach will also include targeting the illicit cryptocurrency exchanges on which ransomware operators rely and improving international implementation of standards for combatting virtual asset illicit finance.", 21),
        evidence("previous", "Over the long term, the United States will support implementation of international AML/CFT standards globally to mitigate the use of cryptocurrencies for illicit activities that undermine our national interest as part of our efforts to implement EO 14067, “Ensuring Responsible Development of Digital Assets.”", 22),
        evidence("current", "We will build secure technologies and supply chains that protect user privacy from design to deployment, including supporting the security of cryptocurrencies and blockchain technologies.", 6),
      ],
      terms: [],
      question:
        "Does the 2026 framing signal a shift in federal priority from AML/CFT enforcement on digital assets toward securing cryptocurrency and blockchain infrastructure, or do illicit-finance efforts continue in separate Treasury or Justice Department work?",
      placeholder: false,
      classification: "substantive",
      topic: "Cryptocurrency and blockchain",
      dimensions: ["framing","policy"],
      previousAssessment:
        "The 2023 strategy discusses cryptocurrency in the context of ransomware payments, illicit exchanges, and AML/CFT and related controls under EO 14067.",
      currentAssessment:
        "The 2026 strategy places cryptocurrencies and blockchain under Pillar 5 as technologies whose security the United States will support.",
      change:
        "The 2023 strategy frames cryptocurrency around illicit finance. The 2026 strategy frames it around security and privacy. The terms AML, CFT, KYC, know-your-customer, virtual currency and virtual asset are not found by text match in the 2026 strategy.",
      significance:
        "Readers in finance, law enforcement and the cryptocurrency industry would look for how each strategy treats digital assets.",
      reviewerNote:
        "Absence check: searched all 7 PDF pages of the 2026 strategy for AML, CFT, KYC, know-your-customer, virtual currency and virtual asset, including the image-only p. 2 letter, which was checked by eye. Not found by text match.",
      findingStatus: "draft",
    },
    {
      id: "changed-6",
      block: "changed",
      title: "International strategy moves from multilateral coalitions, UN norms and human rights to \"America first\" in cyberspace and fair cost-sharing with allies",
      summary:
        "The 2023 strategy says the Internet must remain open, free, global, interoperable, reliable and secure, anchored in values that respect human rights, and describes UN processes that developed peacetime norms.\nThe 2026 strategy says it supports the National Security Strategy by putting America first in cyberspace, and says the distribution of cost and responsibility must be fair across the U.S. and allies.",
      category: null,
      quotes: [
        evidence("previous", "We must ensure the Internet remains open, free, global, interoperable, reliable, and secure—anchored in universal values that respect human rights and fundamental freedoms.", 3),
        evidence("previous", "We have used multilateral processes such as the United Nations (UN) Group of Governmental Experts and Open-Ended Working Group to develop a framework that includes a set of peacetime norms and confidence-building measures, which all UN member states have affirmed in the UN General Assembly.", 33),
        evidence("current", "This strategy is a continuation of President Trump’s actions, and directly supports the National Security Strategy by putting America first in cyberspace.", 3),
        evidence("current", "Defending cyberspace and safeguarding freedom is a collective effort—the distribution of cost and responsibility must be fair across the U.S. and allies who share our democratic values.", 5),
      ],
      terms: [],
      question:
        "Will U.S. cyber diplomacy continue participating in existing multilateral coalitions (such as NATO cyber defense, the Quad or UN cyber processes) under a stricter allied cost-sharing standard, or shift primarily to bilateral arrangements?",
      placeholder: false,
      classification: "substantive",
      topic: "International coalitions, norms, partner capacity and human rights",
      dimensions: ["framing","policy"],
      previousAssessment:
        "The 2023 strategy devotes Pillar 5 to multilateral coalitions, partner capacity-building and an Internet anchored in human rights and fundamental freedoms.",
      currentAssessment:
        "The 2026 strategy frames cyber policy as putting America first in cyberspace and emphasizes fair distribution of cost and responsibility with allies.",
      change:
        "The 2026 strategy has no standalone international pillar. Named multilateral bodies and the term human rights are not found by text match in the 2026 strategy.",
      significance:
        "Allies, partners and international organizations are named throughout the 2023 strategy, so readers may look for them in the 2026 strategy.",
      reviewerNote:
        "Absence check: searched all 7 PDF pages of the 2026 strategy for United Nations, UN, NATO, DFI, Declaration for the Future, Freedom Online, Budapest, Quad, IPEF, APEP, AUKUS, TTC, Christchurch and human rights, including the image-only p. 2 letter, which was checked by eye. Not found by text match.",
      findingStatus: "draft",
    },
    {
      id: "changed-7",
      block: "changed",
      title: "Technology supply chains move from development at home or with allies to moving away from adversary vendors toward U.S. technologies",
      summary:
        "The 2023 strategy says critical inputs, components and systems must increasingly be developed at home or in close coordination with allies and partners.\nThe 2026 strategy says the United States must move away from adversary vendors and products, promoting and employing U.S. technologies.",
      category: null,
      quotes: [
        evidence("previous", "Critical inputs, components, and systems must increasingly be developed at home or in close coordination with allies and partners who share our vision of an open, free, global, interoperable, reliable, and secure Internet.", 36),
        evidence("current", "We must move away from adversary vendors and products, promoting and employing U.S. technologies.", 5),
      ],
      terms: [],
      question:
        "How will follow-on supply-chain rules balance \"employing U.S. technologies\" against sourcing from allied vendors in sectors such as telecom and critical-infrastructure operational technology?",
      placeholder: false,
      classification: "substantive",
      topic: "ICT/OT supply chains and vendor sourcing",
      dimensions: ["framing","geography"],
      previousAssessment:
        "The 2023 strategy calls for critical inputs, components and systems to be developed at home or in close coordination with allies and partners.",
      currentAssessment:
        "The 2026 strategy emphasizes moving away from adversary vendors and products toward U.S. technologies.",
      change:
        "The 2023 passage pairs domestic development with allies and partners. The 2026 passage pairs moving away from adversary vendors with employing U.S. technologies.",
      significance:
        "Supply-chain sourcing affects telecom, critical infrastructure operators and allied technology suppliers.",
      reviewerNote:
        "The 2023 passage is in Objective 5.5 on PDF p. 36 (printed p. 32). The 2026 passage is in Pillar 4 on PDF p. 5.",
      findingStatus: "draft",
    },
    {
      id: "changed-8",
      block: "changed",
      title: "Federal procurement moves from False Claims Act enforcement to competitive procurement and removing barriers to entry",
      summary:
        "The 2023 strategy describes the Civil Cyber-Fraud Initiative, which uses False Claims Act authorities against grantees and contractors who fail to meet cybersecurity obligations.\nThe 2026 strategy says it will modernize and create competitive procurement processes and remove barriers to entry so the government can buy and use the best technology.",
      category: null,
      quotes: [
        evidence("previous", "The Civil Cyber-Fraud Initiative (CCFI) uses DOJ authorities under the False Claims Act to pursue civil actions against government grantees and contractors who fail to meet cybersecurity obligations.", 26),
        evidence("current", "Working across the government to modernize and create competitive procurement processes, we will remove barriers to entry so that the government can buy and use the best technology.", 5),
      ],
      terms: [],
      question:
        "Will removing procurement barriers to entry ease existing federal cybersecurity contracting requirements, or run alongside continued False Claims Act enforcement?",
      placeholder: false,
      classification: "substantive",
      topic: "Federal procurement and accountability",
      dimensions: ["policy"],
      previousAssessment:
        "The 2023 strategy uses federal contracting as an accountability lever, highlighting the Civil Cyber-Fraud Initiative under the False Claims Act.",
      currentAssessment:
        "The 2026 strategy focuses procurement on competition and removing barriers to entry.",
      change:
        "The terms False Claims, Civil Cyber-Fraud and CCFI are not found by text match in the 2026 strategy, which describes competitive procurement and removing barriers to entry.",
      significance:
        "Federal contractors and technology vendors are directly affected by how procurement rules and enforcement are framed.",
      reviewerNote:
        "Absence check: searched all 7 PDF pages of the 2026 strategy for False Claims, Civil Cyber-Fraud and CCFI, including the image-only p. 2 letter, which was checked by eye. Not found by text match.",
      findingStatus: "draft",
    },
    {
      id: "changed-9",
      block: "changed",
      title: "Cyber workforce becomes a standalone pillar and names vocational and technical schools and venture capital",
      summary:
        "The 2023 strategy addresses the cyber workforce under Objective 4.6 and says addressing systemic inequities and barriers that inhibit diversity in the cyber workforce is both a moral necessity and a strategic imperative.\nThe 2026 strategy makes talent and capacity its sixth pillar and describes a pragmatic, accessible pipeline drawing on academia, vocational and technical schools, corporations and venture capital opportunities.",
      category: null,
      quotes: [
        evidence("previous", "Women, people of color, first-generation professionals and immigrants, individuals with disabilities, and LGBTQI+ individuals are among the communities which are underrepresented in the field. Addressing systemic inequities and overcoming barriers that inhibit diversity in the cyber workforce is both a moral necessity and a strategic imperative.", 31),
        evidence("current", "It must be pragmatic and accessible—reconciling and taking advantage of existing avenues within academia, vocational and technical schools, corporations, and venture capital opportunities—to educate and train our existing cyber workforce across industries and occupations, and to recruit the next generation to design and deploy exquisite cyber technologies and solutions.", 6),
      ],
      terms: [],
      question:
        "What role is envisioned for \"venture capital opportunities\" and vocational and technical schools in building the public and private cyber workforce?",
      placeholder: false,
      classification: "substantive",
      topic: "Cyber workforce and talent pipeline",
      dimensions: ["framing","policy"],
      previousAssessment:
        "The 2023 strategy places the workforce as Objective 4.6 under Pillar 4 and emphasizes diversity and underrepresented communities.",
      currentAssessment:
        "The 2026 strategy makes the workforce standalone Pillar 6, Build Talent and Capacity, and names academia, vocational and technical schools, corporations and venture capital opportunities.",
      change:
        "The workforce moves from an objective under Pillar 4 to a standalone pillar. Terms such as diversity, equity, underrepresented, women and people of color are not found by text match in the 2026 strategy.",
      significance:
        "Workforce policy affects students, training providers, employers and federal hiring.",
      numericNote:
        "No figure is compared here. The numbers in the title and text, such as 4.6 and 6, are objective and pillar numbers, not quantities.",
      reviewerNote:
        "Absence check: searched all 7 PDF pages of the 2026 strategy for diversity, diversify, equitable, equity, inclusive, underrepresented, women, people of color, LGBTQI and disabilities, including the image-only p. 2 letter, which was checked by eye. Not found by text match.",
      findingStatus: "draft",
    },
    {
      id: "changed-10",
      block: "changed",
      title: "State, local, Tribal and territorial role is described as a complement to, not a substitute for, national efforts",
      summary:
        "The 2023 strategy says federal incident response must be coordinated and tightly integrated with private sector and State, local, Tribal, and territorial partners.\nThe 2026 strategy says it will galvanize the role of state, local, Tribal, and territorial authorities as a complement to, not a substitute for, national cybersecurity efforts.",
      category: null,
      quotes: [
        evidence("previous", "When incidents occur, Federal response efforts must be coordinated and tightly integrated with private sector and State, local, Tribal, and territorial (SLTT) partners.", 11),
        evidence("current", "We will galvanize the role of state, local, Tribal, and territorial authorities as a complement to—not a substitute for—our national cybersecurity efforts.", 5),
      ],
      terms: [],
      question:
        "Does the \"complement, not a substitute\" framing point to federal action on differing state cyber and data regulations, or to changes in federal cybersecurity support for state, local, Tribal and territorial governments?",
      placeholder: false,
      classification: "substantive",
      topic: "State, local, Tribal and territorial (SLTT) role",
      dimensions: ["framing","policy"],
      previousAssessment:
        "The 2023 strategy integrates state, local, Tribal and territorial governments across collaborative defense, incident response, grants and other efforts.",
      currentAssessment:
        "The 2026 strategy addresses state, local, Tribal and territorial authorities in one sentence under Pillar 4, describing their role as a complement to, not a substitute for, national efforts.",
      change:
        "The 2023 strategy describes tight integration with these partners. The 2026 strategy describes their role relative to national efforts as a complement, not a substitute.",
      significance:
        "State, local, Tribal and territorial governments share responsibility for public services and critical infrastructure.",
      reviewerNote:
        "The 2023 passage is on PDF p. 11 (printed p. 7). The 2026 sentence is in Pillar 4 on PDF p. 5.",
      findingStatus: "draft",
    },
    {
      id: "changed-11",
      block: "changed",
      title: "Named threat actors move from China, Russia and others to unnamed adversaries, with Iran, Nicolas Maduro and online scammers named in operational examples",
      summary:
        "The 2023 strategy profiles the People's Republic of China as the broadest, most active and most persistent threat, and describes Russia as a persistent cyber threat.\nThe 2026 strategy refers to adversaries and cybercriminals, and names Iran, Nicolas Maduro and online scammers in a passage describing U.S. operations.",
      category: null,
      quotes: [
        evidence("previous", "The People’s Republic of China (PRC) now presents the broadest, most active, and most persistent threat to both government and private sector networks and is the only country with both the intent to reshape the international order and, increasingly, the economic, diplomatic, military, and technological power to do so.", 7),
        evidence("previous", "Russia remains a persistent cyber threat as it refines its cyber espionage, attack, influence, and disinformation capabilities to coerce sovereign countries, harbor transnational criminal actors, weaken U.S. alliances and partnerships, and subvert the rules-based international system.", 7),
        evidence("current", "Adversaries and cybercriminals exploit cyberspace to advance authoritarianism, suppress democracy, and undermine our national and economic security.", 3),
      ],
      terms: [],
      question:
        "Does not naming China, Russia and North Korea reflect a choice in a short public strategy, or will country-specific threat priorities appear in follow-on policy vehicles?",
      placeholder: false,
      classification: "substantive",
      topic: "Named state and criminal threat actors",
      dimensions: ["actor-intent","framing"],
      previousAssessment:
        "The 2023 strategy names and profiles the PRC, Russia, Iran, the DPRK and criminal ransomware syndicates.",
      currentAssessment:
        "The 2026 strategy refers to adversaries and cybercriminals and to lawless foreign hacking companies. In a passage on PDF p. 3 describing U.S. operations (quoted under added-4), it names online scammers, Iran and Nicolas Maduro.",
      change:
        "China, PRC, Russia, North Korea, DPRK and ransomware are not found by text match in the 2026 strategy.",
      significance:
        "Country-specific threat descriptions help readers see which actors a strategy prioritizes.",
      numericNote:
        "The only figure in this finding is the 2026 strategy's statement that $15 billion of stolen money was seized from online scammers. It is quoted as the strategy's own claim and is not compared with any 2023 figure. Unit: US dollars. Denominator: none stated. Window: not stated.",
      reviewerNote:
        "Absence check: searched all 7 PDF pages of the 2026 strategy for China, PRC, Beijing, Russia, Russian, Moscow, Ukraine, North Korea, DPRK and ransomware, including the image-only p. 2 letter, which was checked by eye. Not found by text match. The 2023 passages are on PDF p. 7 (printed p. 3). The 2026 quote is the introduction sentence on PDF p. 3 that refers to adversaries and cybercriminals. The passage naming online scammers, Iran and Nicolas Maduro is quoted under added-4 and is not repeated here, because a quote is used by only one finding.",
      findingStatus: "draft",
    },
    {
      id: "added-1",
      block: "added",
      title: "Data centers are named in critical infrastructure and AI technology stack protection",
      summary:
        "The 2026 strategy lists data centers among the critical infrastructure it will harden, and says it will secure the AI technology stack, including data centers.\nData centers are not found by text match in the 2023 strategy.",
      category: "scope",
      quotes: [
        evidence("current", "We will identify, prioritize, and harden America’s critical infrastructure and secure its supply chains, including defense critical infrastructure and adjacent vendors, private companies, networks, and services—such as the energy grid, financial and telecommunication systems, data centers, water utilities, and hospitals—securing information and operational technology supply chains.", 5),
        evidence("current", "And we will secure the AI technology stack—including our data centers—and promote innovation in AI security.", 6),
      ],
      terms: [],
      question:
        "Will follow-on policy vehicles treat AI data centers as a distinct part of critical infrastructure, or apply specific physical and cyber supply-chain standards to them?",
      placeholder: false,
      classification: "substantive",
      topic: "Data centers and AI infrastructure as critical infrastructure",
      dimensions: ["geography"],
      previousAssessment:
        "The 2023 strategy discusses cloud computing and cloud infrastructure but does not name data centers.",
      currentAssessment:
        "The 2026 strategy names data centers in its list of critical infrastructure to harden and in its commitment to secure the AI technology stack.",
      change:
        "Data centers are named in the 2026 strategy and are not found by text match in the 2023 strategy.",
      significance:
        "Data centers host cloud and AI services that many sectors depend on.",
      reviewerNote:
        "Absence check: searched all 39 PDF pages of the 2023 strategy, and all 39 pages have a text layer. Not found by text match: data center, data centers, datacenter. The 2023 strategy discusses the cloud computing industry and cloud infrastructure on PDF pp. 13, 20 and 28.",
      findingStatus: "draft",
    },
    {
      id: "added-2",
      block: "added",
      title: "Foreign AI platforms, free speech, ideological bias and cultural subversion",
      summary:
        "The 2026 strategy says it will fight the curtailment of free speech, outcompete adversaries who sell AI and digital technologies with embedded censorship, surveillance and ideological bias, and call out and frustrate the spread of foreign AI platforms.\nForeign AI platforms, ideological bias and cultural subversion are not found by text match in the 2023 strategy.",
      category: "scope",
      quotes: [
        evidence("current", "We will fight the curtailment of free speech. We will outcompete adversaries who sell “low cost” AI and digital technologies that carry embedded censorship, surveillance, and ideological bias.", 4),
        evidence("current", "We will unveil and embarrass online espionage, destructive propaganda and influence operations, and cultural subversion.", 4),
        evidence("current", "We will secure the data, infrastructure, and models that underpin U.S. leadership in AI and we will call out and frustrate the spread of foreign AI platforms that censor, surveil, and mislead their users.", 6),
      ],
      terms: [],
      question:
        "Which tools, such as export controls, procurement rules, diplomacy or public attribution, will be used to \"call out and frustrate the spread of foreign AI platforms\"?",
      placeholder: false,
      classification: "substantive",
      topic: "Foreign AI platforms, free speech, ideological bias and cultural subversion",
      dimensions: ["framing"],
      previousAssessment:
        "The 2023 strategy addresses disinformation, influence campaigns and autocratic censorship and surveillance of the Internet, but not foreign AI platforms, ideological bias or cultural subversion.",
      currentAssessment:
        "The 2026 strategy says it will fight the curtailment of free speech, outcompete adversaries selling technologies with embedded censorship, surveillance and ideological bias, unveil cultural subversion, and call out and frustrate the spread of foreign AI platforms.",
      change:
        "The 2026 strategy adds foreign AI platforms, ideological bias and cultural subversion, which are not found by text match in the 2023 strategy.",
      significance:
        "This connects AI policy with free speech and the information environment.",
      reviewerNote:
        "Absence check: searched all 39 PDF pages of the 2023 strategy, and all 39 pages have a text layer. Not found by text match: foreign AI, low cost, ideological, cultural subversion. The 2023 strategy addresses disinformation, influence campaigns and autocratic censorship and surveillance on PDF pp. 5, 7 and 28.",
      findingStatus: "draft",
    },
    {
      id: "added-3",
      block: "added",
      title: "Elevating cybersecurity in the corporate \"board room\"",
      summary:
        "The 2026 strategy says it will work to elevate the importance of cyber in government leadership and in the board room.\nThe board room is not found by text match in the 2023 strategy.",
      category: "scope",
      quotes: [
        evidence("current", "We will work to elevate the importance of cyber in government leadership and in the board room.", 5),
      ],
      terms: [],
      question:
        "Will elevating cyber in the board room rely on voluntary engagement, or revisit governance and disclosure mechanisms while Pillar 2 streamlines compliance rules?",
      placeholder: false,
      classification: "substantive",
      topic: "Corporate board room cyber governance",
      dimensions: ["framing","policy"],
      previousAssessment:
        "The board room and boards of directors are not found by text match in the 2023 strategy.",
      currentAssessment:
        "The 2026 strategy names the board room alongside government leadership under Pillar 3.",
      change:
        "The 2026 strategy adds corporate board-level attention to cyber, which is not found by text match in the 2023 strategy.",
      significance:
        "Board-level attention shapes how companies resource and oversee cybersecurity.",
      reviewerNote:
        "Absence check: searched all 39 PDF pages of the 2023 strategy, and all 39 pages have a text layer. Not found by text match: board room, boardroom, board of directors.",
      findingStatus: "draft",
    },
    {
      id: "added-4",
      block: "added",
      title: "Operational examples: a $15 billion seizure from online scammers, Iran's nuclear infrastructure and Nicolas Maduro",
      summary:
        "The 2026 strategy opens with three operations it attributes to U.S. action: seizing $15 billion from online scammers, supporting an operation against Iran's nuclear infrastructure, and a military operation involving Nicolas Maduro.\nThese examples are not found by text match in the 2023 strategy.",
      category: "scope",
      quotes: [
        evidence("current", "Whether destroying online scammers’ networks and seizing $15 billion of their stolen money, supporting a globe-spanning operation to obliterate Iran’s nuclear infrastructure, or leaving our adversaries blind and uncomprehending during a flawless military operation to bring international narco-terrorist Nicolas Maduro to justice, adversaries are on notice that America’s cyber operators and tools are the best in the world and can be swiftly and effectively deployed to defend America’s interests.", 3),
      ],
      terms: [],
      question:
        "Does highlighting these operations in a public strategy signal a shift toward public deterrence messaging?",
      placeholder: false,
      classification: "substantive",
      topic: "Operational deterrence claims",
      dimensions: ["capabilities","framing"],
      previousAssessment:
        "The 2023 strategy cites incidents and responses such as SolarWinds and Microsoft Exchange.",
      currentAssessment:
        "The 2026 strategy cites three operations to say that adversaries are on notice that America's cyber operators and tools can be deployed to defend America's interests.",
      change:
        "The 2026 strategy adds these operational examples, which are not found by text match in the 2023 strategy.",
      significance:
        "The examples are how the 2026 strategy introduces its approach to adversaries.",
      numericNote:
        "The $15 billion figure is the 2026 strategy's own statement about money seized from online scammers. It is quoted as the strategy's claim, is not checked against outside records, and is not compared with any 2023 figure. Unit: US dollars. Denominator: none stated. Window: not stated.",
      reviewerNote:
        "Absence check: searched all 39 PDF pages of the 2023 strategy, and all 39 pages have a text layer. Not found by text match: scammer, scammers, $15 billion, Maduro, Venezuela, narco-terrorist. The operations are quoted as claims made by the 2026 strategy and were not checked against outside records.",
      findingStatus: "draft",
    },
    {
      id: "dropped-1",
      block: "dropped",
      title: "Ransomware strategy, the Counter-Ransomware Initiative and the Joint Ransomware Task Force are not found by text match in the 2026 strategy",
      summary:
        "The 2023 strategy sets out four lines of effort to counter ransomware, including international cooperation, disruption, critical infrastructure resilience and the abuse of virtual currency.\nRansomware and ransom are not found by text match in the 2026 strategy, which addresses cybercrime more broadly.",
      category: "scope",
      quotes: [
        evidence("previous", "Given ransomware’s impact on key critical infrastructure services, the United States will employ all elements of national power to counter the threat along four lines of effort: (1) leveraging international cooperation to disrupt the ransomware ecosystem and isolate those countries that provide safe havens for criminals; (2) investigating ransomware crimes and using law enforcement and other authorities to disrupt ransomware infrastructure and actors; (3) bolstering critical infrastructure resilience to withstand ransomware attacks; and (4) addressing the abuse of virtual currency to launder ransom payments.", 21),
      ],
      terms: ["ransomware","Counter-Ransomware","JRTF","ransom"],
      question:
        "Are the Counter-Ransomware Initiative, the Joint Ransomware Task Force and ransom-payment policy being folded into broader anti-cybercrime disruption, or set aside?",
      placeholder: false,
      classification: "substantive",
      topic: "Ransomware, CRI and JRTF",
      dimensions: ["policy"],
      previousAssessment:
        "The 2023 strategy devotes Objective 2.5 to countering ransomware along four lines of effort and discusses the Counter-Ransomware Initiative and the Joint Ransomware Task Force.",
      currentAssessment:
        "Ransomware, ransom, the Counter-Ransomware Initiative and the Joint Ransomware Task Force are not found by text match in the 2026 strategy, which addresses cybercrime broadly.",
      change:
        "A ransomware-specific strategy is not found by text match in the 2026 strategy, which says it will uproot criminal infrastructure (PDF p. 4) and deny financial exit and safe haven (PDF p. 5).",
      significance:
        "Ransomware is a leading threat to critical infrastructure services in the 2023 strategy.",
      reviewerNote:
        "Absence check: searched all 7 PDF pages of the 2026 strategy. PDF pp. 3 to 6 have a text layer. PDF p. 2, the signed introductory letter, is an image with no text layer, so it was checked by eye on the rendered page. PDF pp. 1 and 7 are the cover and back cover. Not found by text match: ransomware, Counter-Ransomware, CRI, JRTF, ransom. The 2026 strategy addresses cybercrime on PDF pp. 4 and 5. Listed as Dropped and framed as a question; not found by text match is not by itself evidence that the work ended.",
      findingStatus: "draft",
    },
    {
      id: "dropped-2",
      block: "dropped",
      title: "IoT security labeling, software security measures and a cyber insurance backstop are not found by text match in the 2026 strategy",
      summary:
        "The 2023 strategy describes IoT security labels that let consumers compare products, and says it will assess a federal insurance response to catastrophic cyber events; it also discusses SBOMs, memory-safe languages and open-source software.\nIoT, labeling, SBOMs, memory-safe languages, open-source software and insurance are not found by text match in the 2026 strategy.",
      category: "scope",
      quotes: [
        evidence("previous", "Through the expansion of IoT security labels, consumers will be able to compare the cybersecurity protections offered by different IoT products, thus creating a market incentive for greater security across the entire IoT ecosystem.", 24),
        evidence("previous", "The Administration will assess the need for and possible structures of a Federal insurance response to catastrophic cyber events that would support the existing cyber insurance market.", 26),
      ],
      terms: ["IoT","labeling","SBOM","memory-safe","open-source","insurance","backstop"],
      question:
        "Are market-shaping programs like IoT labeling, SBOMs, memory-safe language adoption and a catastrophic cyber insurance backstop continuing at the agency level, or receiving less emphasis under the 2026 strategy's regulatory streamlining?",
      placeholder: false,
      classification: "substantive",
      topic: "IoT security labeling, SBOMs, memory-safe languages, open-source and cyber insurance backstop",
      dimensions: ["policy","economic"],
      previousAssessment:
        "The 2023 strategy devotes Pillar 3 objectives to IoT security labeling, SBOMs, memory-safe languages and open-source software security, and to exploring a federal catastrophic cyber insurance backstop.",
      currentAssessment:
        "These programs are not found by text match in the 2026 strategy.",
      change:
        "IoT labeling, SBOMs, memory-safe languages, open-source software and cyber insurance are not found by text match in the 2026 strategy.",
      significance:
        "These programs shape how products are built, labeled and insured.",
      reviewerNote:
        "Absence check: searched all 7 PDF pages of the 2026 strategy. PDF pp. 3 to 6 have a text layer. PDF p. 2, the signed introductory letter, is an image with no text layer, so it was checked by eye on the rendered page. PDF pp. 1 and 7 are the cover and back cover. Not found by text match: SBOM, SBOMs, Bill of Material, memory-safe, open-source, open source, secure-by-design, IoT, Internet of Things, labeling, insurance, backstop. Listed as Dropped and framed as a question.",
      findingStatus: "draft",
    },
    {
      id: "dropped-3",
      block: "dropped",
      title: "Clean energy cybersecurity, including electric vehicle chargers, is not found by text match in the 2026 strategy",
      summary:
        "The 2023 strategy describes coordinating deployment of a secure network of electric vehicle chargers, zero-emission fueling infrastructure and zero-emission transit and school buses.\nClean energy, electric vehicle and zero-emission are not found by text match in the 2026 strategy, which lists the energy grid as critical infrastructure.",
      category: "scope",
      quotes: [
        evidence("previous", "The Administration is coordinating the work of stakeholders across the Federal Government, industry, and SLTT to deploy a secure, interoperable network of electric vehicle chargers, zero-emission fueling infrastructure, and zero-emission transit and school buses.", 30),
      ],
      terms: ["clean energy","electric vehicle","zero-emission","smart grid"],
      question:
        "Does describing \"the energy grid\" rather than a \"clean energy future\" reflect a policy shift away from clean-energy-specific cyber programs, or concise high-level wording?",
      placeholder: false,
      classification: "substantive",
      topic: "Clean energy grid cybersecurity",
      dimensions: ["geography","policy"],
      previousAssessment:
        "The 2023 strategy devotes Objective 4.4, Secure Our Clean Energy Future, to distributed energy resources, electric vehicle chargers, zero-emission transit and related programs.",
      currentAssessment:
        "Clean-energy terms are not found by text match in the 2026 strategy, which lists the energy grid among critical infrastructure on PDF p. 5.",
      change:
        "Clean-energy-specific cybersecurity is not found by text match in the 2026 strategy.",
      significance:
        "Energy operators and clean-energy programs are named in the 2023 strategy.",
      reviewerNote:
        "Absence check: searched all 7 PDF pages of the 2026 strategy. PDF pp. 3 to 6 have a text layer. PDF p. 2, the signed introductory letter, is an image with no text layer, so it was checked by eye on the rendered page. PDF pp. 1 and 7 are the cover and back cover. Not found by text match: clean energy, renewable, decarboniz- (prefix), electric vehicle, smart grid, zero-emission. The 2026 strategy lists \"the energy grid\" on PDF p. 5. Listed as Dropped and framed as a question.",
      findingStatus: "draft",
    },
    {
      id: "dropped-4",
      block: "dropped",
      title: "Internet technical foundation work (BGP, DNS, IPv6) and digital identity are not found by text match in the 2026 strategy",
      summary:
        "The 2023 strategy calls for steps on Border Gateway Protocol vulnerabilities, unencrypted Domain Name System requests and slow IPv6 adoption, and for investments in digital identity solutions.\nThese topics are not found by text match in the 2026 strategy.",
      category: "scope",
      quotes: [
        evidence("previous", "We must take steps to mitigate the most urgent of these pervasive concerns such as Border Gateway Protocol vulnerabilities, unencrypted Domain Name System requests, and the slow adoption of IPv6.", 28),
        evidence("previous", "The Federal Government will encourage and enable investments in strong, verifiable digital identity solutions that promote security, accessibility and interoperability, financial and social inclusion, consumer privacy, and economic growth.", 30),
      ],
      terms: ["BGP","DNS","IPv6","digital identity"],
      question:
        "Will federal work on Internet routing and protocol security (BGP, DNS, IPv6) and digital identity standards continue through NIST and technical agencies, even though it does not appear in the 2026 strategy?",
      placeholder: false,
      classification: "substantive",
      topic: "Internet technical foundation and digital identity",
      dimensions: ["resilience"],
      previousAssessment:
        "The 2023 strategy devotes Objective 4.1 to BGP, unencrypted DNS and IPv6 adoption, and Objective 4.5 to a digital identity ecosystem.",
      currentAssessment:
        "These topics are not found by text match in the 2026 strategy.",
      change:
        "BGP, DNS, IPv6 and digital identity are not found by text match in the 2026 strategy.",
      significance:
        "Internet routing, DNS and digital identity underpin online services.",
      reviewerNote:
        "Absence check: searched all 7 PDF pages of the 2026 strategy. PDF pp. 3 to 6 have a text layer. PDF p. 2, the signed introductory letter, is an image with no text layer, so it was checked by eye on the rendered page. PDF pp. 1 and 7 are the cover and back cover. Not found by text match: BGP, Border Gateway, DNS, Domain Name System, IPv6, SDO, Standards Developing, digital identity, mobile driver, credential. Listed as Dropped and framed as a question.",
      findingStatus: "draft",
    },
    {
      id: "dropped-5",
      block: "dropped",
      title: "Federal incident-response measures (CIRCIA, CSRB) and infrastructure grant programs are not found by text match in the 2026 strategy",
      summary:
        "The 2023 strategy describes CIRCIA incident reporting to CISA and legislation to codify the Cyber Safety Review Board, and ties cybersecurity to infrastructure grant programs.\nCIRCIA, the CSRB and grants are not found by text match in the 2026 strategy, which says that in the event of an incident, recovery must be quick.",
      category: "scope",
      quotes: [
        evidence("previous", "CIRCIA will require covered entities in critical infrastructure sectors to report covered cyber incidents to CISA within hours.", 16),
        evidence("previous", "The Administration will work with Congress to pass legislation to codify the CSRB within DHS and provide it the authorities it needs to carry out comprehensive reviews of significant incidents.", 16),
      ],
      terms: ["CIRCIA","CSRB","NCIRP","CHIPS","grants"],
      question:
        "How will CIRCIA incident-reporting rulemaking, post-incident review bodies and federal infrastructure grant conditions be handled under the 2026 strategy's push to streamline cyber regulations?",
      placeholder: false,
      classification: "substantive",
      topic: "Federal incident response (NCIRP, CIRCIA, CSRB)",
      dimensions: ["policy","resilience"],
      previousAssessment:
        "The 2023 strategy devotes Objective 1.4 to CIRCIA incident reporting, codifying the Cyber Safety Review Board and updating incident response plans, and Objective 3.4 to cybersecurity in grant programs funded by the Bipartisan Infrastructure Law, the Inflation Reduction Act, and the CHIPS and Science Act.",
      currentAssessment:
        "CIRCIA, the CSRB, incident response plans and grants are not found by text match in the 2026 strategy, which says generally that recovery after an incident must be quick.",
      change:
        "These incident-response measures and grant programs are not found by text match in the 2026 strategy.",
      significance:
        "Incident reporting, post-incident review and grant conditions affect critical infrastructure operators.",
      reviewerNote:
        "Absence check: searched all 7 PDF pages of the 2026 strategy. PDF pp. 3 to 6 have a text layer. PDF p. 2, the signed introductory letter, is an image with no text layer, so it was checked by eye on the rendered page. PDF pp. 1 and 7 are the cover and back cover. Not found by text match: CIRCIA, CSRB, Cyber Safety Review Board, NCIRP, PPD, Bipartisan Infrastructure, Inflation Reduction, CHIPS, grant, grants. The 2026 strategy says on PDF p. 5: \"in the event of an incident, we must be able to recover quickly.\" Listed as Dropped and framed as a question.",
      findingStatus: "draft",
    },
    {
      id: "changed-12",
      block: "changed",
      title: "Length, pillars and implementation: 39 PDF pages, 5 pillars and 27 objectives become 7 PDF pages and 6 policy pillars that guide follow-on policy vehicles",
      summary:
        "The 2023 strategy runs to 39 PDF pages and includes an implementation section in which ONCD coordinates implementation and publishes an implementation plan.\nThe 2026 strategy runs to 7 PDF pages, summarizes its priorities in six policy pillars, and says these will guide action and resourcing through follow-on policy vehicles.",
      category: "structure",
      quotes: [
        evidence("previous", "Under the oversight of NSC staff and in coordination with OMB, ONCD will coordinate implementation of this strategy. ONCD will work with interagency partners to develop and publish an implementation plan to set out the Federal lines of effort necessary to implement this strategy.", 38),
        evidence("current", "It explains the Administration’s priorities, summarized in six policy pillars, which will guide action and resourcing through the follow-on policy vehicles.", 3),
      ],
      terms: [],
      question:
        "When will the \"follow-on policy vehicles\" be published, and which office will coordinate implementation and public progress reporting?",
      placeholder: false,
      classification: "structural",
      topic: "Strategic vision, length, pillars and implementation governance",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 strategy has 39 PDF pages, 5 pillars, 27 strategic objectives and an implementation section assigning ONCD, with NSC staff and OMB, to coordinate implementation.",
      currentAssessment:
        "The 2026 strategy has 7 PDF pages and six policy pillars, and says they will guide action and resourcing through follow-on policy vehicles. It has no implementation section.",
      change:
        "The 2026 strategy is shorter: 7 PDF pages against 39, an 82.1%* reduction in pages, and about 1,918 words* against 14,764 words*, an 87.0%* reduction in words. * Our calculation from the printed figures; the report does not state it.",
      significance:
        "The difference in length and detail shapes how much each strategy says about individual programs.",
      numericNote:
        "Unit: PDF pages and words. 2023: 39 PDF pages and 14,764 words*. 2026: 7 PDF pages and 1,918 words*, counting the text layer (1,687 words*) plus the image-only p. 2 letter. Reductions: 82.1%* in pages and 87.0%* in words. The word counts depend on text extraction and on how the image-only letter is transcribed. * Our calculation from the printed figures; the report does not state it.",
      reviewerNote:
        "Structural finding, shown apart from the substantive findings. Page counts checked with pdfinfo. Word counts are from extracted text.",
      findingStatus: "draft",
    },
    {
      id: "changed-13",
      block: "changed",
      title: "Named federal agencies, centers, statutes and executive orders are not found by text match in the 2026 strategy",
      summary:
        "The 2023 strategy names agencies and centers such as CISA and Sector Risk Management Agencies, and names statutes and executive orders.\nThe 2026 strategy refers generally to the U.S. government, regulators and government leadership, and these names are not found by text match in it.",
      category: "vocabulary",
      quotes: [
        evidence("previous", "CISA is the national coordinator for critical infrastructure security and resilience. In this role, CISA coordinates with Sector Risk Management Agencies (SRMAs) to enable the Federal Government to scale its coordination with critical infrastructure owners and operators across the United States.", 14),
        evidence("current", "This strategy makes clear the course President Trump has pursued in cyberspace, and the direction the U.S. government will pursue with increasing impact.", 6),
      ],
      terms: [],
      question:
        "Is leaving out agency names a stylistic choice for a short presidential strategy, or does it leave interagency lead roles to be set in follow-on orders?",
      placeholder: false,
      classification: "structural",
      topic: "Public-private collaboration and federal cyber centers",
      dimensions: ["framing"],
      previousAssessment:
        "The 2023 strategy names ONCD, CISA, OMB, NIST, NSA, FBI, DOJ, DHS and other agencies, centers, statutes and executive orders.",
      currentAssessment:
        "The 2026 strategy refers generally to the U.S. government, regulators, government leadership and the military.",
      change:
        "The named agencies, centers, statutes and executive orders checked are not found by text match in the 2026 strategy.",
      significance:
        "Named agencies tell readers which office leads each line of effort.",
      reviewerNote:
        "Absence check: searched all 7 PDF pages of the 2026 strategy. PDF pp. 3 to 6 have a text layer. PDF p. 2, the signed introductory letter, is an image with no text layer, so it was checked by eye on the rendered page. PDF pp. 1 and 7 are the cover and back cover. Not found by text match: ONCD, CISA, OMB, NIST, NSA, FBI, DOJ, DHS, DOE, DoD, Cyber Command, Treasury, NSF, NTIA, SRMA, JCDC, NCIJTF, CTIIC, ISAC, ISAO, EO 14028, NSM-5, NSM-8, NSM-10, CIRCIA, CHIPS. Structural finding.",
      findingStatus: "draft",
    },
    {
      id: "changed-14",
      block: "changed",
      title: "Title, presidential letter and an image-only introductory letter",
      summary:
        "The 2023 strategy is titled National Cybersecurity Strategy, and President Biden's letter on PDF p. 2 has a text layer.\nThe 2026 strategy is titled President Trump's Cyber Strategy for America, and its signed introductory letter on PDF p. 2 is an image with no text layer; the letter refers to \"The National Cyber Strategy\".",
      category: "structure",
      quotes: [
        evidence("previous", "This National Cybersecurity Strategy details the comprehensive approach my Administration is taking to better secure cyberspace and ensure the United States is in the strongest possible position to realize all the benefits and potential of our digital future.", 2),
        letterImage("current", "The National Cyber Strategy outlines my priorities for ensuring that America remains unrivaled in cyberspace.", 2, "From the signed introductory letter on p. 2 of the 2026 PDF, which is an image with no text layer. Checked by eye on the rendered page."),
      ],
      terms: [],
      question:
        null,
      placeholder: false,
      classification: "structural",
      topic: "Title, presidential branding and introductory letter format",
      dimensions: ["framing"],
      previousAssessment:
        "The 2023 edition is titled National Cybersecurity Strategy (March 2023), and its signed presidential letter has a text layer.",
      currentAssessment:
        "The 2026 edition is titled President Trump's Cyber Strategy for America (March 2026). Its signed letter on PDF p. 2 is an image with no text layer, and the letter calls the document \"The National Cyber Strategy\".",
      change:
        "The title and the format of the introductory letter differ. The 2026 letter page cannot be searched by text.",
      significance:
        "A text search of the 2026 PDF skips the p. 2 letter, so readers and tools need to check that page by eye.",
      numericNote:
        "No figure is compared here. The p. 2 references are page numbers, not quantities.",
      reviewerNote:
        "Structural observation. The 2026 p. 2 quote is from the image-only letter and was checked by eye on the rendered page. The 2023 quote is from President Biden's letter on PDF p. 2, which has a text layer.",
      findingStatus: "draft",
    },
  ],
  stated: [],
  coverage: [
    { topic: "Strategic vision, length, pillars and implementation governance", previousPages: [1,2,3,4,5,8,9,10,38,39], currentPages: [1,2,3,4,6], result: "structural", itemId: "changed-12", reviewed: false, note: "Structural: 39 PDF pages, 5 pillars, 27 objectives and ONCD, OMB and NSC implementation, against 7 PDF pages, 6 pillars and \"follow-on policy vehicles\". The 2026 p. 2 letter is an image with no text layer (changed-14)." },
    { topic: "Critical infrastructure regulation and harmonization", previousPages: [11,12,13], currentPages: [4,5], result: "changed", itemId: "changed-1", reviewed: false, note: "Mandatory sector regulations and new statutory authority, against removing burdensome regulations and streamlining." },
    { topic: "Responsibility allocation and software liability", previousPages: [8,9,23,24,25], currentPages: [3,5], result: "changed", itemId: "changed-2", reviewed: false, note: "Rebalancing responsibility away from end users, with software liability legislation and a safe harbor, against individual practical steps and \"address liability\" within streamlining." },
    { topic: "Core critical infrastructure sectors (energy, finance, water, healthcare, food, telecom)", previousPages: [6,7,8,11,12,13], currentPages: [3,5], result: "unchanged", reviewed: false, note: "Both prioritize protecting energy, finance, water, healthcare and hospitals, food supply, and telecom and operational technology. Data centers are covered under added-1, and regulation under changed-1." },
    { topic: "Data centers and AI infrastructure as critical infrastructure", previousPages: [], currentPages: [5,6], result: "added", itemId: "added-1", reviewed: false, note: "Data center and data centers are not found by text match in the 2023 strategy (all 39 PDF pages searched)." },
    { topic: "Public-private collaboration and federal cyber centers", previousPages: [14,15], currentPages: [2,4], result: "structural", itemId: "changed-13", reviewed: false, note: "Structural: both call for public-private coordination, but CISA, SRMAs, ISACs, ISAOs, JCDC, NCIJTF and CTIIC are not found by text match in the 2026 strategy." },
    { topic: "Federal incident response (NCIRP, CIRCIA, CSRB)", previousPages: [15,16,38], currentPages: [], result: "not-found", itemId: "dropped-5", reviewed: false, note: "CIRCIA, CSRB, NCIRP and PPD are not found by text match in the 2026 strategy (all 7 PDF pages, including the image-only p. 2 letter checked by eye). The 2026 strategy mentions quick recovery after an incident on PDF p. 5. Listed as dropped-5 and framed as a question." },
    { topic: "Federal network modernization: zero trust, cloud and National Security Systems", previousPages: [11,16,17], currentPages: [5], result: "unchanged", reviewed: false, note: "Both prioritize zero-trust architecture, cloud transition, legacy modernization and National Security Systems. AI-powered defense is under changed-4, the board room under added-3, and competitive procurement under changed-8." },
    { topic: "Corporate board room cyber governance", previousPages: [], currentPages: [5], result: "added", itemId: "added-3", reviewed: false, note: "Board room, boardroom and board of directors are not found by text match in the 2023 strategy (all 39 PDF pages searched)." },
    { topic: "Offensive cyber, non-cyber response and private-sector disruption", previousPages: [18,19], currentPages: [2,4], result: "changed", itemId: "changed-3", reviewed: false, note: "Defending forward and nonprofit hubs, against explicit offensive cyber operations, responses outside the cyber realm, and incentives for private-sector disruption." },
    { topic: "Threat intelligence sharing, victim notification and U.S. infrastructure abuse", previousPages: [20,21], currentPages: [4,5], result: "not-found", reviewed: false, note: "Open: the 2023 strategy details intelligence sharing, victim notification and rules on abuse of U.S. infrastructure on PDF pp. 20 and 21. The 2026 strategy refers broadly to detecting and confronting adversaries before a breach and to uprooting criminal infrastructure, without naming these mechanisms. No finding is published for this row. It stays open until human review decides whether the topic is covered in broader terms or not found." },
    { topic: "Named state and criminal threat actors", previousPages: [6,7,8], currentPages: [3,4], result: "changed", itemId: "changed-11", reviewed: false, note: "China, PRC, Russia, Ukraine, North Korea, DPRK and ransomware are not found by text match in the 2026 strategy, which names Iran, Nicolas Maduro and online scammers in operational examples." },
    { topic: "Operational deterrence claims", previousPages: [], currentPages: [3], result: "added", itemId: "added-4", reviewed: false, note: "Scammer, scammers, $15 billion, Maduro and narco-terrorist are not found by text match in the 2023 strategy (all 39 PDF pages searched)." },
    { topic: "Ransomware, CRI and JRTF", previousPages: [7,8,21,22,34], currentPages: [], result: "not-found", itemId: "dropped-1", reviewed: false, note: "Ransomware, Counter-Ransomware, CRI, JRTF and ransom are not found by text match in the 2026 strategy (all 7 PDF pages, including the image-only p. 2 letter checked by eye)." },
    { topic: "Cryptocurrency and blockchain", previousPages: [7,18,21,22], currentPages: [6], result: "changed", itemId: "changed-5", reviewed: false, note: "Illicit finance and AML/CFT, against supporting the security of cryptocurrencies and blockchain technologies." },
    { topic: "Personal data privacy", previousPages: [23,24], currentPages: [5,6], result: "unchanged", reviewed: false, note: "Both affirm privacy protections. The 2026 strategy emphasizes the right to privacy for Americans and American data (PDF p. 5) and protecting user privacy from design to deployment (PDF p. 6). The 2023 strategy calls for federal privacy legislation, which the 2026 strategy does not name." },
    { topic: "IoT security labeling, SBOMs, memory-safe languages, open-source and cyber insurance backstop", previousPages: [17,24,25,26], currentPages: [], result: "not-found", itemId: "dropped-2", reviewed: false, note: "IoT, labeling, SBOM, memory-safe, open-source, insurance and backstop are not found by text match in the 2026 strategy (all 7 PDF pages, including the image-only p. 2 letter checked by eye)." },
    { topic: "Federal grants and research and development", previousPages: [25,26,27,28,29], currentPages: [4], result: "not-found", itemId: "dropped-5", reviewed: false, note: "Bipartisan Infrastructure Law, Inflation Reduction Act, CHIPS, grants, NSF and national labs are not found by text match in the 2026 strategy. The 2026 strategy mentions leveraging \"our private sector research base\" on PDF p. 4." },
    { topic: "Federal procurement and accountability", previousPages: [26], currentPages: [5], result: "changed", itemId: "changed-8", reviewed: false, note: "False Claims Act enforcement through the Civil Cyber-Fraud Initiative, against competitive procurement and removing barriers to entry." },
    { topic: "Internet technical foundation and digital identity", previousPages: [27,28,30,31], currentPages: [], result: "not-found", itemId: "dropped-4", reviewed: false, note: "BGP, DNS, IPv6, SDO, digital identity, mobile driver and credential are not found by text match in the 2026 strategy (all 7 PDF pages, including the image-only p. 2 letter checked by eye)." },
    { topic: "Artificial intelligence and agentic AI", previousPages: [6,27,28,29], currentPages: [4,5,6], result: "changed", itemId: "changed-4", reviewed: false, note: "From an emerging risk and research topic to AI-powered defense, AI-enabled disruption, agentic and generative AI, and AI technology stack security." },
    { topic: "Foreign AI platforms, free speech, ideological bias and cultural subversion", previousPages: [5,7,28], currentPages: [4,6], result: "added", itemId: "added-2", reviewed: false, note: "Foreign AI, low cost, ideological and cultural subversion are not found by text match in the 2023 strategy (all 39 PDF pages searched)." },
    { topic: "Post-quantum cryptography and quantum computing", previousPages: [27,29], currentPages: [5,6], result: "unchanged", reviewed: false, note: "Both prioritize adopting post-quantum or quantum-resistant cryptography and quantum security." },
    { topic: "Clean energy grid cybersecurity", previousPages: [5,9,29,30], currentPages: [], result: "not-found", itemId: "dropped-3", reviewed: false, note: "Clean energy, renewable, electric vehicle, smart grid and zero-emission are not found by text match in the 2026 strategy (all 7 PDF pages, including the image-only p. 2 letter checked by eye)." },
    { topic: "Cyber workforce and talent pipeline", previousPages: [31,32], currentPages: [6], result: "changed", itemId: "changed-9", reviewed: false, note: "Raised to standalone Pillar 6, with vocational and technical schools and venture capital named. Diversity and equity framing is not found by text match in the 2026 strategy." },
    { topic: "International coalitions, norms, partner capacity and human rights", previousPages: [3,5,33,34,35,36], currentPages: [3,4,5,6], result: "changed", itemId: "changed-6", reviewed: false, note: "Named multilateral bodies and human rights, against \"America first\" in cyberspace and fair cost-sharing with allies." },
    { topic: "ICT/OT supply chains and vendor sourcing", previousPages: [36,37], currentPages: [4,5,6], result: "changed", itemId: "changed-7", reviewed: false, note: "Development at home or with allies and partners, against moving away from adversary vendors toward U.S. technologies." },
    { topic: "State, local, Tribal and territorial (SLTT) role", previousPages: [2,8,11,21,25,30], currentPages: [5], result: "changed", itemId: "changed-10", reviewed: false, note: "Described in 2026 as \"a complement to—not a substitute for—our national cybersecurity efforts.\"" },
    { topic: "Title, presidential branding and introductory letter format", previousPages: [1,2,3], currentPages: [1,2], result: "structural", itemId: "changed-14", reviewed: false, note: "Structural: the title changes, and the 2026 introductory letter on PDF p. 2 is an image with no text layer." },
  ],
  reviewStatus: "draft",
};

export const changePages: ChangePage[] = [
  ataDraftPage,
  ic3_2024DraftPage,
  ic3DraftPage,
  cisaDraftPage,
  ncsDraftPage,
];
