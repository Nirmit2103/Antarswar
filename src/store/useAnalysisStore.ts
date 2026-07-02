import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Message, EvidenceVault, AxisData, BhavnathState, SynthesisReport, APIKeysConfig, JournalEntry } from "../types/analysis";

const INITIAL_AXES: Record<number, AxisData> = {
  1: { id: 1, name: "Solitude ↔ Witness", poleA: "Solitude", poleB: "Witness", position: 50, tension: 0, confidence: 0, evidence: [] },
  2: { id: 2, name: "Destination ↔ Journey", poleA: "Destination", poleB: "Journey", position: 50, tension: 0, confidence: 0, evidence: [] },
  3: { id: 3, name: "Portal ↔ Sanctuary", poleA: "Portal", poleB: "Sanctuary", position: 50, tension: 0, confidence: 0, evidence: [] },
  4: { id: 4, name: "Dictation ↔ Derivation", poleA: "Dictation", poleB: "Derivation", position: 50, tension: 0, confidence: 0, evidence: [] },
  5: { id: 5, name: "Induced ↔ Inducer", poleA: "Induced", poleB: "Inducer", position: 50, tension: 0, confidence: 0, evidence: [] },
  6: { id: 6, name: "Revolutionary ↔ Custodian", poleA: "Revolutionary", poleB: "Custodian", position: 50, tension: 0, confidence: 0, evidence: [] },
  7: { id: 7, name: "Singular ↔ Collective", poleA: "Singular", poleB: "Collective", position: 50, tension: 0, confidence: 0, evidence: [] },
  8: { id: 8, name: "Visible ↔ Invisible", poleA: "Visible", poleB: "Invisible", position: 50, tension: 0, confidence: 0, evidence: [] },
  9: { id: 9, name: "Archaeologist ↔ Architect", poleA: "Archaeologist", poleB: "Architect", position: 50, tension: 0, confidence: 0, evidence: [] },
};

const INITIAL_VAULT: EvidenceVault = {
  behaviors: [],
  stories: [],
  contradictions: [],
  tensions: [],
  recurringThemes: [],
  notableQuotes: [],
  hypotheses: [],
  changesOverTime: [],
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: "init",
    sender: "messenger",
    text: "Tell me about something you made that still returns to you when nobody is asking you to remember it.",
    timestamp: new Date().toISOString(),
  },
];

const INITIAL_JOURNAL: JournalEntry[] = [
  {
    id: "journal-1",
    date: "May 22, 2024 10:42 PM",
    text: "I realized I don't hate being seen. I hate being seen for something that isn't real.",
    tags: ["Insight", "Visibility", "Authenticity"],
  },
  {
    id: "journal-2",
    date: "May 18, 2024 08:15 PM",
    text: "I keep starting new projects when things get too serious.",
    tags: ["Pattern", "Exploration"],
  },
  {
    id: "journal-3",
    date: "May 15, 2024 09:30 PM",
    text: "When I create in peace, the work feels truest.",
    tags: ["Sanctuary", "Flow"],
  },
];

interface StoreState {
  messages: Message[];
  evidenceVault: EvidenceVault;
  axes: Record<number, AxisData>;
  bhavnathState: BhavnathState;
  synthesis: SynthesisReport | null;
  isComplete: boolean;
  isProcessing: boolean;
  apiKeys: APIKeysConfig;
  journal: JournalEntry[];
  
  // Actions
  addMessage: (text: string, sender: "messenger" | "user") => void;
  updateSessionState: (updates: {
    evidenceVault?: EvidenceVault;
    axes?: Record<number, AxisData>;
    bhavnathState?: BhavnathState;
    synthesis?: SynthesisReport | null;
    isComplete?: boolean;
  }) => void;
  setProcessing: (isProcessing: boolean) => void;
  updateAPIKeys: (keys: Partial<APIKeysConfig>) => void;
  resetSession: () => void;
  addJournalEntry: (text: string, tags: string[]) => void;
  deleteJournalEntry: (id: string) => void;
}

export const useAnalysisStore = create<StoreState>()(
  persist(
    (set) => ({
      messages: INITIAL_MESSAGES,
      evidenceVault: INITIAL_VAULT,
      axes: INITIAL_AXES,
      bhavnathState: { state: null, explanation: "" },
      synthesis: null,
      isComplete: false,
      isProcessing: false,
      apiKeys: {
        provider: "groq",
      },
      journal: INITIAL_JOURNAL,

      addMessage: (text, sender) =>
        set((state) => ({
          messages: [
            ...state.messages,
            {
              id: `${sender}-${Date.now()}`,
              sender,
              text,
              timestamp: new Date().toISOString(),
            },
          ],
        })),

      updateSessionState: (updates) =>
        set((state) => {
          let mergedAxes = state.axes;
          if (updates.axes) {
            mergedAxes = { ...state.axes };
            for (const key in updates.axes) {
              const numKey = Number(key);
              if (mergedAxes[numKey]) {
                mergedAxes[numKey] = {
                  ...mergedAxes[numKey],
                  ...updates.axes[numKey],
                };
              }
            }
          }
          return {
            evidenceVault: updates.evidenceVault ?? state.evidenceVault,
            axes: mergedAxes,
            bhavnathState: updates.bhavnathState ?? state.bhavnathState,
            synthesis: updates.synthesis !== undefined ? updates.synthesis : state.synthesis,
            isComplete: updates.isComplete ?? state.isComplete,
          };
        }),

      setProcessing: (isProcessing) => set({ isProcessing }),

      updateAPIKeys: (keys) =>
        set((state) => ({
          apiKeys: { ...state.apiKeys, ...keys },
        })),

      resetSession: () =>
        set({
          messages: [
            {
              id: `init-${Date.now()}`,
              sender: "messenger",
              text: "Tell me about something you made that still returns to you when nobody is asking you to remember it.",
              timestamp: new Date().toISOString(),
            },
          ],
          evidenceVault: INITIAL_VAULT,
          axes: INITIAL_AXES,
          bhavnathState: { state: null, explanation: "" },
          synthesis: null,
          isComplete: false,
          isProcessing: false,
          journal: INITIAL_JOURNAL,
        }),

      addJournalEntry: (text, tags) =>
        set((state) => {
          const now = new Date();
          const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          const dateStr = `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()} ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
          return {
            journal: [
              {
                id: `journal-${Date.now()}`,
                date: dateStr,
                text,
                tags,
              },
              ...state.journal,
            ],
          };
        }),

      deleteJournalEntry: (id) =>
        set((state) => ({
          journal: state.journal.filter((j) => j.id !== id),
        })),
    }),
    {
      name: "antarswar-session-store",
      partialize: (state) => ({
        messages: state.messages,
        evidenceVault: state.evidenceVault,
        axes: state.axes,
        bhavnathState: state.bhavnathState,
        synthesis: state.synthesis,
        isComplete: state.isComplete,
        apiKeys: state.apiKeys,
        journal: state.journal,
      }),
    }
  )
);
