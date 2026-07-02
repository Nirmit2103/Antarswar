"use client";

import React from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import CalibratingPlaceholder from "./CalibratingPlaceholder";
import { Quote, AlertTriangle, Compass, Sparkles, RefreshCw } from "lucide-react";

export default function FinalSynthesisView() {
  const { synthesis, resetSession } = useAnalysisStore();

  if (!synthesis) {
    return (
      <CalibratingPlaceholder
        title="Calibrating Final Synthesis"
        description="The Council is compiling the final creative dynamic. Continue answering the Messenger's questions to complete the mapping."
      />
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-fade-in p-2">
      {/* 1. Header Banner & Title Reveal */}
      <div className="text-center space-y-4 relative py-8 border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03),transparent_75%)] pointer-events-none" />
        <span className="text-[10px] font-semibold tracking-[0.4em] text-amber-500 uppercase block">
          Creative Identity Calibrated
        </span>
        <h1 className="text-3xl md:text-5xl font-serif italic text-glow-accent text-white uppercase tracking-wider py-2">
          {synthesis.title}
        </h1>
        <span className="text-[10px] text-slate-500 font-mono">
          ANTARSWAR SYNTHESIS • PROFILE CALIBRATION v2.0
        </span>
      </div>

      {/* 2. Core Question (The Climax) */}
      <div className="relative py-12 px-6 glass-morphic border border-amber-500/10 rounded-2xl text-center shadow-xl overflow-hidden bg-[linear-gradient(to_bottom,rgba(212,175,55,0.01),transparent)]">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-orange-500/5 blur-xl pointer-events-none" />
        <div className="relative max-w-2xl mx-auto space-y-4">
          <span className="text-[9px] font-mono tracking-[0.4em] text-amber-500/60 uppercase block">
            The Core Question
          </span>
          <h2 className="text-xl md:text-3xl font-serif italic text-amber-100 tracking-wide font-light leading-relaxed px-4 text-glow">
            "{synthesis.coreQuestion}"
          </h2>
        </div>
      </div>

      {/* 3. Observation & Shadow Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Observations Card */}
        <div className="glass-morphic border border-white/5 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-white/5">
            <Quote className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-semibold tracking-wider uppercase text-slate-400">
              The Observation
            </h3>
          </div>
          <div className="space-y-4 text-slate-300 font-serif italic leading-relaxed text-sm">
            {synthesis.observation.map((sentence, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <span className="text-[10px] font-mono text-amber-400 bg-amber-500/5 border border-amber-500/10 px-2 py-0.5 rounded shrink-0">
                  0{idx + 1}
                </span>
                <p>"{sentence}"</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shadow Card */}
        <div className="glass-morphic border border-red-500/10 bg-red-950/5 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-red-500/10">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <h3 className="text-xs font-semibold tracking-wider uppercase text-red-400">
              The Shadow
            </h3>
          </div>
          <div className="space-y-4 text-slate-300 font-serif italic leading-relaxed text-sm">
            {synthesis.shadow.map((sentence, idx) => (
              <div key={idx} className="flex gap-3 items-start bg-red-500/5 border border-red-500/10 rounded-xl p-3.5">
                <p>"{sentence}"</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Presence Context (Bhavnath) */}
      <div className="glass-morphic border border-white/5 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-semibold tracking-wider uppercase text-slate-400">
              Creative Presence (Bhavnath)
            </h3>
          </div>
          <p className="text-xs text-slate-300 font-sans font-light leading-relaxed">
            {synthesis.bhavnath.explanation}
          </p>
        </div>
        <div className="shrink-0 flex flex-col items-center bg-amber-500/5 border border-amber-500/10 px-5 py-3 rounded-xl">
          <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest mb-1">State</span>
          <span className="text-sm font-serif italic text-amber-200 font-bold uppercase tracking-wider">
            {synthesis.bhavnath.state}
          </span>
        </div>
      </div>

      {/* 5. Reset analysis */}
      <div className="flex justify-center pt-4">
        <button
          onClick={resetSession}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors shadow-lg"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Begin New Mapping
        </button>
      </div>
    </div>
  );
}
