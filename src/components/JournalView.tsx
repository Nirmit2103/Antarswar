"use client";

import React, { useState } from "react";
import { useAnalysisStore } from "../store/useAnalysisStore";
import { Plus, Trash2, Calendar, Tag, X } from "lucide-react";

export default function JournalView() {
  const { journal, addJournalEntry, deleteJournalEntry } = useAnalysisStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newText, setNewText] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState("");

  const presetTags = ["Insight", "Pattern", "Exploration", "Sanctuary", "Flow", "Visibility", "Authenticity", "Shadow"];

  const handleToggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleAddCustomTag = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTag = customTag.trim();
    if (cleanTag && !selectedTags.includes(cleanTag)) {
      setSelectedTags([...selectedTags, cleanTag]);
      setCustomTag("");
    }
  };

  const handleSave = () => {
    if (!newText.trim()) return;
    addJournalEntry(newText.trim(), selectedTags);
    setNewText("");
    setSelectedTags([]);
    setIsModalOpen(false);
  };

  return (
    <div className="w-full space-y-6 animate-fade-in p-2">
      <div className="border-b border-white/5 pb-4">
        <h2 className="text-xl font-serif text-amber-200 uppercase tracking-widest">Self-Reflective Journal</h2>
        <p className="text-xs text-slate-400 font-light mt-1">
          Record your insights, memories, and observations. Map your own creative path.
        </p>
      </div>

      {/* Grid of entries */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Write New Note Card */}
        <div
          onClick={() => setIsModalOpen(true)}
          className="border border-dashed border-amber-500/20 hover:border-amber-500/40 rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer bg-stone-950/15 hover:bg-stone-950/30 transition-all duration-300 group h-[190px]"
        >
          <div className="w-10 h-10 rounded-full border border-amber-500/10 flex items-center justify-center text-amber-500/60 group-hover:text-amber-400 group-hover:border-amber-500/30 transition-all mb-3 bg-white/5">
            <Plus className="w-5 h-5" />
          </div>
          <span className="text-xs font-medium text-slate-400 group-hover:text-white transition-colors">Write Reflection</span>
          <span className="text-[10px] text-slate-600 mt-1 max-w-[150px]">Add your own thoughts or breakthroughs</span>
        </div>

        {/* Existing Journal Entries */}
        {journal.map((entry) => (
          <div
            key={entry.id}
            className="glass-morphic border border-white/5 hover:border-amber-500/10 rounded-2xl p-5 flex flex-col justify-between h-[190px] transition-all duration-300 relative group shadow-lg"
          >
            {/* Header info */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-amber-500/60" /> {entry.date}
                </span>
                {/* Delete button, shown on hover */}
                <button
                  onClick={() => deleteJournalEntry(entry.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:text-red-400 text-slate-500 rounded"
                  title="Delete reflection"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Body text */}
              <p className="text-xs text-slate-300 font-serif italic leading-relaxed line-clamp-4">
                "{entry.text}"
              </p>
            </div>

            {/* Tags row */}
            <div className="flex flex-wrap gap-1 pt-3 border-t border-white/5 shrink-0 max-h-[38px] overflow-hidden">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[8px] font-mono tracking-wider font-semibold border border-amber-500/15 bg-amber-500/5 text-amber-400/80 px-1.5 py-0.5 rounded-md flex items-center gap-0.5"
                >
                  <Tag className="w-2 h-2" /> {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* New Reflection Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
          <div className="glass-morphic border border-white/10 w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-black/20">
              <h3 className="text-sm font-semibold tracking-widest text-amber-300 uppercase">New Reflection</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Your reflection</label>
                <textarea
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  placeholder="What breakthroughs or realizations did you experience today?"
                  rows={4}
                  className="w-full bg-stone-950/50 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-500/50 placeholder-slate-600 resize-none font-serif leading-relaxed"
                />
              </div>

              {/* Tag Picker */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Assign Tags</label>
                <div className="flex flex-wrap gap-1">
                  {presetTags.map((tag) => {
                    const isSelected = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleToggleTag(tag)}
                        className={`text-[9px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md border transition-all ${
                          isSelected
                            ? "bg-amber-500/10 border-amber-500 text-amber-300 font-semibold"
                            : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>

                {/* Custom tag input */}
                <form onSubmit={handleAddCustomTag} className="flex gap-2 pt-1.5">
                  <input
                    type="text"
                    value={customTag}
                    onChange={(e) => setCustomTag(e.target.value)}
                    placeholder="Add custom tag..."
                    className="bg-stone-950/40 border border-white/10 rounded-lg px-3 py-1.5 text-[10px] text-slate-300 placeholder-slate-600 focus:outline-none focus:border-amber-500/30 flex-1"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-white/5 border border-white/5 rounded-lg text-[10px] text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    Add
                  </button>
                </form>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="px-6 py-4 border-t border-white/5 bg-black/10 flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-xs text-slate-400 hover:bg-white/10 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!newText.trim()}
                className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-black text-xs font-semibold tracking-wider uppercase transition-colors disabled:opacity-40"
              >
                Save Reflection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
