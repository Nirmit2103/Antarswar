"use client";

import { useAnalysisStore } from "../store/useAnalysisStore";
import { Key, Server, X, ShieldAlert } from "lucide-react";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const { apiKeys, updateAPIKeys } = useAnalysisStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />
      
      <div className="relative w-full max-w-md h-full glass-morphic border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300">
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Key className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl font-medium tracking-wide">System Settings</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-8 space-y-6">
            {/* Provider Selection */}
            <div className="space-y-2">
              <label className="text-sm text-slate-400 flex items-center gap-1.5">
                <Server className="w-4 h-4 text-purple-400" /> Active AI Provider
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["groq", "gemini", "openai"] as const).map((prov) => (
                  <button
                    key={prov}
                    onClick={() => updateAPIKeys({ provider: prov })}
                    className={`py-2 px-3 text-sm rounded-lg border font-medium uppercase transition-all duration-200 ${
                      apiKeys.provider === prov
                        ? "bg-purple-600/20 border-purple-500 text-purple-300 font-semibold"
                        : "bg-white/5 border-white/5 text-slate-400 hover:bg-white/10"
                    }`}
                  >
                    {prov}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 pt-2 leading-relaxed">
                The selected provider must have its API key configured in the project's server environment variables (e.g. <span className="font-mono text-purple-400">.env.local</span>).
              </p>
            </div>
          </div>
        </div>

        {/* Security / Privacy Warning */}
        <div className="mt-8 bg-purple-900/10 border border-purple-500/20 rounded-xl p-4 flex gap-3 items-start">
          <ShieldAlert className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs font-semibold text-purple-300">Privacy Assurance</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              API credentials are loaded exclusively on the server. Your keys are never transmitted to, exposed in, or cached by the frontend interface.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
