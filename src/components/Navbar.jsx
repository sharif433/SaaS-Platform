import React from "react";
import { useStartup } from "../context/StartupContext";
import { Menu, WifiOff, Save, FileDown, ShieldAlert } from "lucide-react";
import { exportToPDF } from "../utils/pdfExport";

export const Navbar = ({ setSidebarOpen, activeTab }) => {
  const { currentProject, loading, isOffline, apiKeyConfigured, addToast } = useStartup();

  const handleExportPDF = async () => {
    if (!currentProject) {
      addToast("No active project to export.", "error");
      return;
    }
    if (!currentProject.idea) {
      addToast("Please generate a Startup Idea before exporting.", "warning");
      return;
    }
    try {
      addToast("Preparing PDF report...", "info");
      await exportToPDF(currentProject);
      addToast("PDF exported successfully!");
    } catch (e) {
      console.error(e);
      addToast("Failed to generate PDF. Please try again.", "error");
    }
  };

  const getTabTitle = () => {
    switch (activeTab) {
      case "dashboard": return "Studio Dashboard";
      case "idea": return "AI Startup Idea Generator";
      case "branding": return "Branding guidelines";
      case "market": return "Market Research Engine";
      case "canvas": return "Business Model Canvas";
      case "launch": return "Launch Planner timeline";
      case "deck": return "Pitch Deck Presentation";
      case "prompts": return "AI Prompt Library";
      case "settings": return "Studio Settings";
      default: return "AI Startup Studio";
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 w-full items-center justify-between border-b border-slate-800 bg-[#0b0f19]/80 px-6 backdrop-blur-md">
      {/* Left items */}
      <div className="flex items-center gap-4">
        <button
          className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </button>
        <div>
          <h2 className="font-heading text-lg font-bold text-white lg:text-xl">{getTabTitle()}</h2>
          {currentProject && (
            <p className="hidden text-xs text-slate-400 sm:block">
              Project: <span className="font-medium text-slate-300">{currentProject.name}</span>
            </p>
          )}
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3">
        {/* API Key Missing Badge */}
        {!apiKeyConfigured && (
          <div className="flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 border border-amber-500/20 text-amber-400 text-xs font-semibold">
            <ShieldAlert className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">No API Key</span>
          </div>
        )}

        {/* Offline Badge */}
        {isOffline ? (
          <div className="flex items-center gap-1.5 rounded-full bg-rose-500/10 px-3 py-1 border border-rose-500/20 text-rose-400 text-xs font-semibold animate-pulse">
            <WifiOff className="h-3.5 w-3.5" />
            <span>Offline</span>
          </div>
        ) : (
          <div className="hidden items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 border border-emerald-500/20 text-emerald-400 text-xs font-semibold sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Online</span>
          </div>
        )}

        {/* Loading Spinner */}
        {loading && (
          <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
            <svg className="animate-spin h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span className="hidden md:inline">Processing AI...</span>
          </div>
        )}

        {/* PDF Export Action */}
        {currentProject && currentProject.idea && (
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 rounded-xl bg-slate-900 border border-slate-800 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:text-white transition-all shadow-md shadow-black/10"
          >
            <FileDown className="h-4 w-4" />
            <span className="hidden md:inline">Export PDF</span>
          </button>
        )}
      </div>
    </header>
  );
};
