"use client";

import React from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import CalibratingPlaceholder from "./CalibratingPlaceholder";
import { Sparkles, Compass } from "lucide-react";

export default function BhavnathView() {
  const { bhavnathState } = useAnalysisStore();

  if (!bhavnathState || !bhavnathState.state) {
    return (
      <CalibratingPlaceholder
        title="Calibrating Presence (Bhavnath)"
        description="The Council is measuring your sincerity, vulnerability, and engagement. Bhavnath represents your creative truthfulness."
      />
    );
  }

  const states = ["Hidden", "Guarded", "Present", "Open", "Unveiled"] as const;
  const activeIndex = states.indexOf(bhavnathState.state);
  
  // Define radii for the 5 concentric orbital rings
  const orbitRadii = [30, 50, 70, 90, 110];

  const getBhavnathColor = (state: string) => {
    switch (state) {
      case "Hidden": return "border-red-500/20 text-red-400 bg-red-500/5";
      case "Guarded": return "border-orange-500/20 text-orange-400 bg-orange-500/5";
      case "Present": return "border-amber-500/20 text-amber-400 bg-amber-500/5";
      case "Open": return "border-teal-500/20 text-teal-400 bg-teal-500/5";
      case "Unveiled": return "border-emerald-500/20 text-emerald-400 bg-emerald-500/5";
      default: return "border-slate-500/20 text-slate-400 bg-white/5";
    }
  };

  const getOrbitStroke = (idx: number) => {
    if (idx === activeIndex) return "stroke-amber-400 opacity-60 stroke-[1.5px]";
    return "stroke-slate-800 opacity-20 stroke-[0.75px] stroke-dasharray-[2,4]";
  };

  return (
    <div className="w-full space-y-6 animate-fade-in p-2">
      <div className="border-b border-white/5 pb-4">
        <h2 className="text-xl font-serif text-amber-200 uppercase tracking-widest">Bhavnath Presence</h2>
        <p className="text-xs text-slate-400 font-light mt-1">
          Your level of creative presence, sincerity, and willingness to confront inner contradictions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center max-w-5xl">
        {/* Orbital concentric map (5 columns) */}
        <div className="md:col-span-5 flex justify-center items-center h-[260px] md:h-[300px] glass-morphic border border-white/5 rounded-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.02),transparent_70%)] pointer-events-none" />
          
          <svg viewBox="0 0 260 260" className="w-full h-full max-w-[240px]">
            {/* Center Glowing Sun */}
            <circle cx="130" cy="130" r="10" className="fill-amber-500/10 stroke-amber-400/80 stroke-1" style={{ filter: "drop-shadow(0 0 8px rgba(245, 158, 11, 0.6))" }} />
            <circle cx="130" cy="130" r="4" className="fill-white" />

            {/* Concentric rings */}
            {orbitRadii.map((radius, idx) => (
              <circle
                key={radius}
                cx="130"
                cy="130"
                r={radius}
                fill="none"
                className={getOrbitStroke(idx)}
                strokeDasharray={idx === activeIndex ? "none" : "3,3"}
              />
            ))}

            {/* Orbiting planet for active state */}
            {activeIndex !== -1 && (
              <g className="animate-spin [animation-duration:20s] origin-[130px_130px]">
                <circle
                  cx={130 + orbitRadii[activeIndex]}
                  cy="130"
                  r="6"
                  className="fill-amber-400 stroke-white stroke-1"
                  style={{ filter: "drop-shadow(0 0 6px rgba(245, 158, 11, 0.8))" }}
                />
                <circle
                  cx={130 + orbitRadii[activeIndex]}
                  cy="130"
                  r="12"
                  className="fill-amber-400/15 stroke-none animate-ping"
                />
              </g>
            )}

            {/* Static labels along the vertical line */}
            {orbitRadii.map((radius, idx) => (
              <text
                key={idx}
                x="130"
                y={130 - radius + 3}
                textAnchor="middle"
                className={`text-[7px] font-mono tracking-tighter ${idx === activeIndex ? "fill-amber-200 font-bold" : "fill-slate-600"}`}
              >
                {states[idx]}
              </text>
            ))}
          </svg>
        </div>

        {/* Bhavnath descriptions (7 columns) */}
        <div className="md:col-span-7 space-y-6">
          <div className="glass-morphic border border-white/5 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Calibration State</span>
              <span className={`text-[10px] font-semibold font-mono uppercase px-2.5 py-0.5 rounded-full border ${getBhavnathColor(bhavnathState.state)}`}>
                {bhavnathState.state}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-serif text-white">{bhavnathState.state} State</h3>
              <p className="text-xs text-slate-300 leading-relaxed font-sans font-light p-4 bg-white/5 rounded-xl border border-white/5">
                {bhavnathState.explanation || "No explanation provided by the Council."}
              </p>
            </div>
          </div>

          {/* Interactive slider indicator */}
          <div className="glass-morphic border border-white/5 rounded-2xl p-5 space-y-3">
            <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest">Presence Spectrum</span>
            <div className="flex justify-between items-center relative py-2">
              {/* Background bar */}
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-stone-900 border border-white/5" />
              
              {/* Slider nodes */}
              {states.map((st, idx) => {
                const isActive = st === bhavnathState.state;
                return (
                  <div key={st} className="flex flex-col items-center z-10 relative">
                    <div
                      className={`w-3 h-3 rounded-full border transition-all ${
                        isActive
                          ? "bg-amber-400 border-white scale-125 shadow shadow-amber-500"
                          : "bg-stone-950 border-white/10 hover:border-white/30"
                      }`}
                    />
                    <span className={`text-[8px] font-mono mt-1.5 uppercase tracking-tighter ${isActive ? "text-amber-300 font-bold" : "text-slate-600"}`}>
                      {st}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
