import React, { useState } from "react";
import { useStartup } from "../context/StartupContext";
import {
  Folder,
  Calendar,
  Trash2,
  ExternalLink,
  Plus,
  Rocket,
  CheckCircle2,
  Circle,
  TrendingUp,
  Brain,
  ShieldCheck
} from "lucide-react";

export const Dashboard = ({ setActiveTab }) => {
  const {
    projects,
    currentProject,
    createProject,
    deleteProject,
    openProject,
    apiKeyConfigured,
    isOffline
  } = useStartup();

  const [newProjectName, setNewProjectName] = useState("");
  const [quickPrompt, setQuickPrompt] = useState("");

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    const project = createProject(newProjectName);
    if (project) {
      setNewProjectName("");
      setActiveTab("idea");
    }
  };

  const handleQuickPromptSubmit = (e) => {
    e.preventDefault();
    if (!quickPrompt.trim()) return;
    const name = quickPrompt.trim().substring(0, 30) + "...";
    const project = createProject(name);
    if (project) {
      // Store quick prompt so the IdeaGenerator page can pick it up
      localStorage.setItem("startup-studio:pending-quick-prompt", quickPrompt);
      setQuickPrompt("");
      setActiveTab("idea");
    }
  };

  const getCompletionStats = (project) => {
    const steps = [
      { key: "idea", label: "Idea" },
      { key: "branding", label: "Branding" },
      { key: "marketResearch", label: "Market Research" },
      { key: "businessModel", label: "Business Canvas" },
      { key: "launchPlanner", label: "Launch Plan" },
      { key: "presentation", label: "Pitch Deck" }
    ];

    const completed = steps.filter((step) => !!project[step.key]).length;
    const percentage = Math.round((completed / steps.length) * 100);
    return { completed, total: steps.length, percentage, steps };
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return "Never";
    return new Date(timestamp).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div className="space-y-8 p-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-950 p-8 border border-slate-800 shadow-xl shadow-indigo-950/20">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
            <Rocket className="h-3.5 w-3.5" />
            <span>Welcome to Startup Studio</span>
          </div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Build your startup plan in minutes.
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Enter a simple idea, and let AI generate branding assets, customer profiles, SWOT analysis, an interactive Business Model Canvas, launch timeline checklists, and a ready-to-use pitch deck.
          </p>
        </div>
        <div className="absolute right-0 top-0 bottom-0 hidden w-1/3 opacity-15 md:block bg-gradient-to-l from-indigo-500 to-transparent blur-3xl" />
      </div>

      {/* Grid of quick inputs */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Quick Idea Generator form */}
        <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/50 p-6 backdrop-blur-sm">
          <h3 className="font-heading text-lg font-bold text-white mb-2">⚡ Quick Prompt Generator</h3>
          <p className="text-xs text-slate-400 mb-4">
            Type any simple prompt (e.g. "Fintech app for gig workers") to quickly bootstrap a project.
          </p>
          <form onSubmit={handleQuickPromptSubmit} className="space-y-3">
            <input
              type="text"
              value={quickPrompt}
              onChange={(e) => setQuickPrompt(e.target.value)}
              placeholder="e.g. Create a sustainable fashion marketplace..."
              className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm text-white placeholder-slate-500"
            />
            <button
              type="submit"
              disabled={!quickPrompt.trim() || isOffline}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/25 hover:bg-indigo-500 disabled:opacity-50 transition-all"
            >
              <Brain className="h-4 w-4" />
              Generate Startup Concept
            </button>
          </form>
        </div>

        {/* Create new project by name */}
        <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/50 p-6 backdrop-blur-sm">
          <h3 className="font-heading text-lg font-bold text-white mb-2">📁 Create Empty Project</h3>
          <p className="text-xs text-slate-400 mb-4">
            Create an empty project folder to manually enter features or structure your ideas step-by-step.
          </p>
          <form onSubmit={handleCreateProject} className="space-y-3">
            <input
              type="text"
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder="e.g. My Telehealth Idea"
              className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm text-white placeholder-slate-500"
            />
            <button
              type="submit"
              disabled={!newProjectName.trim()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 border border-slate-850 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-850 hover:text-white transition-all"
            >
              <Plus className="h-4 w-4" />
              Create Project Folder
            </button>
          </form>
        </div>
      </div>

      {/* Metrics Summary Row */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4 flex items-center gap-4">
          <div className="rounded-lg bg-indigo-500/10 p-2 text-indigo-400">
            <Folder className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Total Projects</span>
            <span className="text-xl font-bold text-white">{projects.length}</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4 flex items-center gap-4">
          <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-400">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Active Project</span>
            <span className="text-sm font-bold text-white truncate max-w-[120px] block">
              {currentProject ? currentProject.name : "None"}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4 flex items-center gap-4">
          <div className="rounded-lg bg-violet-500/10 p-2 text-violet-400">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Gemini API Status</span>
            <span className="text-xs font-bold text-white">
              {apiKeyConfigured ? "Configured" : "Not Setup"}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4 flex items-center gap-4">
          <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Internet Link</span>
            <span className="text-xs font-bold text-white">
              {isOffline ? "Offline Mode" : "Connected"}
            </span>
          </div>
        </div>
      </div>

      {/* Projects List */}
      <div>
        <h2 className="font-heading text-xl font-bold text-white mb-4 flex items-center gap-2">
          <span>Your Startup Projects</span>
          <span className="rounded-full bg-slate-800 px-2 py-0.5 text-xs text-slate-400 font-medium">
            {projects.length}
          </span>
        </h2>

        {projects.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-800 p-12 text-center">
            <Folder className="mx-auto h-12 w-12 text-slate-700 mb-3" />
            <h3 className="font-heading text-lg font-bold text-white mb-1">No Projects Found</h3>
            <p className="text-sm text-slate-500 mb-6 max-w-sm mx-auto">
              You haven't created any startup concepts yet. Enter an idea or prompt above to get started!
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => {
              const { completed, total, percentage, steps } = getCompletionStats(project);
              const isActive = currentProject && currentProject.id === project.id;
              return (
                <div
                  key={project.id}
                  className={`group relative flex flex-col justify-between rounded-2xl border bg-[#0d1321]/30 p-6 transition-all duration-300 hover:border-indigo-500/50 hover:bg-[#0d1321]/50 ${
                    isActive ? "border-indigo-600 bg-[#0d1321]/60" : "border-slate-800"
                  }`}
                >
                  {/* Top: Project Title & Date */}
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-heading text-lg font-bold text-white group-hover:text-indigo-400 transition-colors truncate" title={project.name}>
                        {project.name}
                      </h3>
                      {isActive && (
                        <span className="rounded bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 text-[9px] font-bold text-indigo-400 uppercase tracking-wide">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                      <Calendar className="h-3.5 w-3.5 shrink-0" />
                      <span>Updated: {formatDate(project.lastUpdated)}</span>
                    </div>
                  </div>

                  {/* Middle: Progress Checklist */}
                  <div className="my-6 space-y-4">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                        <span className="text-slate-400">Plan Progress</span>
                        <span className="text-indigo-400">{percentage}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>

                    {/* Stage ticks */}
                    <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                      {steps.map((step) => {
                        const isDone = !!project[step.key];
                        return (
                          <div key={step.key} className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                            {isDone ? (
                              <CheckCircle2 className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                            ) : (
                              <Circle className="h-3.5 w-3.5 text-slate-700 shrink-0" />
                            )}
                            <span className="truncate">{step.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bottom Actions */}
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-900">
                    <button
                      onClick={() => openProject(project.id)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 border border-slate-800 px-3 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-800 hover:text-white transition-all"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Open Studio
                    </button>
                    <button
                      onClick={() => deleteProject(project.id)}
                      className="rounded-xl border border-slate-800 p-2 text-slate-500 hover:bg-rose-500/10 hover:border-rose-500/30 hover:text-rose-400 transition-all"
                      title="Delete Project"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
