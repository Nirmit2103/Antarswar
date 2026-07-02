"use client";

import React, { useState, useEffect } from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import { RefreshCw, Sparkles, AlertCircle, Quote, Compass } from "lucide-react";
import { motion } from "framer-motion";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

export default function ResultDashboard() {
  const { axes, evidenceVault, synthesis, resetSession } = useAnalysisStore();
  const [isMounted, setIsMounted] = useState(false);
  const [hoveredAxis, setHoveredAxis] = useState<number | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!synthesis) return null;

  // 1. Prepare Radar Chart Data
  const axisList = Object.values(axes);
  const radarData = axisList.map((axis) => ({
    subject: axis.poleB, // Plot toward Pole B (100)
    value: axis.position,
    fullMark: 100,
  }));

  // 2. Prepare custom SVG Tension Network Nodes & Links
  // Places nodes in a circular layout
  const networkNodes = [
    { id: "freedom", label: "Freedom", x: 150, y: 50 },
    { id: "belonging", label: "Belonging", x: 250, y: 100 },
    { id: "mastery", label: "Mastery", x: 270, y: 200 },
    { id: "recognition", label: "Recognition", x: 210, y: 280 },
    { id: "invisibility", label: "Invisibility", x: 90, y: 280 },
    { id: "autonomy", label: "Autonomy", x: 30, y: 200 },
    { id: "meaning", label: "Meaning", x: 50, y: 100 },
  ];

  // Dynamically highlight links based on the active tensions in the evidence vault
  const hasContradictionLink = evidenceVault.contradictions.length > 0;
  const networkLinks = [
    { source: "freedom", target: "belonging", label: "Tension 1", active: true },
    { source: "recognition", target: "invisibility", label: "Authorship Tension", active: axes[8]?.tension > 40 },
    { source: "autonomy", target: "belonging", label: "Autonomy Conflict", active: axes[7]?.tension > 30 },
    { source: "mastery", target: "meaning", label: "Creation Path", active: true },
    { source: "freedom", target: "autonomy", label: "Autonomy Alignment", active: false },
    { source: "meaning", target: "recognition", label: "Witness Quest", active: axes[1]?.tension > 30 },
  ];

  const getBhavnathColor = (state: string | null) => {
    switch (state) {
      case "Hidden":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "Guarded":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30";
      case "Present":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "Open":
        return "bg-teal-500/20 text-teal-400 border-teal-500/30";
      case "Unveiled":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  const bhavnathStates = ["Hidden", "Guarded", "Present", "Open", "Unveiled"];

  return (
    <div className="w-full max-w-6xl min-h-screen py-12 px-4 space-y-12 animate-fade-in">
      {/* 1. Header Banner & Title Reveal */}
      <div className="text-center space-y-4 relative">
        <div className="absolute inset-0 bg-purple-500/5 blur-3xl rounded-full" />
        <h2 className="text-xs font-semibold tracking-[0.3em] text-purple-400 uppercase">
          Identity Profile Calibrated
        </h2>
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-extralight tracking-widest text-glow-accent text-white uppercase font-sans py-4"
        >
          {synthesis.title}
        </motion.h1>
        <div className="flex justify-center">
          <button
            onClick={resetSession}
            className="mt-4 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors shadow-lg"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Begin New Analysis
          </button>
        </div>
      </div>

      {/* 2. Visual Layer Grid (Radar Chart & Tension Network) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Radar Chart Card */}
        <div className="glass-morphic border border-white/5 rounded-2xl p-6 shadow-xl flex flex-col h-[400px]">
          <div className="flex items-center gap-2 mb-4">
            <Compass className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-400">
              Creative Spectrum Map
            </h3>
          </div>
          <div className="flex-1 w-full h-full min-h-[300px]">
            {isMounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.05)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    stroke="rgba(255,255,255,0.4)"
                    tick={{ fontSize: 9, fill: "#94a3b8", fontWeight: "300" }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    stroke="rgba(255,255,255,0.05)"
                    tick={{ fill: "#475569", fontSize: 8 }}
                  />
                  <Radar
                    name="Position"
                    dataKey="value"
                    stroke="#8b5cf6"
                    fill="#8b5cf6"
                    fillOpacity={0.15}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                Rendering vector map...
              </div>
            )}
          </div>
        </div>

        {/* Custom SVG Tension Network Card */}
        <div className="glass-morphic border border-white/5 rounded-2xl p-6 shadow-xl flex flex-col h-[400px]">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-400">
              Tension Network
            </h3>
          </div>
          <div className="flex-1 flex items-center justify-center relative">
            <svg viewBox="0 0 300 330" className="w-full h-full max-h-[320px]">
              {/* Background circular guides */}
              <circle cx="150" cy="165" r="100" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
              <circle cx="150" cy="165" r="50" fill="none" stroke="rgba(255,255,255,0.01)" strokeWidth="1" />

              {/* Draw Connection Links */}
              {networkLinks.map((link, idx) => {
                const sourceNode = networkNodes.find((n) => n.id === link.source);
                const targetNode = networkNodes.find((n) => n.id === link.target);
                if (!sourceNode || !targetNode) return null;

                return (
                  <line
                    key={idx}
                    x1={sourceNode.x}
                    y1={sourceNode.y}
                    x2={targetNode.x}
                    y2={targetNode.y}
                    stroke={link.active ? "rgba(139, 92, 246, 0.4)" : "rgba(255, 255, 255, 0.05)"}
                    strokeWidth={link.active ? "1.5" : "0.75"}
                    strokeDasharray={link.active ? "0" : "3 3"}
                    className={link.active ? "animate-pulse" : ""}
                  />
                );
              })}

              {/* Draw Nodes */}
              {networkNodes.map((node) => (
                <g key={node.id} className="cursor-pointer group">
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="6"
                    className="fill-black stroke-purple-500/70 group-hover:stroke-purple-300 transition-all duration-300"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="12"
                    className="fill-purple-500/10 stroke-none group-hover:fill-purple-500/20 opacity-0 group-hover:opacity-100 transition-all duration-300"
                  />
                  <text
                    x={node.x}
                    y={node.y - 12}
                    textAnchor="middle"
                    className="fill-slate-400 group-hover:fill-white text-[9px] font-sans tracking-wider font-light transition-colors duration-300"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* 3. Core Question (The Climax) */}
      <div className="relative py-16 px-6 glass-morphic border border-white/5 rounded-2xl text-center shadow-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-indigo-500/5 blur-xl" />
        <div className="relative max-w-3xl mx-auto space-y-4">
          <span className="text-[10px] font-semibold tracking-[0.4em] text-slate-500 uppercase block">
            The Core Question
          </span>
          <h2 className="text-2xl md:text-4xl font-serif italic text-purple-200 tracking-wide font-light leading-relaxed px-4 text-glow">
            "{synthesis.coreQuestion}"
          </h2>
        </div>
      </div>

      {/* 4. Shadow & Observation panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Observations panel (2/3 columns) */}
        <div className="lg:col-span-2 glass-morphic border border-white/5 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-white/5">
            <Quote className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-400">
              Epistemic Observations
            </h3>
          </div>
          <div className="space-y-4 text-slate-300 font-light leading-relaxed text-sm">
            {synthesis.observation.map((sentence, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/10 shrink-0">
                  0{idx + 1}
                </span>
                <p>{sentence}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shadow panel (1/3 columns) */}
        <div className="glass-morphic border border-red-500/10 bg-red-950/5 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-red-500/10">
            <AlertCircle className="w-4 h-4 text-red-400" />
            <h3 className="text-sm font-semibold tracking-wider uppercase text-red-400">
              Shadow Patterns
            </h3>
          </div>
          <div className="space-y-4 text-slate-400 font-light leading-relaxed text-xs">
            {synthesis.shadow.map((sentence, idx) => (
              <p key={idx} className="bg-red-500/5 border border-red-500/10 rounded-xl p-3.5">
                {sentence}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Axis breakdown Grid */}
      <div className="space-y-6">
        <h3 className="text-sm font-semibold tracking-widest text-slate-500 uppercase border-b border-white/5 pb-3">
          Detailed Axis Calibrations
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {axisList.map((axis) => (
            <div
              key={axis.id}
              className="glass-morphic border border-white/5 hover:border-purple-500/20 rounded-2xl p-5 shadow-xl transition-all duration-300 flex flex-col justify-between"
              onMouseEnter={() => setHoveredAxis(axis.id)}
              onMouseLeave={() => setHoveredAxis(null)}
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/5">
                  <span className="text-xs font-semibold text-white tracking-wide">
                    {axis.name}
                  </span>
                  <span className="text-[10px] text-slate-500">Axis {axis.id}</span>
                </div>

                {/* Pole position slider */}
                <div className="space-y-1.5 mt-2">
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>{axis.poleA}</span>
                    <span>{axis.poleB}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full relative overflow-visible">
                    {/* Position point */}
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-purple-400 border border-purple-300 shadow shadow-purple-500"
                      style={{ left: `${axis.position}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono text-right">
                    Position: {axis.position} / 100
                  </div>
                </div>
              </div>

              {/* Mini scores breakdown */}
              <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-white/5 text-[10px] text-slate-500">
                <div>
                  <span className="block text-[8px] uppercase tracking-wider">Tension</span>
                  <span className="text-slate-300 font-mono">{axis.tension}%</span>
                </div>
                <div>
                  <span className="block text-[8px] uppercase tracking-wider">Confidence</span>
                  <span className="text-slate-300 font-mono">{axis.confidence}%</span>
                </div>
              </div>

              {/* Hover to expand evidence details */}
              {hoveredAxis === axis.id && axis.evidence.length > 0 && (
                <div className="mt-4 pt-3 border-t border-white/5 text-[10px] text-slate-400 leading-normal space-y-1">
                  <span className="block text-[8px] uppercase tracking-wider text-purple-400">Supporting Evidence:</span>
                  {axis.evidence.map((ev, eIdx) => (
                    <p key={eIdx} className="bg-white/5 rounded p-1">
                      - {ev}
                    </p>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 6. Bhavnath Presence Rating */}
      <div className="glass-morphic border border-white/5 rounded-2xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-white/5">
          <h3 className="text-sm font-semibold tracking-wider uppercase text-slate-400">
            Creative Presence (Bhavnath)
          </h3>
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full border ${getBhavnathColor(
              synthesis.bhavnath.state
            )}`}
          >
            {synthesis.bhavnath.state}
          </span>
        </div>

        {/* Presence Spectrum */}
        <div className="space-y-4">
          <div className="grid grid-cols-5 gap-2 relative">
            {bhavnathStates.map((st) => {
              const isActive = synthesis.bhavnath.state === st;
              return (
                <div
                  key={st}
                  className={`py-2 text-center rounded-lg border text-xs font-medium transition-all ${
                    isActive
                      ? "bg-purple-600/20 border-purple-500 text-purple-200 shadow shadow-purple-500/20"
                      : "bg-white/5 border-white/5 text-slate-500"
                  }`}
                >
                  {st}
                </div>
              );
            })}
          </div>
          <p className="text-slate-400 font-light leading-relaxed text-sm p-4 bg-white/5 rounded-xl border border-white/5">
            {synthesis.bhavnath.explanation}
          </p>
        </div>
      </div>
    </div>
  );
}
