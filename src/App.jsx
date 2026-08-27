import React, { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Navbar } from "./components/Navbar";
import { Dashboard } from "./pages/Dashboard";
import { IdeaGenerator } from "./pages/IdeaGenerator";
import { Branding } from "./pages/Branding";
import { MarketResearch } from "./pages/MarketResearch";
import { BusinessModel } from "./pages/BusinessModel";
import { LaunchPlanner } from "./pages/LaunchPlanner";
import { PresentationPage } from "./pages/Presentation";
import { PromptLibrary } from "./pages/PromptLibrary";
import { Settings } from "./pages/Settings";
import { useStartup } from "./context/StartupContext";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { toasts, removeToast } = useStartup();

  const renderActiveTab = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard setActiveTab={setActiveTab} />;
      case "idea":
        return <IdeaGenerator setActiveTab={setActiveTab} />;
      case "branding":
        return <Branding setActiveTab={setActiveTab} />;
      case "market":
        return <MarketResearch setActiveTab={setActiveTab} />;
      case "canvas":
        return <BusinessModel setActiveTab={setActiveTab} />;
      case "launch":
        return <LaunchPlanner setActiveTab={setActiveTab} />;
      case "deck":
        return <PresentationPage setActiveTab={setActiveTab} />;
      case "prompts":
        return <PromptLibrary />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard setActiveTab={setActiveTab} />;
    }
  };

  const getToastIcon = (type) => {
    switch (type) {
      case "success": return <CheckCircle className="h-5 w-5 text-emerald-400" />;
      case "error": return <AlertCircle className="h-5 w-5 text-rose-400" />;
      case "warning": return <AlertTriangle className="h-5 w-5 text-amber-400" />;
      default: return <Info className="h-5 w-5 text-blue-400" />;
    }
  };

  const getToastClasses = (type) => {
    switch (type) {
      case "success": return "border-emerald-500/30 bg-emerald-950/10";
      case "error": return "border-rose-500/30 bg-rose-950/10";
      case "warning": return "border-amber-500/30 bg-amber-950/10";
      default: return "border-blue-500/30 bg-blue-950/10";
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#0b0f19]">
      {/* Sidebar navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main workspace area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar setSidebarOpen={setSidebarOpen} activeTab={activeTab} />
        
        {/* Scrollable page body */}
        <main className="flex-1 overflow-y-auto bg-slate-950/20">
          <div className="mx-auto max-w-7xl">
            {renderActiveTab()}
          </div>
        </main>
      </div>

      {/* Toast Notification Container Stack */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-start gap-3 rounded-2xl border p-4 shadow-xl backdrop-blur-md transition-all duration-300 animate-fade-in ${getToastClasses(
              toast.type
            )}`}
          >
            <div className="shrink-0">{getToastIcon(toast.type)}</div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-white">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white shrink-0 rounded-lg p-0.5"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
