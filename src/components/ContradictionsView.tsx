"use client";

import React from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import { HelpCircle, RefreshCw, AlertTriangle } from "lucide-react";

export default function ContradictionsView() {
  const { evidenceVault } = useAnalysisStore();
  const contradictions = evidenceVault.contradictions || [];

  return (
    <div className="w-full space-y-6 animate-fade-in p-2">
      <div className="border-b border-white/5 pb-4">
        <h2 className="text-xl font-serif text-amber-200 uppercase tracking-widest">Contradictions</h2>
        <p className="text-xs text-slate-400 font-light mt-1">
          Inconsistencies, paradoxes, and competing creative motivations identified in your dialogue.
        </p>
      </div>

      {contradictions.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 max-w-3xl">
          {contradictions.map((ct, idx) => (
            <div
              key={idx}
              className="glass-morphic border border-amber-500/10 hover:border-amber-500/20 rounded-xl p-5 flex items-start gap-4 transition-all duration-300"
            >
              <div className="mt-1 bg-amber-500/5 border border-amber-500/10 rounded-xl p-2.5 shrink-0 flex items-center justify-center">
                <RefreshCw className="w-4 h-4 text-amber-400 animate-spin [animation-duration:12s]" />
              </div>
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest">
                  Paradox {idx + 1}
                </span>
                <p className="text-sm font-serif italic text-slate-200 leading-relaxed font-light">
                  "{ct}"
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full py-16 text-center border border-dashed border-white/5 rounded-2xl bg-stone-950/10 flex flex-col items-center justify-center max-w-3xl">
          <HelpCircle className="w-8 h-8 text-slate-600 mb-3" />
          <h3 className="text-sm font-medium text-slate-400 mb-1">No Contradictions Identified</h3>
          <p className="text-xs text-slate-500 font-light max-w-xs leading-relaxed">
            The Council has not yet detected structural paradoxes in your behaviors. Share more about your creative conflicts, fears, and compromises to reveal them.
          </p>
        </div>
      )}
    </div>
  );
}
