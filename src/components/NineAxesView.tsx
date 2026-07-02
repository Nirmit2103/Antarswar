"use client";

import React, { useState, useEffect } from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import { AXIS_DEFS } from "../types/analysis";
import { Compass, ShieldCheck, HelpCircle, FileText, ChevronRight } from "lucide-react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

export default function NineAxesView() {
  const { axes } = useAnalysisStore();
  const [selectedAxisId, setSelectedAxisId] = useState<number>(1);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const axisList = Object.values(axes);
  
  // Radar data preparation (plotted towards Pole B)
  const radarData = axisList.map((axis) => ({
    subject: AXIS_DEFS[axis.id]?.name || axis.name || `Axis ${axis.id}`,
    value: axis.position,
    fullMark: 100,
    id: axis.id,
  }));

  const selectedAxis = axes[selectedAxisId];

  // Helper for clicking Recharts components
  const handleRadarClick = (state: any) => {
    if (state && state.activePayload && state.activePayload.length > 0) {
      const clickedData = state.activePayload[0].payload;
      if (clickedData && clickedData.id) {
        setSelectedAxisId(clickedData.id);
      }
    }
  };

  return (
    <div className="w-full space-y-6 animate-fade-in p-2">
      <div className="border-b border-white/5 pb-4">
        <h2 className="text-xl font-serif text-amber-200 uppercase tracking-widest">Nine Axes Map</h2>
        <p className="text-xs text-slate-400 font-light mt-1">
          Explore the calibration mapping of your creative spectrum. Select an axis to view supporting evidence.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Radar Chart Visualizer (7 columns) */}
        <div className="lg:col-span-7 glass-morphic border border-white/5 rounded-2xl p-6 shadow-xl flex flex-col h-[400px] md:h-[450px]">
          <div className="flex items-center gap-2 mb-4">
            <Compass className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-semibold tracking-wider uppercase text-slate-400">
              Creative Spectrum Radar
            </h3>
          </div>
          
          <div className="flex-1 w-full h-full min-h-[250px] relative">
            {isMounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart 
                  cx="50%" 
                  cy="50%" 
                  outerRadius="48%" 
                  data={radarData}
                  onClick={handleRadarClick}
                  margin={{ top: 20, right: 35, bottom: 20, left: 35 }}
                >
                  <PolarGrid stroke="rgba(212, 175, 55, 0.05)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    stroke="rgba(212, 175, 55, 0.15)"
                    tick={{ fontSize: 11, fill: "#cbd5e1", fontWeight: "400" }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    stroke="rgba(212, 175, 55, 0.05)"
                    tick={{ fill: "#475569", fontSize: 8 }}
                  />
                  <Radar
                    name="Position"
                    dataKey="value"
                    stroke="#d4af37"
                    fill="#d4af37"
                    fillOpacity={0.15}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                Rendering spectrum vectors...
              </div>
            )}
            <div className="absolute bottom-2 right-2 text-[8px] text-slate-500 font-mono">
              * Click labels or select from list to view details
            </div>
          </div>
        </div>

        {/* Axis Selector & Axis Details (5 columns) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Quick list selector */}
          <div className="glass-morphic border border-white/5 rounded-2xl p-4 max-h-[180px] overflow-y-auto scrollbar">
            <span className="block text-[9px] uppercase tracking-wider text-slate-500 mb-2 font-semibold">Select Axis</span>
            <div className="grid grid-cols-1 gap-1">
              {axisList.map((axis) => (
                <button
                  key={axis.id}
                  onClick={() => setSelectedAxisId(axis.id)}
                  className={`flex items-center justify-between text-left text-xs px-3 py-2 rounded-lg transition-all ${
                    selectedAxisId === axis.id
                      ? "bg-amber-500/10 border border-amber-500/20 text-amber-300"
                      : "bg-white/5 border border-transparent text-slate-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="truncate">{AXIS_DEFS[axis.id]?.name || axis.name}</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              ))}
            </div>
          </div>

          {/* Details Card */}
          {selectedAxis && (
            <div className="glass-morphic border border-white/5 rounded-2xl p-5 space-y-4">
              <div className="pb-3 border-b border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-slate-500 font-mono uppercase block">Axis Details</span>
                  <h3 className="text-sm font-medium text-white tracking-wide">{AXIS_DEFS[selectedAxis.id]?.name || selectedAxis.name}</h3>
                </div>
                <span className="text-[10px] bg-white/5 border border-white/5 px-2 py-0.5 rounded font-mono text-slate-400">
                  {selectedAxis.position}/100
                </span>
              </div>

              {/* Slider Visual */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>{AXIS_DEFS[selectedAxis.id]?.poleA || selectedAxis.poleA}</span>
                  <span>{AXIS_DEFS[selectedAxis.id]?.poleB || selectedAxis.poleB}</span>
                </div>
                <div className="h-1.5 bg-stone-950 rounded-full relative overflow-visible border border-white/5">
                  <div
                    className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-amber-400 border-2 border-white shadow shadow-amber-500 flex items-center justify-center text-[8px] font-bold text-black"
                    style={{ left: `${selectedAxis.position}%`, transform: "translate(-50%, -50%)" }}
                  >
                    {selectedAxis.position}
                  </div>
                </div>
              </div>

              {/* Tension & Confidence Panel */}
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/5 text-[10px] font-mono">
                <div className="bg-stone-950/20 border border-white/5 p-2 rounded-lg">
                  <span className="block text-[8px] text-slate-500 uppercase tracking-wider">Tension</span>
                  <span className="text-amber-400 font-semibold">{selectedAxis.tension}%</span>
                </div>
                <div className="bg-stone-950/20 border border-white/5 p-2 rounded-lg">
                  <span className="block text-[8px] text-slate-500 uppercase tracking-wider">Confidence</span>
                  <span className="text-slate-300 font-semibold">{selectedAxis.confidence}%</span>
                </div>
              </div>

              {/* Supporting Evidence Quotes */}
              <div className="space-y-2 pt-3 border-t border-white/5">
                <span className="block text-[9px] uppercase tracking-wider text-slate-500 font-semibold flex items-center gap-1.5">
                  <FileText className="w-3 h-3 text-amber-500" /> Evidence Supporting This Axis
                </span>
                {selectedAxis.evidence && selectedAxis.evidence.length > 0 ? (
                  <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1 scrollbar">
                    {selectedAxis.evidence.map((ev, eIdx) => (
                      <p
                        key={eIdx}
                        className="bg-stone-950/40 border border-white/5 rounded-xl p-2.5 text-xs text-slate-300 font-serif italic leading-relaxed"
                      >
                        "{ev}"
                      </p>
                    ))}
                  </div>
                ) : (
                  <div className="py-6 text-center border border-dashed border-white/5 rounded-xl flex flex-col items-center justify-center bg-stone-950/10">
                    <HelpCircle className="w-5 h-5 text-slate-600 mb-1" />
                    <p className="text-[10px] text-slate-500 font-light">
                      No supporting quotes compiled for this axis yet.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
