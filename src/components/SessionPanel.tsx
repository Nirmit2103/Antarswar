"use client";

import React, { useState, useRef, useEffect } from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import { Send, Sparkles, RefreshCw, AlertCircle, Settings } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SessionPanelProps {
  onOpenSettings: () => void;
}

export default function SessionPanel({ onOpenSettings }: SessionPanelProps) {
  const {
    messages,
    evidenceVault,
    axes,
    bhavnathState,
    isProcessing,
    isComplete,
    apiKeys,
    addMessage,
    updateSessionState,
    setProcessing,
    resetSession,
  } = useAnalysisStore();

  const [input, setInput] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isProcessing]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userText = input.trim();
    setInput("");
    setErrorMsg(null);

    // 1. Add user message to state
    addMessage(userText, "user");
    setProcessing(true);

    const updatedMessages = useAnalysisStore.getState().messages;

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
          evidenceVault,
          axes,
          bhavnathState,
          apiKeys,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to process turn.");
      }

      // 2. Update state with agent response
      updateSessionState({
        evidenceVault: data.evidenceVault,
        axes: data.axes,
        bhavnathState: data.bhavnathState,
        synthesis: data.synthesis,
        isComplete: data.isComplete,
      });

      if (!data.isComplete && data.messages) {
        useAnalysisStore.setState({ messages: data.messages });
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An unexpected network error occurred.");
      useAnalysisStore.setState({
        messages: [
          ...updatedMessages,
          {
            id: `system-error-${Date.now()}`,
            sender: "messenger",
            text: `[SYSTEM ERROR]: ${err.message || "Could not reach server. Please try again."}`,
            timestamp: new Date().toISOString(),
          },
        ],
      });
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="w-full h-full max-w-4xl mx-auto flex flex-col glass-morphic rounded-2xl overflow-hidden relative border border-white/5 shadow-2xl">
      {/* Dialogue Session Header */}
      <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-black/25">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-xs font-semibold tracking-widest uppercase text-slate-400">
            Dialogue Session Active
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={resetSession}
            title="Reset Session"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Settings className="w-3.5 h-3.5 text-amber-500" />
            Configure
          </button>
        </div>
      </div>

      {/* Scrollable Conversation space */}
      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8 scrollbar min-h-[300px]">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isUser = msg.sender === "user";
            const isSystemError = msg.text.startsWith("[SYSTEM ERROR]");
            
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-2xl px-5 py-4 rounded-xl leading-relaxed text-sm ${
                    isUser
                      ? "bg-amber-500/5 border border-amber-500/20 text-amber-100"
                      : isSystemError
                      ? "bg-red-950/20 border border-red-500/20 text-red-300 flex items-center gap-2"
                      : "text-slate-200 font-serif text-lg font-light italic leading-relaxed"
                  }`}
                >
                  {isSystemError && <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />}
                  <span>{msg.text}</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Processing State indicator */}
        {isProcessing && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="flex items-center gap-3 bg-black/40 border border-white/5 rounded-xl px-4 py-2.5">
              <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
              <span className="text-xs text-slate-400 tracking-wider">
                The Internal Council evaluates evidence...
              </span>
            </div>
          </motion.div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Bottom Input Area */}
      <form
        onSubmit={handleSubmit}
        className="p-4 border-t border-white/5 bg-black/15 flex items-center gap-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isProcessing || isComplete}
          placeholder={
            isComplete
              ? "Mapping complete. Click Summary Map or Final Synthesis tabs."
              : "Describe a decision, a story, a pattern, or a memory..."
          }
          className="flex-1 bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-sm text-white focus:outline-none focus:border-amber-500/40 transition-colors disabled:opacity-50 font-sans font-light"
        />
        <button
          type="submit"
          disabled={!input.trim() || isProcessing || isComplete}
          className="p-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-black font-semibold transition-colors disabled:opacity-30 disabled:hover:bg-amber-600 shadow-md shadow-amber-500/5 shrink-0"
        >
          <Send className="w-4.5 h-4.5" />
        </button>
      </form>
    </div>
  );
}
