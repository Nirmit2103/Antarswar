"use client";

import React from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import { AXIS_DEFS } from "../types/analysis";

const AXIS_DESCRIPTIONS: Record<number, string> = {
  1: "Is creation complete in itself or fulfilled through reception?",
  2: "Is fulfillment found in completion or in making?",
  3: "Does creativity emerge from suffering or peace?",
  4: "Must meaning remain faithful to intention or belong to interpretation?",
  5: "Does inspiration arrive externally or originate internally?",
  6: "Challenge tradition or continue it?",
  7: "Does vision belong to one mind or many?",
  8: "Does authorship matter or is creation sufficient?",
  9: "Is work discovered or deliberately constructed?",
};

export default function TensionsView() {
  const { axes } = useAnalysisStore();
  const axisList = Object.values(axes);

  // Sort by tension intensity descending
  const sortedTensions = [...axisList].sort((a, b) => b.tension - a.tension);

  return (
    <div className="w-full space-y-6 animate-fade-in p-2">
      <div className="border-b border-white/5 pb-4">
        <h2 className="text-xl font-serif text-amber-200 uppercase tracking-widest">Core Tensions</h2>
        <p className="text-xs text-slate-400 font-light mt-1">
          Internal conflict and competing pulls between creative poles, ordered by intensity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl">
        {sortedTensions.map((axis) => {
          const intensity = axis.tension || 0;
          const confidence = axis.confidence || 0;
          return (
            <div
              key={axis.id}
              className="glass-morphic border border-white/5 hover:border-amber-500/10 rounded-xl p-5 flex flex-col justify-between gap-4 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-white/5 mb-3">
                  <h3 className="text-sm font-medium text-white tracking-wide">{AXIS_DEFS[axis.id]?.name || axis.name}</h3>
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
                    Axis {axis.id}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-light font-sans leading-relaxed">
                  {AXIS_DESCRIPTIONS[axis.id] || "Competing forces in your creative identity."}
                </p>
              </div>

              {/* Slider Representation */}
              <div className="space-y-2 mt-2">
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>{AXIS_DEFS[axis.id]?.poleA || axis.poleA}</span>
                  <span>{AXIS_DEFS[axis.id]?.poleB || axis.poleB}</span>
                </div>
                <div className="h-1 bg-stone-900 rounded-full relative overflow-visible">
                  {/* Highlighted active segment (around position) */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 border border-amber-300 shadow shadow-amber-500"
                    style={{ left: `${axis.position}%` }}
                  />
                </div>
              </div>

              {/* Tension Intensity Bar */}
              <div className="space-y-1.5 pt-2 border-t border-white/5">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-slate-500 uppercase tracking-wider">Tension Intensity</span>
                  <span className="text-amber-400 font-semibold">{intensity}/100</span>
                </div>
                <div className="h-1.5 bg-stone-950 rounded-full overflow-hidden border border-white/5">
                  <div
                    className="bg-gradient-to-r from-amber-600 to-orange-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${intensity}%` }}
                  />
                </div>
              </div>

              {/* Confidence status */}
              <div className="flex items-center justify-between text-[9px] text-slate-500 font-mono pt-1">
                <span>Confidence score: {confidence}%</span>
                <span>
                  {confidence >= 60 ? (
                    <span className="text-emerald-500/70 font-semibold uppercase tracking-wider">Calibrated</span>
                  ) : confidence > 0 ? (
                    <span className="text-amber-500/60 uppercase tracking-wider animate-pulse">Probing...</span>
                  ) : (
                    <span className="text-slate-600 uppercase tracking-wider">Dormant</span>
                  )}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
