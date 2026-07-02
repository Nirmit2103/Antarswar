"use client";

import React, { useState } from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import { Search, FolderOpen, Quote, BookOpen, Activity, AlertCircle, RefreshCw } from "lucide-react";

type VaultTab = "all" | "behaviors" | "stories" | "quotes" | "tensions" | "contradictions";

export default function EvidenceVaultView() {
  const { evidenceVault } = useAnalysisStore();
  const [activeTab, setActiveTab] = useState<VaultTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Helper to compile list of items with type and relative time label
  const getEvidenceItems = () => {
    const items: { text: string; type: string; category: VaultTab; timeAgo: string }[] = [];
    
    evidenceVault.behaviors.forEach((text, i) => {
      items.push({ text, type: "Behavior", category: "behaviors", timeAgo: `${i + 1}d ago` });
    });
    
    evidenceVault.stories.forEach((text, i) => {
      items.push({ text, type: "Story", category: "stories", timeAgo: `${i + 2}d ago` });
    });
    
    evidenceVault.notableQuotes.forEach((text, i) => {
      items.push({ text, type: "Quote", category: "quotes", timeAgo: `${i + 1}d ago` });
    });
    
    evidenceVault.tensions.forEach((text, i) => {
      items.push({ text, type: "Tension", category: "tensions", timeAgo: `${i + 3}d ago` });
    });
    
    evidenceVault.contradictions.forEach((text, i) => {
      items.push({ text, type: "Contradiction", category: "contradictions", timeAgo: `${i + 4}d ago` });
    });

    // Sort or reverse to show newest (added later) first
    return items.reverse();
  };

  const allItems = getEvidenceItems();
  
  // Filter items by tab and search query
  const filteredItems = allItems.filter((item) => {
    const matchesTab = activeTab === "all" || item.category === activeTab;
    const matchesSearch = item.text.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case "Behavior": return <Activity className="w-3.5 h-3.5 text-amber-400" />;
      case "Story": return <BookOpen className="w-3.5 h-3.5 text-blue-400" />;
      case "Quote": return <Quote className="w-3.5 h-3.5 text-teal-400" />;
      case "Tension": return <AlertCircle className="w-3.5 h-3.5 text-orange-400" />;
      case "Contradiction": return <RefreshCw className="w-3.5 h-3.5 text-red-400" />;
      default: return <FolderOpen className="w-3.5 h-3.5 text-slate-400" />;
    }
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case "Behavior": return "border-amber-500/20 bg-amber-500/5 text-amber-400";
      case "Story": return "border-blue-500/20 bg-blue-500/5 text-blue-400";
      case "Quote": return "border-teal-500/20 bg-teal-500/5 text-teal-400";
      case "Tension": return "border-orange-500/20 bg-orange-500/5 text-orange-400";
      case "Contradiction": return "border-red-500/20 bg-red-500/5 text-red-400";
      default: return "border-slate-500/20 bg-slate-500/5 text-slate-400";
    }
  };

  return (
    <div className="w-full space-y-6 animate-fade-in p-2">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <h2 className="text-xl font-serif text-amber-200 uppercase tracking-widest">Evidence Vault</h2>
          <p className="text-xs text-slate-400 font-light mt-1">
            Raw observations, stories, and tensions extracted by the Internal Council.
          </p>
        </div>
        
        {/* Search bar */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search evidence..."
            className="w-full bg-stone-950/40 border border-white/10 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-300 placeholder-slate-500 focus:outline-none focus:border-amber-500/40 transition-colors"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-2">
        {([
          { id: "all", label: "All Evidence" },
          { id: "behaviors", label: "Behaviors" },
          { id: "stories", label: "Stories" },
          { id: "quotes", label: "Quotes" },
          { id: "tensions", label: "Tensions" },
          { id: "contradictions", label: "Contradictions" },
        ] as { id: VaultTab; label: string }[]).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-amber-500/10 border border-amber-500/25 text-amber-300 font-medium"
                : "bg-white/5 border border-transparent text-slate-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content List */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 max-h-[550px] overflow-y-auto pr-2 scrollbar">
          {filteredItems.map((item, idx) => (
            <div
              key={idx}
              className="glass-morphic border border-white/5 rounded-xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-amber-500/10 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 shrink-0 bg-white/5 border border-white/5 rounded p-1.5">
                  {getIcon(item.type)}
                </div>
                <p className="text-slate-300 font-serif italic text-sm leading-relaxed max-w-3xl">
                  "{item.text}"
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                <span className={`text-[9px] uppercase tracking-wider font-semibold border px-2 py-0.5 rounded-full ${getBadgeColor(item.type)}`}>
                  {item.type}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  {item.timeAgo}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full py-16 text-center border border-dashed border-white/5 rounded-2xl bg-stone-950/10 flex flex-col items-center justify-center">
          <FolderOpen className="w-8 h-8 text-slate-600 mb-3 animate-pulse" />
          <p className="text-xs text-slate-500 font-light max-w-xs leading-relaxed">
            {searchQuery 
              ? "No matching evidence items found in this category."
              : "No evidence collected yet. Continue your conversation to gather patterns."}
          </p>
        </div>
      )}
    </div>
  );
}
