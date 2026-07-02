"use client";

import React from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import CalibratingPlaceholder from "./CalibratingPlaceholder";
import { Compass, Sparkles, Heart, AlertTriangle, Clock, EyeOff } from "lucide-react";

export default function DesiresFearsView() {
  const { synthesis } = useAnalysisStore();

  if (!synthesis || !synthesis.coreDesires || !synthesis.coreFears) {
    return (
      <CalibratingPlaceholder
        title="Calibrating Desires & Fears"
        description="The Council is cross-referencing your defense mechanisms and choices to isolate your primary creative desires and core fears."
      />
    );
  }

  const getDesireIcon = (title: string) => {
    const lowTitle = title.toLowerCase();
    if (lowTitle.includes("mean")) return <Sparkles className="w-4 h-4 text-emerald-400" />;
    if (lowTitle.includes("free") || lowTitle.includes("auto")) return <Compass className="w-4 h-4 text-emerald-400" />;
    return <Heart className="w-4 h-4 text-emerald-400" />;
  };

  const getFearIcon = (title: string) => {
    const lowTitle = title.toLowerCase();
    if (lowTitle.includes("misunder") || lowTitle.includes("seen")) return <EyeOff className="w-4 h-4 text-red-400" />;
    if (lowTitle.includes("time") || lowTitle.includes("waste")) return <Clock className="w-4 h-4 text-red-400" />;
    return <AlertTriangle className="w-4 h-4 text-red-400" />;
  };

  return (
    <div className="w-full space-y-6 animate-fade-in p-2">
      <div className="border-b border-white/5 pb-4">
        <h2 className="text-xl font-serif text-amber-200 uppercase tracking-widest">Desires & Fears</h2>
        <p className="text-xs text-slate-400 font-light mt-1">
          The core underlying motivators and psychological obstacles driving your creative expression.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl">
        {/* Core Desires */}
        <div className="glass-morphic border border-emerald-500/10 bg-emerald-950/5 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-emerald-500/10">
            <Heart className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold tracking-wider uppercase text-emerald-400">Core Desires</h3>
          </div>

          <div className="space-y-4">
            {synthesis.coreDesires.map((desire, idx) => (
              <div key={idx} className="flex gap-3 items-start bg-emerald-950/10 border border-emerald-500/5 rounded-xl p-3.5 hover:bg-emerald-950/20 transition-all">
                <div className="mt-0.5 shrink-0 bg-emerald-500/10 border border-emerald-500/10 rounded p-1">
                  {getDesireIcon(desire.title)}
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs font-semibold text-emerald-300 font-mono uppercase tracking-wider">{desire.title}</h4>
                  <p className="text-xs text-slate-300 font-sans font-light leading-relaxed">
                    {desire.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Core Fears */}
        <div className="glass-morphic border border-red-500/10 bg-red-950/5 rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-red-500/10">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <h3 className="text-sm font-semibold tracking-wider uppercase text-red-400">Core Fears</h3>
          </div>

          <div className="space-y-4">
            {synthesis.coreFears.map((fear, idx) => (
              <div key={idx} className="flex gap-3 items-start bg-red-950/10 border border-red-500/5 rounded-xl p-3.5 hover:bg-red-950/20 transition-all">
                <div className="mt-0.5 shrink-0 bg-red-500/10 border border-red-500/10 rounded p-1">
                  {getFearIcon(fear.title)}
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-xs font-semibold text-red-300 font-mono uppercase tracking-wider">{fear.title}</h4>
                  <p className="text-xs text-slate-400 font-sans font-light leading-relaxed">
                    {fear.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
