export type SenderType = "messenger" | "user";

export interface Message {
  id: string;
  sender: SenderType;
  text: string;
  timestamp: string;
}

export interface EvidenceVault {
  behaviors: string[];
  stories: string[];
  contradictions: string[];
  tensions: string[];
  recurringThemes: string[];
  notableQuotes: string[];
  hypotheses: string[];
  changesOverTime: string[];
}

export interface AxisData {
  id: number;
  name: string;
  poleA: string;
  poleB: string;
  position: number;    // 0 - 100
  tension: number;     // 0 - 100
  confidence: number;  // 0 - 100
  evidence: string[];
}

export type BhavnathRating = "Hidden" | "Guarded" | "Present" | "Open" | "Unveiled";

export interface BhavnathState {
  state: BhavnathRating | null;
  explanation: string;
}

export interface Obsession {
  title: string;
  description: string;
  frequency: "High" | "Medium" | "Low";
  gravity: number; // 0-100
}

export interface CoreDesireOrFear {
  title: string;
  description: string;
}

export interface SynthesisReport {
  title: string;
  observation: string[]; // exactly 3 sentences
  shadow: string[];      // exactly 2 sentences
  coreQuestion: string;  // max 15 words
  bhavnath: BhavnathState;
  obsessions: Obsession[];
  coreDesires: CoreDesireOrFear[];
  coreFears: CoreDesireOrFear[];
}

export interface JournalEntry {
  id: string;
  date: string;
  text: string;
  tags: string[];
}

export interface APIKeysConfig {
  provider: "groq" | "gemini" | "openai";
}

export interface AnalysisSession {
  messages: Message[];
  evidenceVault: EvidenceVault;
  axes: Record<number, AxisData>;
  bhavnathState: BhavnathState;
  synthesis: SynthesisReport | null;
  isComplete: boolean;
  isProcessing: boolean;
  journal: JournalEntry[];
}

export const AXIS_DEFS: Record<number, { name: string; poleA: string; poleB: string }> = {
  1: { name: "Solitude ↔ Witness", poleA: "Solitude", poleB: "Witness" },
  2: { name: "Destination ↔ Journey", poleA: "Destination", poleB: "Journey" },
  3: { name: "Portal ↔ Sanctuary", poleA: "Portal", poleB: "Sanctuary" },
  4: { name: "Dictation ↔ Derivation", poleA: "Dictation", poleB: "Derivation" },
  5: { name: "Induced ↔ Inducer", poleA: "Induced", poleB: "Inducer" },
  6: { name: "Revolutionary ↔ Custodian", poleA: "Revolutionary", poleB: "Custodian" },
  7: { name: "Singular ↔ Collective", poleA: "Singular", poleB: "Collective" },
  8: { name: "Visible ↔ Invisible", poleA: "Visible", poleB: "Invisible" },
  9: { name: "Archaeologist ↔ Architect", poleA: "Archaeologist", poleB: "Architect" },
};


