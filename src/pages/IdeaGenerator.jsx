import React, { useState, useEffect } from "react";
import { useStartup } from "../context/StartupContext";
import {
  Brain,
  Sparkles,
  HelpCircle,
  TrendingUp,
  Target,
  FolderHeart,
  RefreshCw,
  Copy,
  CheckCircle,
  AlertTriangle
} from "lucide-react";

export const IdeaGenerator = ({ setActiveTab }) => {
  const {
    currentProject,
    loading,
    error,
    generateStep,
    saveProject,
    addToast
  } = useStartup();

  const [formData, setFormData] = useState({
    industry: "",
    problem: "",
    targetAudience: "",
    location: "Global",
    budget: "Flexible",
    interests: "",
    additionalInstructions: ""
  });

  const [simplePrompt, setSimplePrompt] = useState("");
  const [copiedKey, setCopiedKey] = useState(null);

  // Check if a quick prompt was queued from the Dashboard
  useEffect(() => {
    const pendingPrompt = localStorage.getItem("startup-studio:pending-quick-prompt");
    if (pendingPrompt && currentProject) {
      localStorage.removeItem("startup-studio:pending-quick-prompt");
      handleGenerateSimple(pendingPrompt);
    }
  }, [currentProject]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenerateDetailed = async (e) => {
    e.preventDefault();
    if (!currentProject) {
      addToast("Please create or open a project first.", "warning");
      setActiveTab("dashboard");
      return;
    }
    try {
      await generateStep("idea", formData);
    } catch (e) {
      console.error(e);
    }
  };

  const handleGenerateSimple = async (promptText) => {
    if (!currentProject) {
      addToast("Please create or open a project first.", "warning");
      setActiveTab("dashboard");
      return;
    }
    try {
      setSimplePrompt(promptText);
      await generateStep("idea", { simplePrompt: promptText });
    } catch (e) {
      console.error(e);
    }
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    addToast("Copied value to clipboard!", "info");
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const quickStartPrompts = [
    "Create a startup for college students",
    "Create a fintech startup for small businesses",
    "Create an AI healthcare startup",
    "Create a sustainable fashion startup"
  ];

  return (
    <div className="space-y-8 p-6 animate-fade-in">
      {!currentProject ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/30 p-12 text-center">
          <AlertTriangle className="mx-auto h-12 w-12 text-amber-500 mb-3" />
          <h3 className="font-heading text-lg font-bold text-white mb-1">No Active Project Workspace</h3>
          <p className="text-sm text-slate-400 mb-6 max-w-sm mx-auto">
            Please select an existing project or create a new one on the Dashboard before using the AI Idea Generator.
          </p>
          <button
            onClick={() => setActiveTab("dashboard")}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500"
          >
            Go to Dashboard
          </button>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left panel: Forms & Configuration */}
          <div className="space-y-6 lg:col-span-5">
            {/* Quick Prompts Chips */}
            <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6">
              <h3 className="font-heading text-sm font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-indigo-400" />
                <span>Quick Prompt Ideas</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {quickStartPrompts.map((promptText, i) => (
                  <button
                    key={i}
                    disabled={loading}
                    onClick={() => handleGenerateSimple(promptText)}
                    className="rounded-xl bg-slate-900 border border-slate-850 px-3.5 py-1.5 text-xs text-slate-300 hover:border-indigo-500/50 hover:bg-slate-850 hover:text-white transition-all disabled:opacity-50"
                  >
                    {promptText}
                  </button>
                ))}
              </div>
            </div>

            {/* Detailed Config Form */}
            <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6">
              <h3 className="font-heading text-sm font-bold text-slate-300 uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <Brain className="h-4 w-4 text-indigo-400" />
                <span>Configure Startup Details</span>
              </h3>
              <form onSubmit={handleGenerateDetailed} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Industry Vertical</label>
                  <input
                    type="text"
                    name="industry"
                    value={formData.industry}
                    onChange={handleInputChange}
                    placeholder="e.g. EdTech, Healthcare, Logistics"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Core Problem to Solve</label>
                  <textarea
                    name="problem"
                    value={formData.problem}
                    onChange={handleInputChange}
                    rows="2"
                    placeholder="What pain point does the customer face?"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm text-white resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Target Audience</label>
                  <input
                    type="text"
                    name="targetAudience"
                    value={formData.targetAudience}
                    onChange={handleInputChange}
                    placeholder="e.g. Freelancers, working mothers, kids"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm text-white"
                  />
                </div>

                <div className="grid gap-4 grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Target Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="e.g. Global, US, Local"
                      className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Budget Level</label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm text-slate-300"
                    >
                      <option value="Flexible">Flexible</option>
                      <option value="Bootstrap">Bootstrap</option>
                      <option value="Seed Fund">Seed level</option>
                      <option value="Venture Funded">Venture level</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Interests / Tech Stack</label>
                  <input
                    type="text"
                    name="interests"
                    value={formData.interests}
                    onChange={handleInputChange}
                    placeholder="e.g. AI, SaaS, blockchain, mobile app"
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Extra Instructions</label>
                  <textarea
                    name="additionalInstructions"
                    value={formData.additionalInstructions}
                    onChange={handleInputChange}
                    rows="2"
                    placeholder="Specify constraints, color themes, pricing models..."
                    className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/25 hover:bg-indigo-500 disabled:opacity-50 transition-all"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Creating Concept...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Generate Startup Idea</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right panel: Results Output or Skeletons */}
          <div className="lg:col-span-7">
            {loading ? (
              /* Loading Skeletons */
              <div className="space-y-6 rounded-2xl border border-slate-800 bg-[#0d1321]/20 p-6 shimmer-wrapper">
                <div className="h-6 w-1/3 rounded-lg bg-slate-800" />
                <div className="h-4 w-2/3 rounded-lg bg-slate-800" />
                <div className="space-y-2 pt-4">
                  <div className="h-24 w-full rounded-xl bg-slate-800/80" />
                  <div className="h-24 w-full rounded-xl bg-slate-800/80" />
                </div>
                <div className="flex gap-2">
                  <div className="h-8 w-20 rounded bg-slate-800" />
                  <div className="h-8 w-20 rounded bg-slate-800" />
                </div>
              </div>
            ) : currentProject.idea ? (
              /* Output results card */
              <div className="space-y-6 rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm relative">
                {/* Header buttons */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <span className="rounded bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 text-xs font-semibold text-indigo-400">
                      Generated Idea
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleGenerateSimple(simplePrompt || "Regenerate startup concept")}
                      className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-slate-300 hover:text-white"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Regenerate
                    </button>
                  </div>
                </div>

                {/* Primary Pitch */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h2 className="font-heading text-2xl font-extrabold text-white">
                      {currentProject.idea.startupName}
                    </h2>
                    <button
                      onClick={() => copyToClipboard(currentProject.idea.startupName, "name")}
                      className="text-slate-500 hover:text-slate-300"
                    >
                      {copiedKey === "name" ? (
                        <CheckCircle className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  <p className="text-sm font-medium text-indigo-400 italic">
                    "{currentProject.idea.tagline}"
                  </p>
                </div>

                {/* Problem & Solution Grid */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      The Problem
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentProject.idea.problem}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      The Solution
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentProject.idea.solution}
                    </p>
                  </div>
                </div>

                {/* Detailed Analysis Row */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Value Proposition
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/20 border border-slate-850 p-3 rounded-xl">
                      {currentProject.idea.valueProposition}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Business Opportunity
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentProject.idea.businessOpportunity}
                    </p>
                  </div>

                  {/* Target Audience Pills */}
                  <div>
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                      <Target className="h-4 w-4 text-slate-400" />
                      <span>Target Audience Segments</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {currentProject.idea.targetAudience?.map((aud, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-slate-900 border border-slate-800 px-3 py-1 text-xs text-slate-300 font-medium"
                        >
                          {aud}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Product Key Features */}
                  <div>
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Key Product Features
                    </h4>
                    <ul className="space-y-2">
                      {currentProject.idea.features?.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400 font-bold text-[10px]">
                            {i + 1}
                          </span>
                          <span className="leading-5">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Revenue Model */}
                  <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Revenue Model & Pricing Setup
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentProject.idea.revenueModel}
                    </p>
                  </div>
                </div>

                {/* Next Steps CTA */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
                  <p className="text-[11px] text-slate-500 italic max-w-sm">
                    Step 1 complete! You can now proceed to generating the branding story and guidelines.
                  </p>
                  <button
                    onClick={() => setActiveTab("branding")}
                    className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-colors"
                  >
                    <span>Generate Branding</span>
                    <Sparkles className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              /* Empty State */
              <div className="rounded-2xl border-2 border-dashed border-slate-850 p-12 text-center">
                <Brain className="mx-auto h-12 w-12 text-slate-700 mb-3" />
                <h3 className="font-heading text-lg font-bold text-white mb-1">Awaiting AI Generation</h3>
                <p className="text-sm text-slate-500 max-w-xs mx-auto">
                  Configure the vertical specs on the left and click Generate, or select one of the Quick Prompt suggestions.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
