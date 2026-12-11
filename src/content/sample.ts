import type { ChangeItem, ChangePage, Edition, Quote, Series, SourceLink, TopChange } from "./types";

// The ODNI 2025-2026 change page is reviewed; the IC3 2023-2025 and CISA change pages are drafts based on checked source quotes.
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
const evidence = (side: Quote["side"], text: string, page: number, source?: Quote["source"]): Quote =>
  source ? { side, text, page, source } : { side, text, page };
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

// The ODNI Annual Threat Assessment 2025 to 2026 comparison, rebuilt with the comparative
// analysis protocol in AGENTS.md (roadmap V6-6). Every quote below was checked against the
// text of the official PDFs: the 2025 edition (31 pages) and the 2026 edition (34 pages).
// Page numbers are the pages printed in the source documents.
//
// Findings are classified: "substantive" where the assessment itself changed, "structural"
// where only the organization or the terminology changed. The page was reviewed on Dec 11, 2026.
// The tracker's readings stay unpublished: a reading renders only with Mike's approval.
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
          21,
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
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
      findingStatus: "draft",
    },
    {
      id: "dropped-1",
      block: "dropped",
      title: "The COVID-19 origins assessment",
      summary:
        "The 2025 report has a Biosecurity discussion inside China's profile that assesses the cause of the pandemic, stating that CIA assesses a research-related hypothesis is more likely than a natural origin hypothesis. The 2026 report does not contain that assessment.",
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
        "The 2026 report contains no assessment of the cause of the pandemic. It keeps a related but different point in its WMD section, that advances in dual-use biotechnology could lead to novel biological threats or raise the potential for biological safety events resulting from the unintentional release of pathogens.",
      significance:
        "This is one of the most specific judgments in either edition, and a reader comparing the two would look for it specifically.",
      numericNote:
        "The 2025 figure is more than one million American deaths, and multiples more worldwide. The 2026 report carries no comparable figure.",
      reviewerNote:
        "Searched all 34 pages of the 2026 report for COVID, coronavirus, pandemic, vaccine, Wuhan, biosecurity, laboratory, disease, pathogen and origin. The only occurrence of COVID is on page 26, describing Europe's COVID-era fiscal policies, and the WMD section on page 19 keeps a general point about dual-use biotechnology. Re-checked on Dec 11, 2026 against the Senate Select Committee copy, which has a text layer on pages 2 to 33 (the dni.gov copy has pages with no text layer, which the first search skipped). No new matches. Not found in the material reviewed. A person should confirm this before it is read as a removal.",
      findingStatus: "draft",
    },
    {
      id: "dropped-2",
      block: "dropped",
      title: "Malign influence activities as a per-actor assessment",
      summary:
        "The 2025 report has a Malign Influence Activities subsection for China, for Russia and for Iran, each assessing how the actor uses influence operations. The 2026 report has no such assessment: the phrase does not appear, and influence operations appear once, inside a list of Russia's gray zone tools.",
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
        "The per-actor assessment is not present in the 2026 report. Russia mentions influence operations once, in a list of gray zone tools alongside cyber attacks, energy market manipulation, military intimidation and sabotage.",
      significance:
        "A reader tracking influence operations per actor loses the per-actor assessment, though a cross-cutting mention remains for Russia.",
      reviewerNote:
        "Searched all 34 pages of the 2026 report for malign, malign influence, influence activities, influence operations, disinformation, information operations, propaganda and social media. Influence operations appear once, on page 27, inside a list of Russia's gray zone tools, and propaganda appears in the terrorism discussion. Re-checked on Dec 11, 2026 against the Senate Select Committee copy, which has a text layer on pages 2 to 33 (the dni.gov copy has pages with no text layer, which the first search skipped). No new matches. No per-actor assessment was found in the material reviewed. A person should confirm this before it is read as a removal.",
      findingStatus: "draft",
    },
    {
      id: "dropped-4",
      block: "dropped",
      title: "China's biotechnology and genetic data posture",
      summary:
        "The 2025 report assesses that Beijing is investing heavily in collecting health and genetic data at home and abroad and can be globally competitive in certain low-cost, high-volume commodities such as biomanufacturing and genetic sequencing, and that it has identified genetic data as a national strategic resource. The 2026 report does not carry that assessment.",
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
        "The 2026 report mentions biotechnology once, in its WMD section, as a dual-use technology that could lead to novel biological threats or raise the potential for biological safety events. It does not assess China's biotechnology or genetic data posture.",
      significance:
        "The 2025 assessment treats health and genetic data as a national strategic resource; the 2026 report does not say that.",
      reviewerNote:
        "Searched all 34 pages of the 2026 report for biotechnology, biotech, genetic data, gene bank, health data, biomanufacturing and genetic sequencing. The only occurrence is on page 19, in the WMD section, about dual-use biotechnology risks. Re-checked on Dec 11, 2026 against the Senate Select Committee copy, which has a text layer on pages 2 to 33 (the dni.gov copy has pages with no text layer, which the first search skipped). No new matches. Not found in the material reviewed. A person should confirm this before it is read as a removal.",
      findingStatus: "draft",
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
    { topic: "COVID-19 origins", previousPages: [14, 15], currentPages: [], result: "dropped", itemId: "dropped-1", reviewed: false, note: "The 2025 judgment on the cause of the pandemic is not in the 2026 text. Searched all 34 pages. A person should confirm before this is read as a removal." },
    { topic: "Malign influence activities", previousPages: [15, 20, 26], currentPages: [27], result: "dropped", itemId: "dropped-2", reviewed: false, note: "The per-actor assessment is not in the 2026 text; influence operations appear once, inside a list of Russia's gray zone tools. Searched all 34 pages. A person should confirm before this is read as a removal." },
    { topic: "China economic espionage", previousPages: [13], currentPages: [21], result: "changed", itemId: "changed-22", reviewed: true, note: "The 2025 intellectual property assessment and its figures are not in the 2026 text. The 2026 text carries a general cyber espionage capability statement on page 21, which has no text layer in the dni.gov PDF." },
    { topic: "China biotechnology and genetic data", previousPages: [13], currentPages: [], result: "dropped", itemId: "dropped-4", reviewed: false, note: "The 2025 assessment of health and genetic data as a national strategic resource is not in the 2026 text. Searched all 34 pages. A person should confirm before this is read as a removal." },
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
    { topic: "Middle East: Iran, Israel and the region", previousPages: [23, 24], currentPages: [29, 30, 31, 32], result: "changed", reviewed: false, note: "Both editions assess the Middle East conflict. The 2026 text adds Operation Epic Fury, the death of Khamenei and the stated intent to retaliate. Not yet written up as a finding; a person should decide whether it belongs in the v1 scope." },
    { topic: "Middle East: Syria, HAMAS and Hizballah", previousPages: [24, 25], currentPages: [30, 31], result: "changed", reviewed: false, note: "Both editions assess the same groups. The 2026 text adds the peace plan for Gaza and the ceasefire HAMAS has used to restore capabilities. Not yet written up as a finding." },
    { topic: "Europe: migration, integration and defense spending", previousPages: [], currentPages: [25, 26], result: "added", reviewed: false, note: "The 2025 edition has no Europe section. The 2026 text assesses European defense spending, migration, integration and Islamist radicalization. Not yet written up as a finding." },
    { topic: "Africa", previousPages: [7, 8], currentPages: [32, 33], result: "added", reviewed: false, note: "The 2025 edition covers Africa through al-Qaida and ISIS branches; the 2026 edition gives Africa its own section and adds critical minerals and infectious disease spillover. Not yet written up as a finding." },
    { topic: "India-Pakistan nuclear tensions and the Taliban", previousPages: [], currentPages: [24, 25], result: "added", reviewed: false, note: "The 2025 edition mentions the Taliban and Pakistan only in the North Korea and Russia sections. The 2026 text assesses the Pahalgam attack, Pakistani strikes on Afghan cities and Pakistan's missile development. Not yet written up as a finding." },
    { topic: "Western Hemisphere: Venezuela and Latin America", previousPages: [], currentPages: [20], result: "added", reviewed: false, note: "The 2025 edition does not assess Latin American economies or the arrest of Maduro. Not yet written up as a finding." },
    { topic: "Iran: internal fragility", previousPages: [23], currentPages: [32, 33], result: "changed", reviewed: false, note: "Both editions assess Iran's economic strain and the risk of domestic unrest; the 2026 text adds a stated intent to seek revenge if the regime survives. Not yet written up as a finding." },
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
// has checked it. The tracker's readings stay unpublished: a reading renders only with Mike's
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
      text: "The 2024 report records 859,532 complaints and $16.6 billion in losses. The 2023 report records 880,418 complaints and potential losses exceeding $12.5 billion.",
      anchor: "changed-1",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Investment fraud stays the costliest category",
      text: "The 2024 report lists $6,570,639,864 in investment-fraud losses and 47,919 complaints. The 2023 report lists $4,570,275,683 and 39,570.",
      anchor: "changed-2",
      placeholder: false,
    },
    {
      kind: "changed",
      title: "Complainants aged 60 and older account for the most complaints and the most losses",
      text: "The 2024 report lists 147,127 complaints and $4.8 billion in losses for complainants aged 60 and older. The 2023 report lists 101,068 complaints and $3.4 billion in losses.",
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
        "The 2024 report records 859,532 complaints and $16.6 billion in losses. The 2023 report records 880,418 complaints and potential losses exceeding $12.5 billion.",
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
      question:
        "How should a lower complaint count and a higher reported loss total be read side by side, given that IC3 describes its own figures as conservative?",
      placeholder: false,
      classification: "substantive",
      topic: "Overall complaints and reported losses",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 introduction reports a record number of complaints for the year and calls the figures conservative, noting that only about 20% of one ransomware group's victims reported to law enforcement.",
      currentAssessment:
        "The 2024 report records fewer complaints than 2023 and a larger loss total, and states the loss increase as 33 percent from 2023.",
      change:
        "The complaint count falls by 20,886 and the reported loss total rises by about $4.1 billion. The 2024 introduction presents the loss figure as a record and notes that fraud represented the bulk of reported losses.",
      significance:
        "The two headline numbers a reader takes from this report move in opposite directions, so the year-over-year story depends on which one is read.",
      numericNote:
        "Unit: complaints filed with IC3 and losses as reported in the complaint. Denominator: none; both are totals for the calendar year. Window: 2023 against 2024. Definition: complaint-based, self-reported by victims; the 2023 figure is described as potential losses and the 2024 figure as losses. IC3 states the figures are conservative and not a count of real-world crime.",
      reviewerNote:
        "The 2024 introduction on p. 3 gives the loss figure and the record framing; the complaint and loss totals are on p. 4. Both editions warn that complaints can be duplicates and that counts do not equal the number of people filing.",
      findingStatus: "draft",
    },
    {
      id: "changed-2",
      block: "changed",
      title: "Investment fraud reported losses and complaints increase",
      summary:
        "The 2024 report lists 47,919 investment-fraud complaints and $6,570,639,864 in losses. The 2023 report lists 39,570 complaints and $4,570,275,683 in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "Investment 39,570", 20),
        evidence("previous", "Investment $4,570,275,683", 21),
        evidence("current", "Investment 47,919 39,570 30,529", 18),
        evidence("current", "Investment $6,570,639,864 $4,570,275,683 $3,311,742,206", 19),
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
        "Unit: complaints and adjusted losses in US dollars as recorded in the crime-type loss table. Denominator: none; category totals. Window: 2023 against 2024, with 2022 shown in the 2024 table. Definition: the crime type as assigned by IC3 analysts during complaint review. The 2023 narrative rounds the same figure to $4.57 billion.",
      reviewerNote:
        "The 2024 three-year table repeats the 2023 figure, and the same 2023 value was checked against the 2023 edition's own table on p. 21. The 2023 narrative on p. 12 gives the rounded form of the figure.",
      findingStatus: "draft",
    },
    {
      id: "changed-3",
      block: "changed",
      title: "Cryptocurrency-related investment fraud losses increase",
      summary:
        "The 2023 report says investment fraud with a reference to cryptocurrency reached $3.96 billion. The 2024 report's cryptocurrency-investment panel reports $5.8 billion in losses across 41,557 complaints.",
      category: "numbers",
      quotes: [
        evidence("previous", "investment fraud with a reference to cryptocurrency rose from $2.57 billion in 2022 to $3.96 billion in 2023, an increase of 53%", 12),
        evidence("current", "41,557 Complaints; $5.8 Billion in Losses", 36),
        evidence("current", "47% Increase in Losses from 2023", 36),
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
        "The reported loss total for cryptocurrency-related investment fraud is larger in the 2024 edition: $3.96 billion in the 2023 report and $5.8 billion in the 2024 report. That is a 46.5 percent rise on this page's arithmetic, which rounds to the 47 percent the 2024 panel states. The two editions describe the category in different words, so their inclusion rules are not shown to be identical.",
      significance:
        "Cryptocurrency fraud is one of the two areas the 2024 report gives a dedicated section to, and it is a large share of the total loss figure.",
      numericNote:
        "Unit: complaints and losses in US dollars. Denominator: none; panel totals. Window: 2023 against 2024. Definition: the 2023 report describes investment fraud with a reference to cryptocurrency; the 2024 report labels a Cryptocurrency Investment panel. The inclusion rules are not shown to be identical. The 2024 report's stated 47 percent matches the arithmetic on the two published totals: $5.8 billion divided by $3.96 billion is 1.465, a rise of 46.5 percent.",
      reviewerNote:
        "The 2024 panel states 47% Increase in Losses from 2023 on p. 36 and 29% Increase in Complaints from 2023. The 47 percent was checked against the two published loss totals and is consistent with them. The 2023 report states a loss total for this category on p. 12 but no complaint count was found for it by text match, so the 29 percent is not compared. The separate cryptocurrency descriptor totals are handled separately and are not the same measure.",
      findingStatus: "draft",
    },
    {
      id: "changed-4",
      block: "changed",
      title: "Extortion complaints and reported losses rise",
      summary:
        "The 2024 report lists 86,415 extortion complaints and $143,185,736 in losses. The 2023 report lists 48,223 complaints and $74,821,835 in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "Extortion 48,223", 20),
        evidence("previous", "Extortion $74,821,835", 21),
        evidence("current", "Extortion 86,415 48,223 39,416", 18),
        evidence("current", "Extortion $143,185,736 $74,821,835 $54,335,128", 19),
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
        "Extortion is one of the larger categories in both tables, and the 2024 complaint count (86,415) is about 1.79 times the 2023 count (48,223).",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024, with 2022 in the 2024 table. Definition: the crime type as assigned by IC3 analysts. The 2024 report discusses extortion and sextortion separately in its cryptocurrency section, so category boundaries differ in detail between the table and the body text.",
      reviewerNote:
        "No cause is inferred from the totals. The 2024 report's complaint total for this category is also listed on p. 9.",
      findingStatus: "draft",
    },
    {
      id: "changed-5",
      block: "changed",
      title: "Personal data breach complaints and reported losses rise",
      summary:
        "The 2024 report lists 64,882 personal-data-breach complaints and $1,453,296,303 in losses. The 2023 report lists 55,851 complaints and $744,219,879 in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "Personal Data Breach 55,851", 20),
        evidence("previous", "Personal Data Breach $744,219,879", 21),
        evidence("current", "Personal Data Breach 64,882 55,851 58,859", 18),
        evidence("current", "Personal Data Breach $1,453,296,303 $744,219,879 $742,438,136", 19),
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
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024, with 2022 in the 2024 table. Definition: Personal Data Breach and Data Breach are separate crime types in both editions and are not added together or compared with each other.",
      reviewerNote:
        "The two categories are kept apart on purpose. The 2024 cyber-threat aggregate on p. 12 groups data breaches with ransomware and other attack vectors, which is a different scope again.",
      findingStatus: "draft",
    },
    {
      id: "changed-6",
      block: "changed",
      title: "Phishing and spoofing complaints fall while reported losses rise",
      summary:
        "The 2024 report lists 193,407 phishing and spoofing complaints and $70,013,036 in losses. The 2023 report lists 298,878 complaints and $18,728,550 in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "Phishing/Spoofing 298,878", 20),
        evidence("previous", "Phishing/Spoofing $18,728,550", 21),
        evidence("current", "Phishing/Spoofing 193,407 298,878 321,136", 18),
        evidence("current", "Phishing/Spoofing $70,013,036 $18,728,550 $160,015,411", 19),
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
        "The 2024 crime-type tables record 193,407 phishing and spoofing complaints and $70,013,036 in losses. The 2022 figure in the same table is higher on both measures.",
      change:
        "The complaint count falls and the reported loss total rises over the same period.",
      significance:
        "Phishing and spoofing is the largest category by complaint count in both editions, so the direction of the count is the first thing a reader sees in the table.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024, with 2022 in the 2024 table. Definition: the crime type as assigned by IC3 analysts. These are complaint counts, not an estimate of phishing activity.",
      reviewerNote:
        "The 2024 table's 2022 values are higher than 2024 on both measures. The page does not treat the complaint count as a measure of incidence.",
      findingStatus: "draft",
    },
    {
      id: "changed-7",
      block: "changed",
      title: "Employment fraud complaints and reported losses rise",
      summary:
        "The 2024 report lists 20,044 employment-fraud complaints and $264,223,271 in losses. The 2023 report lists 15,443 complaints and $70,234,079 in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "Employment 15,443", 20),
        evidence("previous", "Employment $70,234,079", 21),
        evidence("current", "Employment 20,044 15,443 14,946", 18),
        evidence("current", "Employment $264,223,271 $70,234,079 $52,204,269", 19),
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
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024, with 2022 in the 2024 table. Definition: the crime type as assigned by IC3 analysts, not a survey of employment scam activity.",
      reviewerNote:
        "The loss figure is a total across complaints, so a change in it reflects the mix of complaints as well as their count.",
      findingStatus: "draft",
    },
    {
      id: "changed-8",
      block: "changed",
      title: "Tech support complaints fall while reported losses rise",
      summary:
        "The 2024 report lists 36,002 tech-support complaints and $1,464,755,976 in losses. The 2023 report lists 37,560 complaints and $924,512,658 in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "Tech Support 37,560", 20),
        evidence("previous", "Tech Support $924,512,658", 21),
        evidence("current", "Tech Support 36,002 37,560 32,538", 18),
        evidence("current", "Tech Support $1,464,755,976 $924,512,658 $806,551,993", 19),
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
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024, with 2022 in the 2024 table. Definition: the crime type as assigned by IC3 analysts. The total is not divided by the complaint count here, because the two move in opposite directions.",
      reviewerNote:
        "The 2024 report also records a rise in tech-support scams aimed at older adults in its cyber-enabled fraud section on p. 11.",
      findingStatus: "draft",
    },
    {
      id: "changed-9",
      block: "changed",
      title: "Non-payment and non-delivery complaints edge down while reported losses rise",
      summary:
        "The 2024 report lists 49,572 non-payment and non-delivery complaints and $785,436,888 in losses. The 2023 report lists 50,523 complaints and $309,648,416 in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "Non-payment/Non-Delivery 50,523", 20),
        evidence("previous", "Non-payment/Non-Delivery $309,648,416", 21),
        evidence("current", "Non-Payment/Non-Delivery 49,572 50,523 51,679", 18),
        evidence("current", "Non-Payment/Non-Delivery $785,436,888 $309,648,416 $281,770,073", 19),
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
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024, with 2022 in the 2024 table. Definition: the same crime type in both editions; the 2023 edition prints Non-payment/Non-Delivery and the 2024 edition prints Non-Payment/Non-Delivery.",
      reviewerNote:
        "The label difference is treated as vocabulary. No category boundary change is inferred.",
      findingStatus: "draft",
    },
    {
      id: "changed-10",
      block: "changed",
      title: "Business email compromise complaints stay level while reported losses fall",
      summary:
        "The 2024 report lists 21,442 business email compromise complaints and $2,770,151,146 in losses. The 2023 report lists 21,489 complaints and $2,946,830,270 in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "The second-costliest type of crime was business e-mail compromise (BEC), with 21,489 complaints amounting to $2.9 billion in reported losses.", 3),
        evidence("previous", "In 2023, the IC3 received 21,489 BEC complaints with adjusted losses over 2.9 billion.", 11),
        evidence("previous", "BEC 21,489", 20),
        evidence("previous", "BEC $2,946,830,270", 21),
        evidence("current", "Business Email Compromise 21,442 21,489 21,832", 18),
        evidence("current", "Business Email Compromise $2,770,151,146 $2,946,830,270 $2,742,354,049", 19),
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
        "Unit: complaints and adjusted losses in US dollars. Denominator: none; category totals. Window: 2023 against 2024, with 2022 in the 2024 table. Definition: the 2023 overview's prose rounds the loss figure to 2.9 billion; the table value $2,946,830,270 is used for the comparison, and the 2024 edition's table carries the same 2023 value.",
      reviewerNote:
        "The 2024 edition spells the category out in full where the 2023 table used BEC. The 2023 narrative's rounded figure is not used for the numeric comparison.",
      findingStatus: "draft",
    },
    {
      id: "changed-11",
      block: "changed",
      title: "Confidence and romance fraud complaints and reported losses rise slightly",
      summary:
        "The 2024 report lists 17,910 confidence and romance fraud complaints and $672,009,052 in losses. The 2023 report lists 17,823 complaints and $652,544,805 in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "Confidence/Romance 17,823", 20),
        evidence("previous", "Confidence/Romance $652,544,805", 21),
        evidence("current", "Confidence Fraud/Romance 17,910 17,823 19,021", 18),
        evidence("current", "Confidence Fraud/Romance $672,009,052 $652,544,805 $735,882,192", 19),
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
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024, with 2022 in the 2024 table. Definition: the same crime type in both editions. The 2022 figure in the 2024 table is higher than 2024 on both measures.",
      reviewerNote:
        "The label difference is treated as vocabulary. No substantive change to the category's scope is inferred from it.",
      findingStatus: "draft",
    },
    {
      id: "changed-12",
      block: "changed",
      title: "Credit card and check fraud complaints fall while reported losses rise",
      summary:
        "The 2024 report lists 12,876 credit card and check fraud complaints and $199,889,841 in losses. The 2023 report lists 13,718 complaints and $173,627,614 in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "Credit Card/Check Fraud 13,718", 20),
        evidence("previous", "Credit Card/Check Fraud $173,627,614", 21),
        evidence("current", "Credit Card/Check Fraud 12,876 13,718 22,985", 18),
        evidence("current", "Credit Card/Check Fraud $199,889,841 $173,627,614 264,148,905", 19),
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
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024, with 2022 in the 2024 table. Definition: the crime type as assigned by IC3 analysts. The 2024 table prints its 2022 loss value without a currency sign.",
      reviewerNote:
        "The missing currency sign on the 2022 value is how the 2024 table prints it, and the quote keeps that.",
      findingStatus: "draft",
    },
    {
      id: "changed-13",
      block: "changed",
      title: "Ransomware complaints rise while reported losses fall",
      summary:
        "The 2024 report lists 3,156 ransomware complaints and $12,473,156 in adjusted losses. The 2023 report lists 2,825 complaints and $59,641,384 in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "After a brief downturn in 2022, ransomware incidents were again on the rise with over 2,825 complaints. This represents an increase of 18% from 2022. Reported losses rose 74%, from $34.3 million to $59.6 million.", 3),
        evidence("previous", "Ransomware 2,825", 20),
        evidence("previous", "Ransomware* $59,641,384", 21),
        evidence("current", "ransomware was again the most pervasive threat to critical infrastructure, with complaints rising 9% from 2023.", 3),
        evidence("current", "Ransomware 3,156 2,825 2,385", 18),
        evidence("current", "Ransomware $12,473,156 $59,641,384 $34,353,237", 19),
      ],
      terms: [],
      question:
        "Which complaints does the 2024 introduction's 9 percent describe, all ransomware complaints or only those from critical-infrastructure organisations, and how does it relate to the 11.7 percent that the three-year table's totals give?",
      placeholder: false,
      classification: "substantive",
      topic: "Ransomware",
      dimensions: ["scale"],
      previousAssessment:
        "The 2023 introduction states that ransomware incidents were on the rise with over 2,825 complaints and that reported losses rose 74 percent, from $34.3 million to $59.6 million. The 2023 crime-type tables record 2,825 complaints and $59,641,384 in losses.",
      currentAssessment:
        "The 2024 crime-type tables record 3,156 complaints and $12,473,156 in losses, and the 2024 introduction states that ransomware was again the most pervasive threat to critical infrastructure, with complaints rising 9 percent from 2023.",
      change:
        "The complaint count rises from 2,825 to 3,156 and the reported loss total falls from $59,641,384 to $12,473,156. The 2024 three-year table's totals work out to an 11.7 percent rise in complaints. The 2024 introduction states complaints rising 9 percent from 2023 in a sentence about critical infrastructure, without saying which complaints it counts, so the two percentages are not shown to measure the same thing.",
      significance:
        "Ransomware is the category the 2024 introduction singles out for critical infrastructure, and the loss measure in both editions is flagged by the reports as incomplete.",
      numericNote:
        "Unit: complaints and adjusted losses in US dollars from the crime-type tables. Denominator: none; category totals. Window: 2023 against 2024, with 2022 in the 2024 table. Definition: both editions footnote that ransomware adjusted losses exclude lost business, time, wages, files and equipment and third-party remediation, and that entities which report no loss create an artificially low rate. The 3,156 count is also shown on p. 9 of the 2024 report.",
      reviewerNote:
        "The 9 percent in the 2024 introduction on p. 3 sits in a sentence about critical infrastructure and does not say which complaints it counts. The 11.7 percent is this page's arithmetic on the table's totals (3,156 against 2,825), not a figure the report states. The table figures are used here and the question of which complaints the 9 percent covers is left open for a person. A figure of 2,705 that an earlier draft used for this category belongs to the Overpayment row on the same page. The loss footnote in the 2024 report is on p. 10 and in the table itself.",
      findingStatus: "draft",
    },
    {
      id: "changed-14",
      block: "changed",
      title: "Complainants aged 60 and older account for more complaints and more reported losses",
      summary:
        "The 2024 report lists 147,127 complaints and $4.8 billion in losses for complainants aged 60 and older. The 2023 report lists 101,068 complaints and $3.4 billion in losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "60+ 101,068 Complaints, $3.4 Billion losses", 17),
        evidence("current", "60+: 147,127 complaints, $4.8 billion in losses.", 8),
      ],
      terms: [],
      question:
        "Should the finding use the 60 and older cohort totals, or the 2024 report's narrower elder-fraud analysis, given that the two are not interchangeable?",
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
        "The 2024 report's own introduction names this group first among its headline judgements, so the movement is part of how the report frames the year.",
      numericNote:
        "Unit: complaints and losses in US dollars from the age-group tables. Denominator: none; cohort totals. Window: 2023 against 2024. Definition: complaints that carry an associated age range. Both editions state that complaints without an age range are excluded from these tables, so the cohort totals do not cover every complaint.",
      reviewerNote:
        "The 2024 report's elder-fraud section on pp. 26 to 33 and its 60 and older panel on p. 27 give a different set of measures, including 46 percent more complaints and 43 percent more losses. Those are not the same measure as the age-group table and are not compared here. The 2023 age-group table is on p. 17 and its footnote is on the same page.",
      findingStatus: "draft",
    },
    {
      id: "changed-15",
      block: "changed",
      title: "The 2024 report publishes a cyber-enabled fraud total that was not found by text match in the 2023 report",
      summary:
        "The 2023 report names the costliest crime types one by one. The 2024 report publishes a Cyber-Enabled Fraud total covering 333,981 complaints and $13.7 billion in losses.",
      category: "scope",
      quotes: [
        evidence("previous", "The past year, investment fraud was once again the costliest type of crime tracked by IC3.", 3),
        evidence(
          "current",
          "Chart describes totals for crime types generally considered to be cyber-enabled fraud: 333,981 complaints; $13.7 billion in losses; 38% of 2024 complaints received; 83% of 2024 losses.",
          11,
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
        "The 2024 report publishes a Cyber-Enabled Fraud section with a total of 333,981 complaints and $13.7 billion in losses, described as 83 percent of reported losses.",
      change:
        "The 2024 edition groups a set of crime types under a single fraud label and publishes an aggregate for it. The 2023 edition publishes the component crime types separately.",
      significance:
        "A reader of the 2024 report gets a fraud-wide total in one place. A fraud-wide total of this kind was not found by text match in the 2023 report.",
      numericNote:
        "Unit: complaints and losses in US dollars from the accessibility description of the 2024 chart. Denominator: 38% of 2024 complaints received and 83% of 2024 losses, as stated by the report. Window: 2024 only. Definition: the crime types the report says are generally considered to be cyber-enabled fraud. An equivalent aggregate was not found by text match in the 2023 edition (all 34 pages searched; see the reviewer note), so no year-over-year figure is computed here.",
      reviewerNote:
        "Absence check: searched all 34 pages of the 2023 report for cyber-enabled, a fraud-wide total and similar phrases. All 34 pages of the 2023 report returned text (p. 1 is a cover image whose only text is the running footer), so the search covered the whole document. Not found by text match: an aggregate of this kind. The one hit for cyber-enabled is on p. 15, in a sentence about law-enforcement operations in India, not an aggregate. The 2024 report's own list of included crime types is on p. 11. Confirm the basket before any year-over-year comparison is published.",
      findingStatus: "draft",
    },
    {
      id: "changed-16",
      block: "changed",
      title: "The 2024 report publishes a cyber-threat total on a different scope from the 2023 ransomware figure",
      summary:
        "The 2024 report publishes a Cyber Threats total of 263,455 complaints and $1.571 billion in losses. The 2023 report publishes 1,193 ransomware complaints from critical-infrastructure organisations.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "The IC3 received 1,193 complaints from organizations belonging to a critical infrastructure sector that were affected by a ransomware attack.",
          13,
        ),
        evidence("current", "CYBER THREATS in 2024 263,455 Complaints $1.571 billion in Losses Critical Infrastructure 4,878 Complaints", 12),
      ],
      terms: [],
      question:
        "Do these two figures measure the same thing, or should the page keep the cyber-threat aggregate and the 2023 critical-infrastructure ransomware figure apart?",
      placeholder: false,
      classification: "structural",
      topic: "Cyber threats aggregate",
      dimensions: ["framing"],
      previousAssessment:
        "The 2023 report gives a ransomware-specific figure for critical-infrastructure sectors, 1,193 complaints from organisations affected by a ransomware attack.",
      currentAssessment:
        "The 2024 report defines a Cyber Threats aggregate covering ransomware, viruses and malware, data breaches, denial-of-service attacks and other attack vectors, reporting 263,455 complaints, $1.571 billion in losses and 4,878 critical-infrastructure complaints.",
      change:
        "The 2024 edition reports a broader, cyber-threat-wide total with a separate critical-infrastructure count inside it. The 2023 edition reports a narrower ransomware-only figure.",
      significance:
        "The two editions give a reader a similar-sounding number in very different scopes, so the two are not read against each other on this page.",
      numericNote:
        "Unit: complaints and losses in US dollars. Denominator: none; totals for the defined scope. Window: 2023 against 2024, but the scopes differ. Definition: the 2024 cyber-threat scope includes several attack vectors and covers all sectors; the 2023 figure covers ransomware only and only critical-infrastructure organisations.",
      reviewerNote:
        "These two figures are not compared as a year-over-year pair. The 2024 critical-infrastructure count of 4,878 covers cyber threats as a group; the 2023 figure of 1,193 covers ransomware only. Absence check: searched all 34 pages of the 2023 report for Cyber Threats and for a critical-infrastructure aggregate. All 34 pages of the 2023 report returned text (p. 1 is a cover image whose only text is the running footer), so the search covered the whole document. Not found by text match: a Cyber Threats aggregate. The phrase cyber threat appears only in generic sentences on p. 3, and the only critical-infrastructure complaint count found is the ransomware figure on p. 13.",
      findingStatus: "draft",
    },
    {
      id: "changed-17",
      block: "changed",
      title: "The 2024 report gives elder fraud and cryptocurrency fraud their own sections",
      summary:
        "The 2023 report covers older complainants and cryptocurrency inside its investment and age-group material. The 2024 report gives each its own section.",
      category: "structure",
      quotes: [
        evidence("previous", "INVESTMENT", 12),
        evidence("current", "2024 IC3 ELDER FRAUD", 26),
        evidence("current", "2024 IC3 CRYPTOCURRENCY FRAUD", 34),
      ],
      terms: [],
      question:
        "What does the 2024 report assess in these two sections that the 2023 report's material does not cover?",
      placeholder: false,
      classification: "structural",
      topic: "Dedicated report sections",
      dimensions: ["framing"],
      previousAssessment:
        "No elder-fraud section and no cryptocurrency-fraud section were found in the 2023 report by text match (see the reviewer note). Older complainants appear in the age-group table on p. 17, and cryptocurrency appears in the investment section on p. 12 and as a descriptor in the tables on pp. 20 and 21.",
      currentAssessment:
        "The 2024 report gives Elder Fraud a section on pp. 26 to 33 and Cryptocurrency Fraud a section on pp. 34 to 40.",
      change:
        "Two topics that the 2023 report covered inside other material get standalone sections in the 2024 report.",
      significance:
        "The section structure tells a reader where the report puts its attention, even where the underlying numbers are unchanged.",
      numericNote:
        "No single figure is compared here; this finding is about how the report is organised. Page references are the pages the section headings are printed on.",
      reviewerNote:
        "The topics themselves are not new. The 2023 age-group table and the 2023 investment section already carry the comparable figures, which are handled by changed-14 and changed-3. Absence check: searched all 34 pages of the 2023 report for elder fraud, cryptocurrency fraud and the related words. All 34 pages of the 2023 report returned text (p. 1 is a cover image whose only text is the running footer), so the search covered the whole document. Not found by text match: the phrase elder fraud on any page, the phrase cryptocurrency fraud on any page, or either heading in the 2023 contents on p. 2. Elder occurs once, on p. 3 (the elderly, in the introduction); older adults occurs on pp. 15 and 34; cryptocurrency occurs on pp. 11, 12, 20, 21 and 34, in the investment section, the tables and the announcements list. The 2024 headings are on pp. 26 and 34, and the 2024 contents on p. 2 lists both.",
      findingStatus: "draft",
    },
    {
      id: "changed-18",
      block: "changed",
      title: "The ransomware variant ranking covers a different population in each edition",
      summary:
        "The 2023 report ranks the ransomware variants that affected critical-infrastructure members. The 2024 report ranks the variants by IC3 complaints.",
      category: "scope",
      quotes: [
        evidence(
          "previous",
          "The five top ransomware variants reported to the IC3 that affected a member of a critical infrastructure sector were Lockbit, ALPHV/Blackcat, Akira, Royal, and Black Basta",
          14,
        ),
        evidence("current", "Top Five Ransomware Variants by IC3 Complaints", 12),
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
        "Two of the variants in the 2024 ranking do not appear in the 2023 list, which reads as a shift in threat until the different scope is taken into account.",
      numericNote:
        "Unit: variant names in a top-five ranking. Denominator: none; the ranking covers a named population. Window: 2023 against 2024. Definition: the 2023 ranking is limited to critical-infrastructure sectors and the 2024 ranking counts IC3 complaints, so the two populations differ.",
      reviewerNote:
        "The underlying chart populations should be checked before this is described as a change in which variants lead. The 2024 accessibility description on p. 12 gives the same five variants.",
      findingStatus: "draft",
    },
    {
      id: "changed-19",
      block: "changed",
      title: "Both editions warn that crime types and losses can change as cases are worked",
      summary:
        "The 2023 appendix states that crime types and losses can be variable and can evolve. The 2024 appendix carries the same warning in a different wording.",
      category: "structure",
      quotes: [
        evidence("previous", "Crime Types and losses can be variable and can evolve", 33),
        evidence("current", "is variable and can evolve", 44),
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
    },
    {
      id: "changed-20",
      block: "changed",
      title: "The 2024 three-year tables carry no descriptor rows, and a wallet descriptor was not found by text match",
      summary:
        "The 2023 tables end with a descriptor block listing Cryptocurrency and Cryptocurrency Wallet complaints and losses. The 2024 three-year tables carry no descriptor rows.",
      category: "structure",
      quotes: [
        evidence("previous", "Descriptors* Cryptocurrency 43,653 Cryptocurrency Wallet 25,815", 20),
        evidence("current", "Descriptor** Cryptocurrency 149,686", 9),
        evidence("current", "Descriptor** Cryptocurrency $9,322,335,911", 10),
      ],
      terms: [],
      question:
        "Why are the descriptor rows not in the 2024 main tables, and is the wallet descriptor reported anywhere in the 2024 report under another name?",
      placeholder: false,
      classification: "structural",
      topic: "Crime-type table descriptors",
      dimensions: ["framing"],
      previousAssessment:
        "The 2023 complaint table on p. 20 ends with a descriptor block giving Cryptocurrency 43,653 complaints and Cryptocurrency Wallet 25,815, and the loss table on p. 21 gives the matching loss figures, with a footnote that descriptors are available only after another crime type has been selected.",
      currentAssessment:
        "The 2024 three-year crime-type tables on pp. 18 and 19 carry no descriptor rows. The report keeps a Cryptocurrency descriptor in the summary panels on pp. 9 and 10, where the loss figure is $9,322,335,911.",
      change:
        "The set of 26 crime types is the same in both editions. What changes is that the descriptor rows are not part of the 2024 three-year tables, and no wallet descriptor was found by text match in the 2024 report.",
      significance:
        "A reader who used the 2023 tables to find wallet figures will not find them in the 2024 tables.",
      numericNote:
        "Unit: complaints and losses in US dollars from the descriptor rows. Denominator: none; descriptor totals, which sit on top of the crime types rather than replacing them. Window: 2023 against 2024. Definition: IC3's own footnote says descriptors relate to the medium or tool used to facilitate the crime and are available only after a crime type has been selected.",
      reviewerNote:
        "Absence check: searched all 47 pages of the 2024 report for Cryptocurrency Wallet and for wallet on its own. Every page returned text (p. 1 is a cover image whose only text is the running footer), so the search covered the whole document. Not found by text match: wallet on any page. The word descriptor occurs on pp. 9, 10, 28, 29, 37 and 38, each time for the Cryptocurrency descriptor. This is recorded as not found, not as a removal, and a person should confirm it before it is read as one.",
      findingStatus: "draft",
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
    { topic: "Overall complaints and reported losses", previousPages: [3, 7, 16], currentPages: [3, 4, 7], result: "changed", itemId: "changed-1", reviewed: false, note: "Exact quote and page confirmed against both PDFs. A person should check the framing of the loss increase before the page is marked reviewed." },
    { topic: "Investment fraud", previousPages: [3, 12, 20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-2", reviewed: false, note: "Table values confirmed in both editions. Category definitions still open." },
    { topic: "Cryptocurrency investment fraud", previousPages: [12], currentPages: [35, 36, 37, 38], result: "changed", itemId: "changed-3", reviewed: false, note: "Inclusion rules across the two editions are not shown to be identical. The 2024 report's 47 percent matches the arithmetic on the two published loss totals ($3.96 billion to $5.8 billion is 46.5 percent)." },
    { topic: "Extortion", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-4", reviewed: false, note: "Table values confirmed in both editions." },
    { topic: "Personal data breach", previousPages: [20, 21], currentPages: [9, 10, 12, 18, 19], result: "changed", itemId: "changed-5", reviewed: false, note: "Kept separate from the Data Breach category. Table values confirmed in both editions." },
    { topic: "Phishing and spoofing", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-6", reviewed: false, note: "Table values confirmed in both editions." },
    { topic: "Employment fraud", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-7", reviewed: false, note: "Table values confirmed in both editions." },
    { topic: "Tech support fraud", previousPages: [3, 15, 20, 21], currentPages: [9, 10, 11, 18, 19], result: "changed", itemId: "changed-8", reviewed: false, note: "Table values confirmed in both editions." },
    { topic: "Non-payment and non-delivery", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-9", reviewed: false, note: "Label capitalisation treated as vocabulary only." },
    { topic: "Business email compromise", previousPages: [3, 11, 20, 21], currentPages: [9, 10, 15, 18, 19], result: "changed", itemId: "changed-10", reviewed: false, note: "Table values used for the comparison; the 2023 narrative rounds the same figure. A person should decide whether a near-flat complaint count is worth a finding of its own." },
    { topic: "Confidence and romance fraud", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-11", reviewed: false, note: "Label change treated as vocabulary only." },
    { topic: "Credit card and check fraud", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "changed", itemId: "changed-12", reviewed: false, note: "Table values confirmed in both editions." },
    { topic: "Ransomware", previousPages: [3, 13, 14, 20, 21], currentPages: [3, 9, 10, 12, 15, 18, 19], result: "changed", itemId: "changed-13", reviewed: false, note: "The 2024 introduction's 9 percent on p. 3 sits in a sentence about critical infrastructure and does not say which complaints it counts; the table's 3,156 and 2,825 give 11.7 percent. The table figures are used; a person should decide which complaints the 9 percent covers." },
    { topic: "Complainants aged 60 and older", previousPages: [3, 17], currentPages: [3, 8, 26, 27, 28, 29, 30, 31, 32, 33], result: "changed", itemId: "changed-14", reviewed: false, note: "Both editions exclude complaints without an associated age range. The 2024 elder-fraud section measures a different set and is not compared with the age-group table." },
    { topic: "Cyber-enabled fraud aggregate", previousPages: [], currentPages: [11], result: "structural", itemId: "changed-15", reviewed: false, note: "An equivalent aggregate was not found by text match in the 2023 report; all 34 pages returned text. The category basket needs to be confirmed before any year-over-year comparison." },
    { topic: "Cyber threats aggregate", previousPages: [13, 14], currentPages: [12, 15], result: "structural", itemId: "changed-16", reviewed: false, note: "The 2024 aggregate and the 2023 ransomware-only figure are not the same measure and are not compared." },
    { topic: "Dedicated report sections", previousPages: [12, 17], currentPages: [26, 34], result: "structural", itemId: "changed-17", reviewed: false, note: "Standalone elder-fraud and cryptocurrency-fraud sections were not found by text match in the 2023 report (all 34 pages searched); the topics they cover are in the 2023 report." },
    { topic: "Ransomware variant rankings", previousPages: [14], currentPages: [12], result: "structural", itemId: "changed-18", reviewed: false, note: "The stated populations differ. The underlying chart populations should be checked before this is read as a change in which variants lead." },
    { topic: "Data and methodology caveats", previousPages: [30, 31, 32, 33], currentPages: [41, 42, 43, 44], result: "structural", itemId: "changed-19", reviewed: false, note: "The caveats are continuous; the appendix lettering changes between the editions." },
    { topic: "Crime-type table descriptors", previousPages: [20, 21], currentPages: [9, 10, 18, 19], result: "structural", itemId: "changed-20", reviewed: false, note: "The 2024 three-year tables carry no descriptor rows and no wallet descriptor was found by text match. Not published as a removal; a person should confirm." },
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
    { topic: "Cryptocurrency descriptor", previousPages: [20, 21], currentPages: [9, 10, 35], result: "changed", reviewed: false, note: "The 2023 edition lists 43,653 complaints and $3,809,090,856 in losses. The 2024 report lists 149,686 complaints and $9,322,335,911 and states a 66 percent increase in losses without naming its baseline. The 2023 descriptor total is $3,809,090,856, and the basis of the percentage is open. Not written up as a finding." },
    { topic: "Cryptocurrency wallet descriptor", previousPages: [20, 21], currentPages: [], result: "not-found", reviewed: false, note: "Present in the 2023 tables on pp. 20 and 21. All 47 pages of the 2024 report were searched and the phrase does not appear. Recorded as not found by text match rather than dropped; a person should confirm before it is read as a removal." },
    { topic: "Recovery Asset Team", previousPages: [3, 9, 10], currentPages: [13, 15, 17], result: "changed", reviewed: false, note: "Both editions report Financial Fraud Kill Chain outcomes on different measures: the 2023 edition gives 3,008 incidents, $758.05 million in potential losses, a $538.39 million monetary hold and a 71 percent success rate; the 2024 report gives 3,020 complaints, $848.4 million attempted theft, $469.1 million frozen domestically and $92.5 million internationally, and a 66 percent success rate. The two sets are not the same measure, so no comparison is published." },
    { topic: "State and international complaint geography", previousPages: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29], currentPages: [16, 17, 18, 19, 20, 21, 22, 23, 32, 33, 39, 40], result: "changed", reviewed: false, note: "Both editions publish international complaint country tables and state complaint tables. The 2024 report also gives state loss tables. Rankings and denominators were not compared entry by entry in this pass." },
    { topic: "Definitions", previousPages: [30, 31, 32], currentPages: [42, 43], result: "changed", reviewed: false, note: "Both editions publish a definitions appendix. The wording was not compared term by term in this pass." },
    { topic: "Public service announcements and educational material", previousPages: [34], currentPages: [45, 46, 47], result: "changed", reviewed: false, note: "The 2023 edition lists published announcements in Appendix C on p. 34. The 2024 report lists them in Appendix D on pp. 45 and 46 and adds an educational-materials appendix on p. 47. Individual entries were not compared." },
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
      text: "The 2025 report lists 3,611 ransomware complaints and more than $32 million in losses; the 2024 report lists 3,156 complaints and $12.473 million in adjusted losses.",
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
      summary: "The 2025 report lists 3,611 ransomware complaints and more than $32 million in losses. The 2024 report lists 3,156 complaints and $12,473,156 in adjusted losses.",
      category: "numbers",
      quotes: [
        evidence("previous", "Ransomware 3,156 2,825 2,385", 18),
        evidence("previous", "Ransomware * $12,473,156", 10),
        evidence("current", "Ransomware 3,611", 7),
        evidence("current", "Ransomware $32,320,105 $12,473,156 $59,641,384", 26),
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
