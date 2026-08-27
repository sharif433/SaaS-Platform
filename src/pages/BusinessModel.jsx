import React, { useState } from "react";
import { useStartup } from "../context/StartupContext";
import {
  Sparkles,
  RefreshCw,
  Briefcase,
  Users,
  Route,
  HeartHandshake,
  DollarSign,
  TrendingUp,
  Boxes,
  Activity,
  Gem,
  Coins,
  Edit2,
  Check,
  X,
  FileCheck
} from "lucide-react";

export const BusinessModel = ({ setActiveTab }) => {
  const { currentProject, loading, generateStep, updateBusinessModelCanvas, addToast } = useStartup();
  
  // Track which section is currently being edited
  const [editingSection, setEditingSection] = useState(null);
  const [editText, setEditText] = useState("");

  const handleGenerate = async () => {
    try {
      await generateStep("businessModel");
    } catch (e) {
      console.error(e);
    }
  };

  const startEditing = (key, currentItems) => {
    setEditingSection(key);
    setEditText(currentItems ? currentItems.join("\n") : "");
  };

  const saveEditing = (key) => {
    const items = editText
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
    
    updateBusinessModelCanvas(key, items);
    setEditingSection(null);
    setEditText("");
    addToast("Canvas updated and saved!");
  };

  const cancelEditing = () => {
    setEditingSection(null);
    setEditText("");
  };

  const canvasBlocks = [
    {
      key: "keyPartners",
      title: "Key Partners",
      icon: Boxes,
      gridClass: "col-span-12 md:col-span-4 lg:col-span-2 lg:row-span-2",
      description: "Who are our key partners and suppliers?"
    },
    {
      key: "keyActivities",
      title: "Key Activities",
      icon: Activity,
      gridClass: "col-span-12 md:col-span-4 lg:col-span-2 lg:row-span-1",
      description: "What key activities do our value propositions require?"
    },
    {
      key: "keyResources",
      title: "Key Resources",
      icon: Gem,
      gridClass: "col-span-12 md:col-span-4 lg:col-span-2 lg:row-span-1",
      description: "What key resources do our value propositions require?"
    },
    {
      key: "valuePropositions",
      title: "Value Propositions",
      icon: Sparkles,
      gridClass: "col-span-12 md:col-span-6 lg:col-span-2 lg:row-span-2",
      description: "What value do we deliver to the customer?"
    },
    {
      key: "customerRelationships",
      title: "Customer Relationships",
      icon: HeartHandshake,
      gridClass: "col-span-12 md:col-span-6 lg:col-span-2 lg:row-span-1",
      description: "How do we get, keep, and grow customers?"
    },
    {
      key: "channels",
      title: "Channels",
      icon: Route,
      gridClass: "col-span-12 md:col-span-6 lg:col-span-2 lg:row-span-1",
      description: "Through which channels do our customer segments want to be reached?"
    },
    {
      key: "customerSegments",
      title: "Customer Segments",
      icon: Users,
      gridClass: "col-span-12 md:col-span-6 lg:col-span-2 lg:row-span-2",
      description: "For whom are we creating value?"
    },
    {
      key: "costStructure",
      title: "Cost Structure",
      icon: DollarSign,
      gridClass: "col-span-12 lg:col-span-6 lg:row-span-1",
      description: "What are the most important costs inherent in our business model?"
    },
    {
      key: "revenueStreams",
      title: "Revenue Streams",
      icon: Coins,
      gridClass: "col-span-12 lg:col-span-6 lg:row-span-1",
      description: "For what value are our customers really willing to pay?"
    }
  ];

  return (
    <div className="space-y-8 p-6 animate-fade-in">
      {!currentProject?.idea ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/30 p-12 text-center">
          <Briefcase className="mx-auto h-12 w-12 text-indigo-500 mb-3" />
          <h3 className="font-heading text-lg font-bold text-white mb-1">Startup Idea Required</h3>
          <p className="text-sm text-slate-400 mb-6 max-w-sm mx-auto">
            You must generate a Startup Idea before initializing a Business Model Canvas.
          </p>
          <button
            onClick={() => setActiveTab("idea")}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500"
          >
            Go to Idea Generator
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Action Header Card */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
            <div>
              <h3 className="font-heading text-lg font-bold text-white mb-1">Business Model Canvas</h3>
              <p className="text-xs text-slate-400">
                Generate the operational elements of your startup model. Click any block's Edit icon to customize items.
              </p>
            </div>
            <div>
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 disabled:opacity-50 transition-all"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Structuring Canvas...</span>
                  </>
                ) : currentProject.businessModel ? (
                  <>
                    <RefreshCw className="h-4 w-4" />
                    <span>Regenerate Canvas</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Generate AI Canvas</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {loading ? (
            /* Skeletons */
            <div className="grid gap-4 grid-cols-12 shimmer-wrapper">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="col-span-12 md:col-span-4 rounded-xl border border-slate-800 bg-slate-900/20 p-5 h-44" />
              ))}
            </div>
          ) : currentProject.businessModel ? (
            /* Grid Canvas Layout */
            <div className="space-y-6">
              <div className="grid gap-4 grid-cols-12 lg:grid-rows-3">
                {canvasBlocks.map((block) => {
                  const BlockIcon = block.icon;
                  const items = currentProject.businessModel[block.key] || [];
                  const isEditing = editingSection === block.key;

                  return (
                    <div
                      key={block.key}
                      className={`group rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-5 backdrop-blur-sm transition-all flex flex-col justify-between min-h-[180px] hover:border-slate-700 ${block.gridClass}`}
                    >
                      <div>
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-slate-850 pb-2 mb-3">
                          <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-indigo-500/10 p-1.5 text-indigo-400">
                              <BlockIcon className="h-4 w-4" />
                            </div>
                            <h4 className="font-heading text-xs font-bold text-white uppercase tracking-wider">
                              {block.title}
                            </h4>
                          </div>

                          {/* Edit trigger button */}
                          {!isEditing && (
                            <button
                              onClick={() => startEditing(block.key, items)}
                              className="opacity-0 group-hover:opacity-100 rounded-lg p-1 text-slate-500 hover:bg-slate-900 hover:text-white transition-all"
                              title="Edit Section"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>

                        {/* Content Area */}
                        {isEditing ? (
                          <div className="space-y-2">
                            <textarea
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              rows="4"
                              placeholder="Enter one item per line..."
                              className="w-full rounded-lg border border-indigo-500 bg-slate-950 px-3 py-2 text-xs text-white resize-none"
                            />
                            <div className="flex items-center gap-1.5 justify-end">
                              <button
                                onClick={() => saveEditing(block.key)}
                                className="rounded bg-indigo-600 p-1 text-white hover:bg-indigo-500"
                                title="Save"
                              >
                                <Check className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={cancelEditing}
                                className="rounded bg-slate-900 border border-slate-805 p-1 text-slate-400 hover:text-white"
                                title="Cancel"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ) : (
                          <ul className="space-y-2">
                            {items.length === 0 ? (
                              <li className="text-[11px] text-slate-500 italic leading-snug">
                                {block.description}
                              </li>
                            ) : (
                              items.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-300 leading-snug">
                                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400/70 mt-1.5 shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))
                            )}
                          </ul>
                        )}
                      </div>

                      {/* Small inline note explaining key double click to edit */}
                      {!isEditing && (
                        <div className="mt-3 text-[9px] text-slate-600 flex items-center justify-between">
                          <span>Double-click card to edit</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Step Forward CTA */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/20 p-5 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Business Model Canvas finalized. Next, construct a timeline-based launch plan for client traction.
                </p>
                <button
                  onClick={() => setActiveTab("launch")}
                  className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-colors"
                >
                  <span>Create Launch Strategy</span>
                  <Sparkles className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* Empty State */
            <div className="rounded-2xl border-2 border-dashed border-slate-855 p-12 text-center">
              <Briefcase className="mx-auto h-12 w-12 text-slate-700 mb-3" />
              <h3 className="font-heading text-lg font-bold text-white mb-1">Canvas Awaiting</h3>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                No Business Model Canvas generated yet. Click "Generate AI Canvas" to create a structured grid model.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
