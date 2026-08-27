import React, { useState, useEffect } from "react";
import { useStartup } from "../context/StartupContext";
import { getApiKey } from "../services/geminiService";
import { Settings as SettingsIcon, ShieldCheck, Key, RefreshCw, AlertTriangle, Eye, EyeOff, Trash2, Wifi } from "lucide-react";

export const Settings = () => {
  const { apiKeyConfigured, refreshApiKeyStatus, addToast, projects } = useStartup();
  const [inputKey, setInputKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [keySource, setKeySource] = useState("");

  useEffect(() => {
    // Load local storage key if present
    const saved = localStorage.getItem("gemini_api_key") || "";
    setInputKey(saved);
    determineKeySource();
  }, [apiKeyConfigured]);

  const determineKeySource = () => {
    const saved = localStorage.getItem("gemini_api_key");
    const env = import.meta.env.VITE_GEMINI_API_KEY;

    if (saved) {
      setKeySource("Stored securely in your Browser Cache (LocalStorage)");
    } else if (env) {
      setKeySource("Loaded from local environment file (.env)");
    } else {
      setKeySource("No active API key loaded. AI features will be disabled.");
    }
  };

  const handleSaveKey = (e) => {
    e.preventDefault();
    if (!inputKey.trim()) {
      localStorage.removeItem("gemini_api_key");
      addToast("API Key removed from browser cache.", "info");
    } else {
      localStorage.setItem("gemini_api_key", inputKey.trim());
      addToast("API Key saved to browser cache!");
    }
    refreshApiKeyStatus();
  };

  const handleClearKey = () => {
    localStorage.removeItem("gemini_api_key");
    setInputKey("");
    refreshApiKeyStatus();
    addToast("Browser cached key cleared.", "info");
  };

  const handleWipeDatabase = () => {
    const confirmWipe = window.confirm(
      "Are you absolutely sure you want to delete all saved projects, custom prompts, and API configurations? This cannot be undone."
    );
    if (confirmWipe) {
      localStorage.clear();
      refreshApiKeyStatus();
      setInputKey("");
      addToast("All local workspace database files wiped successfully.", "warning");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    }
  };

  return (
    <div className="space-y-8 p-6 animate-fade-in max-w-4xl">
      {/* API Key Panel */}
      <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm space-y-5">
        <h3 className="font-heading text-base font-bold text-white flex items-center gap-2">
          <Key className="h-5 w-5 text-indigo-400" />
          <span>Google Gemini API Key Setup</span>
        </h3>

        <div className="rounded-xl bg-slate-900/50 border border-slate-850 p-4 space-y-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Key Source:</span>
            <span className="text-xs font-semibold text-indigo-400">{keySource}</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Your key is used exclusively to contact the official Gemini Chat Completions endpoint (`gemini-3.5-flash`). It is processed entirely client-side and is never shared, sent, or uploaded to any third-party databases.
          </p>
        </div>

        <form onSubmit={handleSaveKey} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Enter Gemini API Key</label>
            <div className="relative">
              <input
                type={showKey ? "text" : "password"}
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full rounded-xl border border-slate-800 bg-slate-900/60 pl-4 pr-12 py-2.5 text-xs text-white"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3.5 top-2.5 text-slate-500 hover:text-slate-350"
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-all"
            >
              Save API Key
            </button>
            {inputKey && (
              <button
                type="button"
                onClick={handleClearKey}
                className="rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-2 text-xs text-slate-400 hover:text-white"
              >
                Clear Key
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Offline Mode Details */}
      <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm space-y-4">
        <h3 className="font-heading text-base font-bold text-white flex items-center gap-2">
          <Wifi className="h-5 w-5 text-indigo-400" />
          <span>Offline Support Information</span>
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed">
          AI Startup Studio operates fully client-side. The platform caches all generated startup ideas, branding palettes, competitor research matrices, timeline planner milestones, and presentation slides into your browser's local cache. 
        </p>
        <div className="rounded-xl bg-indigo-950/5 border border-indigo-950/20 p-4">
          <p className="text-xs text-indigo-400 font-semibold mb-1">
            "AI generation requires an internet connection, but your saved startup projects are still available."
          </p>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            If you disconnect from the internet, you can still view, open, search, and delete your saved startup files. You can also manually edit existing Business Model Canvas cards. Once you reconnect to the network, generative features will automatically resume working.
          </p>
        </div>
      </div>

      {/* Dangerous settings: wipes local storage */}
      <div className="rounded-2xl border border-rose-950/30 bg-rose-950/5 p-6 space-y-4">
        <h3 className="font-heading text-base font-bold text-rose-400 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-rose-500" />
          <span>Dangerous Settings</span>
        </h3>
        <p className="text-xs text-rose-200/75 leading-relaxed">
          Wiping the database will permanently delete all {projects.length} startup project profiles, customized templates, saved prompts, and local cache settings. There is no backup.
        </p>
        <button
          onClick={handleWipeDatabase}
          className="flex items-center gap-1.5 rounded-xl bg-rose-600/10 border border-rose-500/30 px-4 py-2.5 text-xs font-semibold text-rose-400 hover:bg-rose-600 hover:text-white transition-all shadow-md shadow-rose-950/20"
        >
          <Trash2 className="h-4 w-4" />
          <span>Wipe Local Cache Database</span>
        </button>
      </div>
    </div>
  );
};
