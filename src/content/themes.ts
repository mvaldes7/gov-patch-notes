import type { LaunchTheme, Theme } from "./types";

// Plain topic names. Do not seed these from NIST CSF functions (Govern, Identify, Protect, Detect, Respond, Recover).
// The short lines are example text for the topic cards, not findings.
export const themes: Theme[] = [
  { id: "ransomware", label: "Ransomware", short: "Criminal and state-linked", description: "Extortion attacks that lock or leak an organization's data." },
  { id: "china", label: "China", short: "Cyber and technology competition", description: "Cyber activity attributed to China or Chinese state-linked actors." },
  { id: "russia", label: "Russia", short: "Cyber and influence", description: "Cyber activity attributed to Russia or Russian state-linked actors." },
  { id: "iran", label: "Iran", short: "Cyber activity", description: "Cyber activity attributed to Iran or Iranian state-linked actors." },
  { id: "north-korea", label: "North Korea", short: "Cyber activity", description: "Cyber activity attributed to North Korea or North Korean state-linked actors." },
  { id: "critical-infrastructure", label: "Critical infrastructure", short: "Power, water, transport", description: "Power, water, health care, transport and other services society relies on." },
  { id: "artificial-intelligence", label: "Artificial intelligence", short: "Threats and policy", description: "AI as a threat tool, a target, or a policy subject." },
  { id: "quantum-computing", label: "Quantum computing", short: "Risk and readiness", description: "Quantum computing as a long-term security issue." },
  { id: "fraud-and-scams", label: "Fraud and scams", short: "Complaints and losses", description: "Internet crime that targets individuals and businesses for money." },
  { id: "federal-cyber-policy", label: "Federal cyber policy", short: "Strategy and direction", description: "Strategy, priorities and roles set by the federal government." },
];

export const launchTheme: LaunchTheme = {
  title: "Cyber threat picture",
  description:
    "Four series that describe the U.S. cyber threat and the national response, from the intelligence community, law enforcement, the operator agency and the White House. They overlap on topics, not on scope.",
  // Held for later releases (ROADMAP X-3 and X-2).
  later: ["Telecommunications", "Spectrum", "Semiconductors", "AI governance"],
};
