"use client";

import React from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import CalibratingPlaceholder from "./CalibratingPlaceholder";
import { Sparkles, Compass, AlertCircle, RefreshCw, Heart } from "lucide-react";

interface SummaryMapViewProps {
  onNavigateToSynthesis: () => void;
}

export default function SummaryMapView({ onNavigateToSynthesis }: SummaryMapViewProps) {
  const { synthesis, axes, evidenceVault } = useAnalysisStore();

  if (!synthesis) {
    return (
      <CalibratingPlaceholder
        title="Calibrating Summary Map"
        description="The Council is currently mapping the intersection of your obsessions, tensions, and core contradictions into a structural constellation."
      />
    );
  }

  // Visual Node layout coordinates in SVG
  const centerNode = { label: synthesis.title, x: 160, y: 160 };
  const borderNodes = [
    { id: "obsessions", label: "Obsessions", x: 160, y: 50, icon: <Sparkles className="w-3 h-3 text-amber-400" /> },
    { id: "tensions", label: "Tensions", x: 260, y: 110, icon: <Compass className="w-3 h-3 text-orange-400" /> },
    { id: "contradictions", label: "Contradictions", x: 230, y: 240, icon: <RefreshCw className="w-3 h-3 text-red-400" /> },
    { id: "desires", label: "Desires & Fears", x: 90, y: 240, icon: <Heart className="w-3 h-3 text-emerald-400" /> },
    { id: "axes", label: "Axes spectrum", x: 60, y: 110, icon: <AlertCircle className="w-3 h-3 text-teal-400" /> },
  ];

  return (
    <div className="w-full space-y-6 animate-fade-in p-2">
      <div className="border-b border-white/5 pb-4">
        <h2 className="text-xl font-serif text-amber-200 uppercase tracking-widest">Summary Map</h2>
        <p className="text-xs text-slate-400 font-light mt-1">
          A constellation map outlining how your creative drivers, spectras, and blocks connect.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl">
        {/* Glowing Network Constellation (6 columns) */}
        <div className="lg:col-span-6 flex justify-center items-center h-[340px] md:h-[400px] glass-morphic border border-white/5 rounded-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03),transparent_75%)] pointer-events-none" />
          
          <svg viewBox="0 0 320 320" className="w-full h-full max-w-[300px]">
            {/* Background concentric orbit helper */}
            <circle cx="160" cy="160" r="110" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="0.75" strokeDasharray="3 3" />
            <circle cx="160" cy="160" r="55" fill="none" stroke="rgba(255,255,255,0.01)" strokeWidth="0.5" />

            {/* Glowing lines connecting center to peripheral nodes */}
            {borderNodes.map((node) => (
              <line
                key={node.id}
                x1={centerNode.x}
                y1={centerNode.y}
                x2={node.x}
                y2={node.y}
                className="stroke-amber-500/20 network-line"
                strokeWidth="1.2"
              />
            ))}

            {/* Glowing lines connecting peripheral nodes in a pentagon */}
            {borderNodes.map((node, idx) => {
              const nextNode = borderNodes[(idx + 1) % borderNodes.length];
              return (
                <line
                  key={`link-${idx}`}
                  x1={node.x}
                  y1={node.y}
                  x2={nextNode.x}
                  y2={nextNode.y}
                  stroke="rgba(255, 255, 255, 0.03)"
                  strokeWidth="0.8"
                  strokeDasharray="2 2"
                />
              );
            })}

            {/* Peripheral Nodes */}
            {borderNodes.map((node) => (
              <g key={node.id} className="cursor-pointer group">
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="7"
                  className="fill-stone-950 stroke-amber-500/60 group-hover:stroke-amber-400 transition-all duration-300"
                  strokeWidth="1"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="12"
                  className="fill-amber-500/5 stroke-none group-hover:fill-amber-500/10 opacity-0 group-hover:opacity-100 transition-all duration-300"
                />
                <text
                  x={node.x}
                  y={node.y - 12}
                  textAnchor="middle"
                  className="fill-slate-400 group-hover:fill-white text-[8px] font-mono tracking-wider transition-colors duration-300 uppercase"
                >
                  {node.label}
                </text>
              </g>
            ))}

            {/* Central Node (The Climax Dynamic) */}
            <g className="cursor-pointer group">
              <circle
                cx={centerNode.x}
                cy={centerNode.y}
                r="18"
                className="fill-stone-950 stroke-amber-500 stroke-2 group-hover:stroke-amber-300 transition-colors"
                style={{ filter: "drop-shadow(0 0 6px rgba(212, 175, 55, 0.4))" }}
              />
              <circle
                cx={centerNode.x}
                cy={centerNode.y}
                r="30"
                className="fill-amber-500/5 stroke-none animate-pulse"
              />
              <text
                x={centerNode.x}
                y={centerNode.y + 4}
                textAnchor="middle"
                className="fill-amber-300 font-serif italic text-[8px] tracking-wide font-medium"
              >
                Core
              </text>
            </g>
          </svg>
        </div>

        {/* Narrative & Synthesis Preview (6 columns) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="glass-morphic border border-white/5 rounded-2xl p-6 space-y-4">
            <div>
              <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block">Your Creative Identity Map</span>
              <h3 className="text-xl font-serif text-white mt-1 uppercase tracking-wide">{synthesis.title}</h3>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed font-light p-4 bg-stone-950/20 border border-white/5 rounded-xl">
              {synthesis.observation.join(" ")}
            </p>

            <div className="space-y-1.5 pt-2">
              <span className="block text-[8px] font-mono uppercase tracking-wider text-slate-500">Core Obsession Pulls</span>
              <div className="flex flex-wrap gap-2">
                {synthesis.obsessions.map((ob, idx) => (
                  <span
                    key={idx}
                    className="text-[9px] font-mono bg-white/5 border border-white/5 text-slate-400 px-2 py-0.5 rounded-md"
                  >
                    {ob.title}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={onNavigateToSynthesis}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-black text-xs font-semibold tracking-widest uppercase transition-colors shadow-lg shadow-amber-500/5"
          >
            View Full Synthesis →
          </button>
        </div>
      </div>
    </div>
  );
}
