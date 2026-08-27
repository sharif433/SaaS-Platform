import React from "react";
import { useStartup } from "../context/StartupContext";
import {
  Sparkles,
  RefreshCw,
  LineChart,
  Grid,
  Users,
  Compass,
  ArrowRight,
  ShieldCheck,
  AlertOctagon
} from "lucide-react";

export const MarketResearch = ({ setActiveTab }) => {
  const { currentProject, loading, generateStep } = useStartup();

  const handleGenerate = async () => {
    try {
      await generateStep("marketResearch");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-8 p-6 animate-fade-in">
      {!currentProject?.idea ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/30 p-12 text-center">
          <LineChart className="mx-auto h-12 w-12 text-indigo-500 mb-3" />
          <h3 className="font-heading text-lg font-bold text-white mb-1">Startup Idea Required</h3>
          <p className="text-sm text-slate-400 mb-6 max-w-sm mx-auto">
            You must generate a Startup Idea before creating market research analysis.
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
              <h3 className="font-heading text-lg font-bold text-white mb-1">AI Market Research Engine</h3>
              <p className="text-xs text-slate-400">
                Generate SWOT metrics, customer segment files, competitive landscapes, and growth avenues for:{" "}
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
                    <span>Analyzing Markets...</span>
                  </>
                ) : currentProject.marketResearch ? (
                  <>
                    <RefreshCw className="h-4 w-4" />
                    <span>Regenerate Analysis</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Generate Market Research</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {loading ? (
            /* Skeletons */
            <div className="space-y-6 rounded-2xl border border-slate-800 bg-[#0d1321]/20 p-6 shimmer-wrapper">
              <div className="h-6 w-1/4 rounded bg-slate-800" />
              <div className="grid gap-4 sm:grid-cols-4">
                <div className="h-32 rounded bg-slate-800/80" />
                <div className="h-32 rounded bg-slate-800/80" />
                <div className="h-32 rounded bg-slate-800/80" />
                <div className="h-32 rounded bg-slate-800/80" />
              </div>
            </div>
          ) : currentProject.marketResearch ? (
            /* Results Layout */
            <div className="space-y-8">
              {/* SWOT Grid */}
              <div>
                <h3 className="font-heading text-base font-bold text-white mb-4 flex items-center gap-1.5">
                  <Grid className="h-5 w-5 text-indigo-400" />
                  <span>SWOT Analysis</span>
                </h3>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {/* Strengths */}
                  <div className="rounded-xl border border-emerald-900/40 bg-emerald-950/10 p-5 backdrop-blur-sm">
                    <h4 className="font-heading text-sm font-bold text-emerald-400 mb-3 border-b border-emerald-900/30 pb-1.5 uppercase tracking-wide">
                      Strengths
                    </h4>
                    <ul className="space-y-2">
                      {currentProject.marketResearch.swot?.strengths?.map((item, idx) => (
                        <li key={idx} className="text-xs text-emerald-100/85 leading-relaxed list-disc list-inside">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Weaknesses */}
                  <div className="rounded-xl border border-rose-900/40 bg-rose-950/10 p-5 backdrop-blur-sm">
                    <h4 className="font-heading text-sm font-bold text-rose-400 mb-3 border-b border-rose-900/30 pb-1.5 uppercase tracking-wide">
                      Weaknesses
                    </h4>
                    <ul className="space-y-2">
                      {currentProject.marketResearch.swot?.weaknesses?.map((item, idx) => (
                        <li key={idx} className="text-xs text-rose-100/85 leading-relaxed list-disc list-inside">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Opportunities */}
                  <div className="rounded-xl border border-blue-900/40 bg-blue-950/10 p-5 backdrop-blur-sm">
                    <h4 className="font-heading text-sm font-bold text-blue-400 mb-3 border-b border-blue-900/30 pb-1.5 uppercase tracking-wide">
                      Opportunities
                    </h4>
                    <ul className="space-y-2">
                      {currentProject.marketResearch.swot?.opportunities?.map((item, idx) => (
                        <li key={idx} className="text-xs text-blue-100/85 leading-relaxed list-disc list-inside">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Threats */}
                  <div className="rounded-xl border border-amber-900/40 bg-amber-950/10 p-5 backdrop-blur-sm">
                    <h4 className="font-heading text-sm font-bold text-amber-400 mb-3 border-b border-amber-900/30 pb-1.5 uppercase tracking-wide">
                      Threats
                    </h4>
                    <ul className="space-y-2">
                      {currentProject.marketResearch.swot?.threats?.map((item, idx) => (
                        <li key={idx} className="text-xs text-amber-100/85 leading-relaxed list-disc list-inside">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Target Market Description */}
              <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                <h3 className="font-heading text-base font-bold text-white mb-2">Target Market Landscape</h3>
                <p className="text-xs text-slate-355 text-slate-300 leading-relaxed">
                  {currentProject.marketResearch.targetMarket}
                </p>
              </div>

              {/* Customer segments & Pain points */}
              <div className="grid gap-6 md:grid-cols-2">
                {/* Segments Table */}
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-base font-bold text-white mb-3 flex items-center gap-1.5">
                      <Users className="h-5 w-5 text-indigo-400" />
                      <span>Customer Segments</span>
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead>
                          <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                            <th className="py-2.5 pr-4">Segment</th>
                            <th className="py-2.5">Characteristics</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-850">
                          {currentProject.marketResearch.customerSegments?.map((seg, idx) => (
                            <tr key={idx}>
                              <td className="py-3 pr-4 font-bold text-indigo-300 truncate max-w-[120px]">{seg.segment}</td>
                              <td className="py-3 leading- relaxed">{seg.characteristics}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Pain Points & Trends */}
                <div className="space-y-6">
                  {/* Pain Points */}
                  <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Core Pain Points Solved
                    </h4>
                    <ul className="space-y-2.5">
                      {currentProject.marketResearch.painPoints?.map((pain, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                          <span>{pain}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Industry Trends */}
                  <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                    <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Key Industry Trends
                    </h4>
                    <ul className="space-y-2.5">
                      {currentProject.marketResearch.trends?.map((trend, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <span className="flex h-1.5 w-1.5 rounded-full bg-violet-500 mt-1.5 shrink-0" />
                          <span>{trend}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Competitive Landscape matrix */}
              <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                <h3 className="font-heading text-base font-bold text-white mb-4">Competitor Matrix Analysis</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300 min-w-[500px]">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                        <th className="py-2.5 pr-4">Competitor Category</th>
                        <th className="py-2.5 pr-4">Type</th>
                        <th className="py-2.5 pr-4">Strengths</th>
                        <th className="py-2.5">Weaknesses</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {currentProject.marketResearch.competitors?.map((comp, idx) => (
                        <tr key={idx}>
                          <td className="py-3 pr-4 font-bold text-white">{comp.name}</td>
                          <td className="py-3 pr-4">
                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              comp.category?.toLowerCase().includes("direct")
                                ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                                : "bg-slate-800 text-slate-400"
                            }`}>
                              {comp.category}
                            </span>
                          </td>
                          <td className="py-3 pr-4 text-emerald-400/90">{comp.strengths}</td>
                          <td className="py-3 text-rose-400/90">{comp.weaknesses}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Competitive Advantages & Entry Strategies */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                  <h3 className="font-heading text-base font-bold text-white mb-3">Our Competitive Advantages</h3>
                  <ul className="space-y-3">
                    {currentProject.marketResearch.competitiveAdvantages?.map((adv, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                          ✓
                        </span>
                        <span className="leading-5">{adv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                  <h3 className="font-heading text-base font-bold text-white mb-3 flex items-center gap-1.5">
                    <Compass className="h-5 w-5 text-indigo-400" />
                    <span>Market Entry Suggestions</span>
                  </h3>
                  <ul className="space-y-3">
                    {currentProject.marketResearch.marketEntry?.map((rec, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                          {idx + 1}
                        </span>
                        <span className="leading-5">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* PDF Disclaimer / Accuracy Disclaimer */}
              <div className="rounded-xl bg-slate-950/60 p-4 border border-slate-900 flex gap-3 text-slate-500">
                <AlertOctagon className="h-5 w-5 text-slate-600 shrink-0 mt-0.5" />
                <p className="text-[10px] leading-relaxed">
                  <strong>AI Research Disclaimer:</strong> This market analysis is synthetically compiled using Google Gemini AI, leveraging general industry heuristics. It is designed as a starter model for brainstorming. Please verify figures, competitor information, and addressable metrics independently before committing financial resources.
                </p>
              </div>

              {/* Bottom Step Forward CTA */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/20 p-5 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Market analysis and SWOT complete. Next, structure your monetizations and operational loops in the Business Model Canvas.
                </p>
                <button
                  onClick={() => setActiveTab("canvas")}
                  className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-colors"
                >
                  <span>Build Business Canvas</span>
                  <Sparkles className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* Empty State */
            <div className="rounded-2xl border-2 border-dashed border-slate-855 p-12 text-center">
              <LineChart className="mx-auto h-12 w-12 text-slate-700 mb-3" />
              <h3 className="font-heading text-lg font-bold text-white mb-1">Market Research Awaiting</h3>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                No market insights generated yet. Click "Generate Market Research" to perform AI-powered competitor analysis and SWOT evaluation.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
