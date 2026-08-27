import React, { useState, useEffect } from "react";
import { useStartup } from "../context/StartupContext";
import { BookOpen, Sparkles, Copy, Check, Edit2, Plus, Trash2, Save, Undo } from "lucide-react";

export const PromptLibrary = () => {
  const { addToast } = useStartup();
  const [prompts, setPrompts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  // New custom prompt form state
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("General");
  const [newTemplate, setNewTemplate] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);

  // Default curated prompts
  const curatedPrompts = [
    {
      id: "curated-1",
      title: "Startup Idea Generation",
      category: "Ideation",
      template: "Act as a venture builder. Generate a startup concept for an industry: {industry} solving the problem: {problem} for the target audience: {audience}. Include name, pitch, features, and revenue model.",
      isCurated: true
    },
    {
      id: "curated-2",
      title: "Branding Guidelines Creator",
      category: "Branding",
      template: "Create branding guidelines for a startup named {name}. Generate tagline, a 2-paragraph brand story, mission, vision, a hex color palette of 4 colors, and typography suggestions.",
      isCurated: true
    },
    {
      id: "curated-3",
      title: "SWOT Analysis Generator",
      category: "Market Research",
      template: "Provide a detailed SWOT analysis for {name} operating in {industry}. List 4 items each for Strengths, Weaknesses, Opportunities, and Threats with logical reasoning.",
      isCurated: true
    },
    {
      id: "curated-4",
      title: "Business Model Canvas Builder",
      category: "Strategy",
      template: "Draft a complete Business Model Canvas for {name}. Describe Partners, Key Activities, Key Resources, Value Propositions, Channels, Relations, Segments, Costs, and Revenue streams.",
      isCurated: true
    },
    {
      id: "curated-5",
      title: "Pricing Strategy Formulation",
      category: "Strategy",
      template: "Formulate a pricing strategy for {name}. Recommend free tiers, subscription models, or transaction commissions with comparisons against competitor models.",
      isCurated: true
    },
    {
      id: "curated-6",
      title: "VC Investor Pitch Deck Outline",
      category: "Pitching",
      template: "Draft a 10-slide VC pitch deck outline for {name}. Provide Slide Title and 3 high-impact bullet points for each slide focusing on market size, solution, business model, and launch strategy.",
      isCurated: true
    }
  ];

  // Load custom prompts from local storage on mount
  useEffect(() => {
    const savedCustom = localStorage.getItem("startup-studio:custom-prompts");
    let customList = [];
    if (savedCustom) {
      try {
        customList = JSON.parse(savedCustom);
      } catch (e) {
        console.error("Failed to parse custom prompts:", e);
      }
    }
    setPrompts([...curatedPrompts, ...customList]);
  }, []);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    addToast("Prompt copied to clipboard!", "success");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleEditStart = (promptObj) => {
    setEditingId(promptObj.id);
    setEditText(promptObj.template);
  };

  const handleEditSave = (id) => {
    const updatedPrompts = prompts.map((p) => {
      if (p.id === id) {
        return { ...p, template: editText };
      }
      return p;
    });
    setPrompts(updatedPrompts);

    // Save custom list specifically to local storage
    const customOnly = updatedPrompts.filter((p) => !p.isCurated);
    localStorage.setItem("startup-studio:custom-prompts", JSON.stringify(customOnly));

    setEditingId(null);
    setEditText("");
    addToast("Prompt updated successfully!");
  };

  const handleDelete = (id) => {
    const updatedPrompts = prompts.filter((p) => p.id !== id);
    setPrompts(updatedPrompts);

    const customOnly = updatedPrompts.filter((p) => !p.isCurated);
    localStorage.setItem("startup-studio:custom-prompts", JSON.stringify(customOnly));
    addToast("Custom prompt deleted.");
  };

  const handleAddPrompt = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newTemplate.trim()) return;

    const newPrompt = {
      id: "custom-" + Date.now(),
      title: newTitle.trim(),
      category: newCategory,
      template: newTemplate.trim(),
      isCurated: false
    };

    const updatedCustom = [...prompts.filter((p) => !p.isCurated), newPrompt];
    localStorage.setItem("startup-studio:custom-prompts", JSON.stringify(updatedCustom));

    setPrompts([...curatedPrompts, ...updatedCustom]);
    setNewTitle("");
    setNewTemplate("");
    setShowAddForm(false);
    addToast("Custom prompt added to your library!");
  };

  return (
    <div className="space-y-8 p-6 animate-fade-in">
      {/* Intro Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
        <div>
          <h3 className="font-heading text-lg font-bold text-white mb-1">Prompt Library</h3>
          <p className="text-xs text-slate-400">
            A repository of pre-engineered prompts. Copy templates directly, customize parameters, or create your own custom prompt templates.
          </p>
        </div>
        <div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-all"
          >
            <Plus className="h-4 w-4" />
            <span>Create Custom Prompt</span>
          </button>
        </div>
      </div>

      {/* Add Custom Prompt Form Card */}
      {showAddForm && (
        <div className="rounded-2xl border border-indigo-900/40 bg-indigo-950/5 p-6 space-y-4">
          <h3 className="font-heading text-base font-bold text-white flex items-center gap-1.5">
            <Sparkles className="h-4.5 w-4.5 text-indigo-400" />
            <span>New Custom Prompt Template</span>
          </h3>
          <form onSubmit={handleAddPrompt} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Prompt Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Competitive Price analysis"
                  required
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Category</label>
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="e.g. Sales, Marketing"
                  className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2 text-xs text-slate-350"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-1.5">Prompt Template Text</label>
              <textarea
                value={newTemplate}
                onChange={(e) => setNewTemplate(e.target.value)}
                rows="4"
                placeholder="Write your prompt template. You can use placeholders like {name} or {vertical}..."
                required
                className="w-full rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-xs text-white resize-none"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-2 text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
              >
                Save to Library
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Prompts Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {prompts.map((p) => {
          const isEditing = editingId === p.id;
          const isCopied = copiedId === p.id;

          return (
            <div
              key={p.id}
              className={`flex flex-col justify-between rounded-2xl border bg-[#0d1321]/30 p-6 transition-all duration-300 hover:border-slate-700 hover:bg-[#0d1321]/50 ${
                p.isCurated ? "border-slate-800/80" : "border-indigo-950/40 bg-indigo-950/5"
              }`}
            >
              <div>
                {/* Card Header */}
                <div className="flex items-start justify-between gap-2 border-b border-slate-850 pb-3 mb-4">
                  <div>
                    <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block mb-1">
                      {p.category}
                    </span>
                    <h4 className="font-heading text-sm font-bold text-white truncate max-w-[170px]" title={p.title}>
                      {p.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="rounded bg-slate-900 border border-slate-850 px-1.5 py-0.5 text-[9px] text-slate-500 uppercase">
                      {p.isCurated ? "Curated" : "Custom"}
                    </span>
                    {!p.isCurated && !isEditing && (
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="rounded p-1 text-slate-600 hover:text-rose-400 hover:bg-slate-900"
                        title="Delete Prompt"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Card Body - Content */}
                {isEditing ? (
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    rows="5"
                    className="w-full rounded-lg border border-indigo-500 bg-slate-950 p-2 text-xs text-slate-200 resize-none font-sans"
                  />
                ) : (
                  <p className="text-xs text-slate-350 leading-relaxed font-serif bg-slate-950/20 border border-slate-900 p-3.5 rounded-xl h-36 overflow-y-auto">
                    "{p.template}"
                  </p>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="flex items-center justify-between mt-5 pt-3 border-t border-slate-850">
                {isEditing ? (
                  <div className="flex items-center gap-2 w-full justify-end">
                    <button
                      onClick={() => handleEditSave(p.id)}
                      className="flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-indigo-500"
                    >
                      <Save className="h-3.5 w-3.5" />
                      <span>Save</span>
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-1.5 text-[11px] font-semibold text-slate-400 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Cancel</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => handleEditStart(p)}
                      className="flex items-center gap-1 rounded-lg border border-slate-850 bg-slate-900/20 px-3 py-1.5 text-[11px] font-semibold text-slate-400 hover:text-white"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                      <span>Customize</span>
                    </button>
                    <button
                      onClick={() => handleCopy(p.template, p.id)}
                      className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-indigo-500 transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-white" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Prompt</span>
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
