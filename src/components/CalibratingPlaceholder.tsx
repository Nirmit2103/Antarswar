"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { useAnalysisStore } from "../store/useAnalysisStore";

interface CalibratingPlaceholderProps {
  title: string;
  description: string;
}

export default function CalibratingPlaceholder({ title, description }: CalibratingPlaceholderProps) {
  const { axes } = useAnalysisStore();
  const axisList = Object.values(axes);
  
  // Calculate calibration progress
  const totalCalibratedConfidence = axisList.reduce((acc, curr) => acc + Math.min(curr.confidence, 60), 0);
  const progress = Math.round((totalCalibratedConfidence / (9 * 60)) * 100);

  return (
    <div className="w-full min-h-[450px] flex flex-col items-center justify-center text-center p-8 relative rounded-2xl border border-amber-500/10 bg-stone-950/20 overflow-hidden">
      {/* Golden Mesh Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.03),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.005)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.005)_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
      
      <div className="relative mb-6 flex justify-center">
        {/* Glowing concentric rings */}
        <div className="w-24 h-24 rounded-full border border-amber-500/10 flex items-center justify-center relative">
          <div className="w-20 h-20 rounded-full border border-dashed border-amber-500/20 animate-spin [animation-duration:20s] absolute" />
          <div className="w-16 h-16 rounded-full border border-dotted border-amber-400/30 animate-spin [animation-duration:10s] absolute [animation-direction:reverse]" />
          <div className="w-12 h-12 rounded-full bg-amber-500/5 border border-amber-500/20 flex items-center justify-center shadow-lg shadow-amber-500/5">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          </div>
        </div>
      </div>

      <h3 className="text-base font-serif font-light text-amber-200 uppercase tracking-[0.25em] mb-3">
        {title}
      </h3>
      <p className="text-xs text-slate-400 max-w-sm mx-auto mb-8 leading-relaxed font-light font-sans">
        {description}
      </p>
      
      <div className="w-48 bg-stone-900/60 h-1 rounded-full overflow-hidden border border-white/5 relative mb-2">
        <div 
          className="bg-gradient-to-r from-amber-600 via-amber-400 to-amber-500 h-full rounded-full transition-all duration-700 ease-out" 
          style={{ width: `${progress}%` }} 
        />
      </div>
      <span className="text-[10px] font-mono text-amber-500/60 uppercase tracking-[0.2em]">
        Calibrating identity: {progress}%
      </span>
    </div>
  );
}
