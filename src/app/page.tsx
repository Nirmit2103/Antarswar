"use client";

import React, { useState, useEffect } from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import SessionPanel from "../components/SessionPanel";
import EvidenceVaultView from "../components/EvidenceVaultView";
import ObsessionsView from "../components/ObsessionsView";
import TensionsView from "../components/TensionsView";
import ContradictionsView from "../components/ContradictionsView";
import NineAxesView from "../components/NineAxesView";
import DesiresFearsView from "../components/DesiresFearsView";
import BhavnathView from "../components/BhavnathView";
import JournalView from "../components/JournalView";
import SummaryMapView from "../components/SummaryMapView";
import FinalSynthesisView from "../components/FinalSynthesisView";
import SettingsPanel from "../components/SettingsPanel";
import { 
  Settings, 
  Sparkles, 
  MessageSquare, 
  FolderOpen, 
  Flame, 
  Compass, 
  HelpCircle, 
  Heart, 
  Globe, 
  BookOpen, 
  Map, 
  Award,
  Menu,
  X,
  RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type TabId = 
  | "conversation" 
  | "evidence" 
  | "obsessions" 
  | "tensions" 
  | "contradictions" 
  | "axes" 
  | "desires-fears" 
  | "bhavnath" 
  | "journal" 
  | "summary-map" 
  | "synthesis";

export default function Home() {
  const { isComplete, messages, axes, resetSession } = useAnalysisStore();
  const [hasStarted, setHasStarted] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("conversation");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync state if they are resuming a session
  useEffect(() => {
    if (messages.length > 1) {
      setHasStarted(true);
    }
  }, [messages]);

  // If session becomes complete, auto-navigate to the final synthesis
  useEffect(() => {
    if (isComplete) {
      setActiveTab("synthesis");
    }
  }, [isComplete]);

  // Calculate calibration progress
  const axisList = Object.values(axes);
  const totalCalibratedConfidence = axisList.reduce((acc, curr) => acc + Math.min(curr.confidence, 60), 0);
  const overallProgressPercentage = Math.round((totalCalibratedConfidence / (9 * 60)) * 100);

  interface NavItem {
    id: TabId;
    label: string;
    icon: React.ReactNode;
    premium?: boolean;
  }

  const navigationItems: NavItem[] = [
    { id: "conversation", label: "Conversation", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "evidence", label: "Evidence Vault", icon: <FolderOpen className="w-4 h-4" /> },
    { id: "obsessions", label: "Obsessions", icon: <Flame className="w-4 h-4" /> },
    { id: "tensions", label: "Core Tensions", icon: <Compass className="w-4 h-4" /> },
    { id: "contradictions", label: "Contradictions", icon: <HelpCircle className="w-4 h-4" /> },
    { id: "axes", label: "Nine Axes Map", icon: <Globe className="w-4 h-4" /> },
    { id: "desires-fears", label: "Desires & Fears", icon: <Heart className="w-4 h-4" /> },
    { id: "bhavnath", label: "Bhavnath State", icon: <Sparkles className="w-4 h-4" /> },
    { id: "journal", label: "Journal & Reflections", icon: <BookOpen className="w-4 h-4" /> },
    { id: "summary-map", label: "Summary Map", icon: <Map className="w-4 h-4" /> },
    { id: "synthesis", label: "Final Synthesis", icon: <Award className="w-4 h-4" />, premium: true },
  ];

  const renderActiveView = () => {
    switch (activeTab) {
      case "conversation":
        return <SessionPanel onOpenSettings={() => setIsSettingsOpen(true)} />;
      case "evidence":
        return <EvidenceVaultView />;
      case "obsessions":
        return <ObsessionsView />;
      case "tensions":
        return <TensionsView />;
      case "contradictions":
        return <ContradictionsView />;
      case "axes":
        return <NineAxesView />;
      case "desires-fears":
        return <DesiresFearsView />;
      case "bhavnath":
        return <BhavnathView />;
      case "journal":
        return <JournalView />;
      case "summary-map":
        return (
          <SummaryMapView 
            onNavigateToSynthesis={() => setActiveTab("synthesis")} 
          />
        );
      case "synthesis":
        return <FinalSynthesisView />;
      default:
        return <SessionPanel onOpenSettings={() => setIsSettingsOpen(true)} />;
    }
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to discard your current calibration session and start fresh?")) {
      resetSession();
      setActiveTab("conversation");
    }
  };

  return (
    <main className="min-h-screen bg-[#08090d] flex flex-col relative overflow-hidden select-none">
      {/* Background Starry Mesh / Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {!hasStarted ? (
        /* landing page */
        <div className="flex-1 flex flex-col items-center justify-center py-6 px-4 z-10">
          <div className="text-center max-w-2xl px-6 py-12 space-y-8 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-amber-500/5 rounded-full blur-3xl -z-10" />
            
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex items-center justify-center text-amber-400 glow-border shadow shadow-amber-500/5">
                  <Sparkles className="w-5 h-5 animate-pulse" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-serif italic tracking-[0.1em] text-white uppercase text-glow-accent">
                ANTARSWAR
              </h1>
              <p className="text-xs md:text-sm font-light text-slate-400 tracking-widest leading-relaxed max-w-md mx-auto uppercase">
                A Self-Reflective Identity Mapping Engine
              </p>
              <p className="text-xs text-slate-500 font-sans font-light leading-relaxed max-w-lg mx-auto pt-2">
                Uncover the structural spectrums, tensions, and recurring obsessions that drive your creative output. Driven by the Internal Council.
              </p>
            </div>

            <div className="pt-6">
              <button
                onClick={() => setHasStarted(true)}
                className="group relative px-8 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-black font-semibold text-xs tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-amber-500/10"
              >
                Begin Calibration
              </button>
            </div>

            <p className="text-[10px] text-slate-600 tracking-[0.35em] uppercase pt-8 font-mono">
              People are patterns, not categories.
            </p>
          </div>
        </div>
      ) : (
        /* Workspace dashboard layout */
        <div className="flex-1 flex flex-col md:flex-row h-screen relative z-10 overflow-hidden">
          
          {/* Mobile Navigation Header */}
          <header className="md:hidden w-full h-14 border-b border-white/5 bg-stone-950/80 backdrop-blur-md flex items-center justify-between px-4 shrink-0 z-30">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold tracking-[0.25em] text-white uppercase font-sans">
                ANTARSWAR
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="p-2 rounded-lg text-slate-400"
              >
                <Settings className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-slate-400 hover:text-white"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </header>

          {/* Left Navigation Sidebar (Desktop persistent, Mobile overlay) */}
          <aside className={`
            fixed md:static inset-y-0 left-0 w-64 border-r border-white/5 bg-stone-950/90 md:bg-stone-950/60 backdrop-blur-xl md:backdrop-blur-none
            flex flex-col justify-between p-4 z-40 transition-transform duration-300 shrink-0
            ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          `}>
            <div className="space-y-6 flex-1 flex flex-col overflow-hidden">
              {/* Sidebar Header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold tracking-[0.2em] text-white uppercase text-glow-accent font-sans">
                    ANTARSWAR
                  </span>
                  <span className="text-[8px] font-mono text-amber-500 bg-amber-500/10 px-1 py-0.2 rounded border border-amber-500/15">
                    v2.0
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="md:hidden p-1 rounded text-slate-400"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation links */}
              <nav className="flex-1 overflow-y-auto space-y-1 pr-1 scrollbar">
                {navigationItems.map((item) => {
                  const isActive = activeTab === item.id;
                  const isLocked = item.premium && !isComplete;
                  
                  return (
                    <button
                      key={item.id}
                      disabled={isLocked}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`
                        w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition-all relative group
                        ${isActive 
                          ? "bg-amber-500/10 text-amber-300 font-semibold border border-amber-500/10" 
                          : isLocked 
                          ? "opacity-35 cursor-not-allowed text-slate-600" 
                          : "text-slate-400 hover:bg-white/5 hover:text-white"
                        }
                      `}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={isActive ? "text-amber-400" : isLocked ? "text-slate-700" : "text-slate-400 group-hover:text-slate-300"}>
                          {item.icon}
                        </span>
                        <span>{item.label}</span>
                      </div>
                      
                      {isLocked && (
                        <span className="text-[7px] font-mono border border-slate-800 bg-stone-900 px-1 py-0.2 rounded text-slate-500 uppercase tracking-widest">
                          Locked
                        </span>
                      )}
                      
                      {isActive && (
                        <motion.div 
                          layoutId="active-nav-indicator" 
                          className="absolute left-0 w-0.75 h-4 bg-amber-500 rounded-r-md" 
                        />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Sidebar Footer: Calibration Status & Settings */}
            <div className="pt-4 border-t border-white/5 space-y-4 shrink-0">
              <div className="space-y-1.5">
                <div className="flex justify-between items-baseline text-[9px] font-mono">
                  <span className="text-slate-500 uppercase tracking-widest">Calibration Status</span>
                  <span className="text-amber-400 font-bold">{overallProgressPercentage}%</span>
                </div>
                <div className="w-full bg-stone-900 h-1 rounded-full overflow-hidden border border-white/5">
                  <div
                    className="bg-gradient-to-r from-amber-600 to-amber-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${overallProgressPercentage}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1 text-[10px] font-medium text-slate-500 hover:text-red-400 transition-colors"
                >
                  <RefreshCw className="w-3 h-3" /> Reset Session
                </button>
                
                <button
                  onClick={() => setIsSettingsOpen(true)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-950 border border-white/5 text-[10px] text-slate-400 hover:text-white transition-colors"
                >
                  <Settings className="w-3 h-3 text-amber-500" /> Configure
                </button>
              </div>
            </div>
          </aside>

          {/* Main Dashboard Area */}
          <div className="flex-1 flex flex-col overflow-hidden bg-[#08090d]">
            <main className={`flex-1 scrollbar ${
              activeTab === "conversation" 
                ? "flex flex-col overflow-hidden p-4 md:p-6" 
                : "overflow-y-auto p-4 md:p-8"
            }`}>
              {renderActiveView()}
            </main>
          </div>

          {/* Dark backdrop overlay for mobile drawer */}
          {isMobileMenuOpen && (
            <div 
              onClick={() => setIsMobileMenuOpen(false)} 
              className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-35" 
            />
          )}
        </div>
      )}

      {/* Settings Drawer overlay */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </main>
  );
}
