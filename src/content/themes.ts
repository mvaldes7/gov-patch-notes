import type { Theme } from "./types";

// Plain topic names. Do not seed these from NIST CSF functions (Govern, Identify, Protect, Detect, Respond, Recover).
export const themes: Theme[] = [
  { id: "ransomware", label: "Ransomware", description: "Extortion attacks that lock or leak an organization's data." },
  { id: "china", label: "China", description: "Cyber activity attributed to China or Chinese state-linked actors." },
  { id: "russia", label: "Russia", description: "Cyber activity attributed to Russia or Russian state-linked actors." },
  { id: "iran", label: "Iran", description: "Cyber activity attributed to Iran or Iranian state-linked actors." },
  { id: "north-korea", label: "North Korea", description: "Cyber activity attributed to North Korea or North Korean state-linked actors." },
  { id: "critical-infrastructure", label: "Critical infrastructure", description: "Power, water, health care, transport and other services society relies on." },
  { id: "telecommunications", label: "Telecommunications", description: "Phone, internet and network providers." },
  { id: "artificial-intelligence", label: "Artificial intelligence", description: "AI as a threat tool, a target, or a policy subject." },
  { id: "quantum-computing", label: "Quantum computing", description: "Quantum computing as a long-term security issue." },
  { id: "fraud-and-scams", label: "Fraud and scams", description: "Internet crime that targets individuals and businesses for money." },
  { id: "federal-cyber-policy", label: "Federal cyber policy", description: "Strategy, priorities and roles set by the federal government." },
];
