import React from "react";
import { useStartup } from "../context/StartupContext";
import {
  LayoutDashboard,
  Lightbulb,
  Palette,
  LineChart,
  Briefcase,
  CalendarDays,
  Presentation,
  BookOpen,
  Settings as SettingsIcon,
  Menu,
  X,
  Plus
} from "lucide-react";

export const Sidebar = ({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen }) => {
  const { currentProject, createProject } = useStartup();

  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "idea", label: "Idea Generator", icon: Lightbulb },
    { id: "branding", label: "Branding", icon: Palette, disabled: !currentProject?.idea },
    { id: "market", label: "Market Research", icon: LineChart, disabled: !currentProject?.idea },
    { id: "canvas", label: "Business Canvas", icon: Briefcase, disabled: !currentProject?.idea },
    { id: "launch", label: "Launch Planner", icon: CalendarDays, disabled: !currentProject?.idea },
    { id: "deck", label: "Presentation Deck", icon: Presentation, disabled: !currentProject?.idea },
    { id: "prompts", label: "Prompt Library", icon: BookOpen },
    { id: "settings", label: "Settings", icon: SettingsIcon },
  ];

  const handleNavClick = (tabId, disabled) => {
    if (disabled) return;
    setActiveTab(tabId);
    setSidebarOpen(false); // Close mobile sidebar on click
  };

  const handleCreateNewProject = () => {
    const name = prompt("Enter a name for your new startup project:");
    if (name) {
      createProject(name);
      setActiveTab("idea");
    }
  };

  return (
    <>
      {/* Mobile Backdrop overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-72 flex-col border-r border-slate-800 bg-[#0d1321] transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex h-20 items-center justify-between border-b border-slate-800 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/30">
              <Lightbulb className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="font-heading text-lg font-bold tracking-tight text-white">Startup Studio</h1>
              <span className="text-xs text-indigo-400 font-medium uppercase tracking-widest">AI Workspace</span>
            </div>
          </div>
          <button
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Current Project Info */}
        <div className="border-b border-slate-800 px-6 py-4">
          <div className="rounded-xl bg-slate-900/60 p-4 border border-slate-800/80">
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Active Workspace</p>
            {currentProject ? (
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="truncate text-sm font-semibold text-white" title={currentProject.name}>
                  {currentProject.name}
                </span>
                <span className="flex h-2 w-2 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
              </div>
            ) : (
              <div className="mt-2">
                <p className="text-xs text-slate-400 italic">No project active</p>
                <button
                  onClick={handleCreateNewProject}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  New Project
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-4">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id, item.disabled)}
                disabled={item.disabled}
                className={`group flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-left text-sm font-medium transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
                    : item.disabled
                    ? "opacity-40 cursor-not-allowed text-slate-600"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <Icon
                  className={`h-5 w-5 transition-colors ${
                    isActive ? "text-white" : item.disabled ? "text-slate-700" : "text-slate-400 group-hover:text-white"
                  }`}
                />
                <span className="flex-1 truncate">{item.label}</span>
                {item.disabled && (
                  <span className="rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 uppercase">
                    Lock
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer info */}
        <div className="border-t border-slate-800 p-4 text-center">
          <p className="text-[11px] text-slate-500">Startup Studio © 2026</p>
        </div>
      </aside>
    </>
  );
};
