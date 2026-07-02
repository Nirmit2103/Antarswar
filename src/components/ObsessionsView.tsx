"use client";

import React from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import CalibratingPlaceholder from "./CalibratingPlaceholder";
import { Target, Flame, Activity, Compass } from "lucide-react";

export default function ObsessionsView() {
  const { synthesis } = useAnalysisStore();

  if (!synthesis || !synthesis.obsessions) {
    return (
      <CalibratingPlaceholder
        title="Calibrating Recurring Obsessions"
        description="The Council is currently analyzing the themes, symbols, and motifs in your stories to trace the gravity of your creative obsessions."
      />
    );
  }

  const getObsessionIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Target className="w-5 h-5 text-amber-400" />;
      case 1: return <Flame className="w-5 h-5 text-orange-400" />;
      case 2: return <Activity className="w-5 h-5 text-red-400" />;
      default: return <Compass className="w-5 h-5 text-yellow-400" />;
    }
  };

  const getFreqColor = (freq: string) => {
    switch (freq) {
      case "High": return "border-red-500/20 bg-red-500/5 text-red-400";
      case "Medium": return "border-orange-500/20 bg-orange-500/5 text-orange-400";
      case "Low": return "border-slate-500/20 bg-slate-500/5 text-slate-400";
      default: return "border-slate-500/20 bg-slate-500/5 text-slate-400";
    }
  };

  return (
    <div className="w-full space-y-6 animate-fade-in p-2">
      <div className="border-b border-white/5 pb-4">
        <h2 className="text-xl font-serif text-amber-200 uppercase tracking-widest">Recurring Obsessions</h2>
        <p className="text-xs text-slate-400 font-light mt-1">
          The ideas, goals, and projects that return to you across years, regardless of validation or visibility.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 max-w-3xl">
        {synthesis.obsessions.map((ob, idx) => {
          const gravityVal = ob.gravity || 50;
          return (
            <div
              key={idx}
              className="glass-morphic border border-white/5 hover:border-amber-500/10 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-white/5 border border-white/5 rounded-xl p-3 flex items-center justify-center shrink-0">
                  {getObsessionIcon(idx)}
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-medium text-white tracking-wide">{ob.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-light font-sans max-w-lg">
                    {ob.description}
                  </p>
                </div>
              </div>

              {/* Gravity & Frequency Indicators */}
              <div className="flex items-center gap-6 shrink-0 self-end sm:self-center">
                <div className="text-right">
                  <span className="block text-[8px] uppercase tracking-wider text-slate-500 mb-0.5">Frequency</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded border uppercase tracking-wider font-mono ${getFreqColor(ob.frequency)}`}>
                    {ob.frequency}
                  </span>
                </div>

                <div className="text-center relative">
                  <span className="block text-[8px] uppercase tracking-wider text-slate-500 mb-1">Gravity</span>
                  <div className="relative w-12 h-12 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90 absolute">
                      <circle cx="24" cy="24" r="19" className="stroke-stone-900 fill-none" strokeWidth="2.5" />
                      <circle
                        cx="24"
                        cy="24"
                        r="19"
                        className="stroke-amber-500/60 fill-none"
                        strokeWidth="2.5"
                        strokeDasharray={2 * Math.PI * 19}
                        strokeDashoffset={2 * Math.PI * 19 - (gravityVal / 100) * (2 * Math.PI * 19)}
                        strokeLinecap="round"
                        style={{ filter: "drop-shadow(0 0 3px rgba(245, 158, 11, 0.3))" }}
                      />
                    </svg>
                    <span className="text-[10px] font-mono text-amber-200 font-bold">{gravityVal}%</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
