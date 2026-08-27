import React, { useState } from "react";
import { useStartup } from "../context/StartupContext";
import {
  Sparkles,
  RefreshCw,
  Copy,
  CheckCircle,
  Palette,
  BookOpen,
  Eye,
  Type,
  TrendingUp
} from "lucide-react";

export const Branding = ({ setActiveTab }) => {
  const { currentProject, loading, generateStep, addToast } = useStartup();
  const [copiedKey, setCopiedKey] = useState(null);

  const handleGenerate = async () => {
    try {
      await generateStep("branding");
    } catch (e) {
      console.error(e);
    }
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    addToast(`Copied ${key} hex code: ${text}`, "info");
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-8 p-6 animate-fade-in">
      {!currentProject?.idea ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/30 p-12 text-center">
          <BookOpen className="mx-auto h-12 w-12 text-indigo-500 mb-3" />
          <h3 className="font-heading text-lg font-bold text-white mb-1">Startup Idea Required</h3>
          <p className="text-sm text-slate-400 mb-6 max-w-sm mx-auto">
            You must generate a Startup Idea before creating branding guidelines.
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
              <h3 className="font-heading text-lg font-bold text-white mb-1">AI Branding Generator</h3>
              <p className="text-xs text-slate-400">
                Generate brand guidelines, origin stories, color palettes, and typography matching:{" "}
                <span className="font-semibold text-slate-300">"{currentProject.idea.startupName}"</span>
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
                    <span>Designing Brand...</span>
                  </>
                ) : currentProject.branding ? (
                  <>
                    <RefreshCw className="h-4 w-4" />
                    <span>Regenerate Branding</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Generate Branding Guidelines</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {loading ? (
            /* Skeleton State */
            <div className="grid gap-6 md:grid-cols-2 shimmer-wrapper">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/20 p-6 space-y-4">
                <div className="h-6 w-1/3 rounded bg-slate-800" />
                <div className="h-24 w-full rounded bg-slate-800/80" />
                <div className="h-6 w-1/2 rounded bg-slate-800" />
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/20 p-6 space-y-4">
                <div className="h-10 w-full rounded bg-slate-800" />
                <div className="h-20 w-full rounded bg-slate-800" />
              </div>
            </div>
          ) : currentProject.branding ? (
            /* Branding Results Grid */
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Left Column: Brand Story & Mission */}
              <div className="space-y-6 lg:col-span-7">
                {/* Brand Story */}
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                  <h3 className="font-heading text-base font-bold text-white mb-3 flex items-center gap-1.5">
                    <BookOpen className="h-5 w-5 text-indigo-400" />
                    <span>The Brand Story</span>
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                    {currentProject.branding.story}
                  </p>
                </div>

                {/* Mission & Vision */}
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Mission Statement
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentProject.branding.mission}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Vision Statement
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentProject.branding.vision}
                    </p>
                  </div>
                </div>

                {/* Brand Positioning & Personality */}
                <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                  <div>
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Market Positioning Statement
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed italic bg-slate-900/30 border border-slate-850 p-3 rounded-xl">
                      "{currentProject.branding.positioning}"
                    </p>
                  </div>

                  <div>
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Brand Voice & Personality Adjectives
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {currentProject.branding.personality?.map((p, i) => (
                        <span
                          key={i}
                          className="rounded-xl bg-indigo-500/10 border border-indigo-500/25 px-3 py-1.5 text-xs text-indigo-400 font-semibold"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual System & Logo */}
              <div className="space-y-6 lg:col-span-5">
                {/* Interactive Color Palette */}
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                  <h3 className="font-heading text-base font-bold text-white mb-4 flex items-center gap-1.5">
                    <Palette className="h-5 w-5 text-indigo-400" />
                    <span>Color Palette</span>
                  </h3>
                  <div className="space-y-3">
                    {currentProject.branding.colors?.map((color, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between rounded-xl bg-slate-950/40 p-3 border border-slate-850"
                      >
                        <div className="flex items-center gap-3.5">
                          {/* Colored swatch block */}
                          <div
                            className="h-10 w-10 rounded-lg shadow-inner border border-white/10 shrink-0"
                            style={{ backgroundColor: color.hex }}
                          />
                          <div>
                            <p className="text-xs font-bold text-white">{color.name}</p>
                            <p className="text-[10px] text-slate-500 uppercase tracking-wider">{color.usage}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => copyToClipboard(color.hex, `color-${i}`)}
                          className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-[11px] font-semibold text-slate-400 hover:text-white"
                        >
                          {copiedKey === `color-${i}` ? (
                            <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          <span>{color.hex}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Typography pairing */}
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                  <h3 className="font-heading text-base font-bold text-white mb-3 flex items-center gap-1.5">
                    <Type className="h-5 w-5 text-indigo-400" />
                    <span>Typography Pairings</span>
                  </h3>
                  {currentProject.branding.typography && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-xl bg-slate-950/40 p-3 border border-slate-850">
                          <span className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Headings</span>
                          <span className="text-sm font-semibold text-white">
                            {currentProject.branding.typography.headingFont}
                          </span>
                        </div>
                        <div className="rounded-xl bg-slate-950/40 p-3 border border-slate-850">
                          <span className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Body Text</span>
                          <span className="text-sm font-semibold text-white">
                            {currentProject.branding.typography.bodyFont}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {currentProject.branding.typography.description}
                      </p>
                    </div>
                  )}
                </div>

                {/* Logo design concept */}
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                  <h3 className="font-heading text-base font-bold text-white mb-3 flex items-center gap-1.5">
                    <Eye className="h-5 w-5 text-indigo-400" />
                    <span>Logo & Symbol Concept</span>
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {currentProject.branding.logoConcept}
                  </p>
                </div>
              </div>

              {/* Bottom Step Forward CTA */}
              <div className="lg:col-span-12 rounded-2xl border border-slate-800 bg-slate-900/20 p-5 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Branding guidelines completed successfully. You can now analyze market sizes and customer segments.
                </p>
                <button
                  onClick={() => setActiveTab("market")}
                  className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-colors"
                >
                  <span>Launch Market Research</span>
                  <Sparkles className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* Empty State */
            <div className="rounded-2xl border-2 border-dashed border-slate-850 p-12 text-center">
              <Palette className="mx-auto h-12 w-12 text-slate-700 mb-3" />
              <h3 className="font-heading text-lg font-bold text-white mb-1">Branding Guideline Awaiting</h3>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                No branding guidelines generated yet. Click "Generate Branding Guidelines" to create guidelines based on your startup idea.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
