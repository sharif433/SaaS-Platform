import React from "react";
import { useStartup } from "../context/StartupContext";
import {
  Sparkles,
  RefreshCw,
  CalendarDays,
  Target,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  MapPin,
  CheckSquare
} from "lucide-react";

export const LaunchPlanner = ({ setActiveTab }) => {
  const { currentProject, loading, generateStep } = useStartup();

  const handleGenerate = async () => {
    try {
      await generateStep("launchPlanner");
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-8 p-6 animate-fade-in">
      {!currentProject?.idea ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/30 p-12 text-center">
          <CalendarDays className="mx-auto h-12 w-12 text-indigo-500 mb-3" />
          <h3 className="font-heading text-lg font-bold text-white mb-1">Startup Idea Required</h3>
          <p className="text-sm text-slate-400 mb-6 max-w-sm mx-auto">
            You must generate a Startup Idea before creating a Launch Plan.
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
              <h3 className="font-heading text-lg font-bold text-white mb-1">AI Launch Planner</h3>
              <p className="text-xs text-slate-400">
                Generate timelines, acquisition channels, pricing models, and key post-launch indicators for:{" "}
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
                    <span>Structuring Plan...</span>
                  </>
                ) : currentProject.launchPlanner ? (
                  <>
                    <RefreshCw className="h-4 w-4" />
                    <span>Regenerate Strategy</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Generate Launch Plan</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {loading ? (
            /* Skeletons */
            <div className="space-y-6 rounded-2xl border border-slate-800 bg-[#0d1321]/20 p-6 shimmer-wrapper">
              <div className="h-6 w-1/4 rounded bg-slate-800" />
              <div className="space-y-4 pt-4">
                <div className="h-16 w-full rounded bg-slate-800/80" />
                <div className="h-16 w-full rounded bg-slate-800/80" />
                <div className="h-16 w-full rounded bg-slate-800/80" />
              </div>
            </div>
          ) : currentProject.launchPlanner ? (
            /* Results Presentation */
            <div className="space-y-8">
              {/* Timeline layout */}
              <div className="grid gap-6 lg:grid-cols-3">
                {/* Pre-launch */}
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm relative">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 border border-slate-800 text-[10px] font-bold text-slate-400">
                      01
                    </span>
                    <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
                      Pre-Launch Checklist
                    </h4>
                  </div>
                  <ul className="space-y-3">
                    {currentProject.launchPlanner.preLaunch?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckSquare className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                        <span className="leading-5">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Launch Week */}
                <div className="rounded-2xl border border-indigo-900/40 bg-indigo-950/5 p-6 backdrop-blur-sm relative">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/10 border border-indigo-500/25 text-[10px] font-bold text-indigo-400">
                      02
                    </span>
                    <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
                      Launch Week Actions
                    </h4>
                  </div>
                  <ul className="space-y-3">
                    {currentProject.launchPlanner.launchWeek?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckSquare className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                        <span className="leading-5">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* First 30 Days */}
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm relative">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 border border-slate-800 text-[10px] font-bold text-slate-400">
                      03
                    </span>
                    <h4 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
                      First 30 Days Growth
                    </h4>
                  </div>
                  <ul className="space-y-3">
                    {currentProject.launchPlanner.first30Days?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckSquare className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                        <span className="leading-5">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Marketing & Pricing */}
              <div className="grid gap-6 md:grid-cols-2">
                {/* Acquisition Channels */}
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm space-y-4">
                  <h3 className="font-heading text-base font-bold text-white flex items-center gap-1.5">
                    <Target className="h-5 w-5 text-indigo-400" />
                    <span>Customer Acquisition & Marketing</span>
                  </h3>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">Primary Marketing Channels</h4>
                    <div className="flex flex-wrap gap-2">
                      {currentProject.launchPlanner.marketingChannels?.map((ch, i) => (
                        <span
                          key={i}
                          className="rounded-xl bg-slate-900 border border-slate-800 px-3 py-1.5 text-xs text-slate-300 font-medium"
                        >
                          {ch}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 uppercase mb-1">Acquisition Strategy</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {currentProject.launchPlanner.customerAcquisition}
                    </p>
                  </div>
                </div>

                {/* Pricing & Social Media */}
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm space-y-4">
                  <h3 className="font-heading text-base font-bold text-white flex items-center gap-1.5">
                    <DollarSign className="h-5 w-5 text-indigo-400" />
                    <span>Pricing & Social Media Matrix</span>
                  </h3>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 uppercase mb-1">Pricing Tiers & Strategy</h4>
                    <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/30 border border-slate-850 p-3 rounded-xl">
                      {currentProject.launchPlanner.pricingStrategy}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-500 uppercase mb-2">Social Media Tactics</h4>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {currentProject.launchPlanner.socialMediaStrategy?.map((social, i) => (
                        <div
                          key={i}
                          className="rounded-lg bg-slate-950/40 border border-slate-850 p-2.5 text-center text-slate-300 text-[10px] leading-relaxed"
                        >
                          {social}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* KPIs & Future Milestones */}
              <div className="grid gap-6 md:grid-cols-2">
                {/* KPIs */}
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                  <h3 className="font-heading text-base font-bold text-white mb-3 flex items-center gap-1.5">
                    <TrendingUp className="h-5 w-5 text-indigo-400" />
                    <span>Key Performance Indicators (KPIs)</span>
                  </h3>
                  <div className="grid gap-3 grid-cols-2">
                    {currentProject.launchPlanner.kpis?.map((kpi, idx) => (
                      <div key={idx} className="rounded-xl bg-slate-900/40 p-3 border border-slate-850">
                        <span className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Metric {idx + 1}</span>
                        <span className="text-xs font-semibold text-white">{kpi}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Milestones timeline */}
                <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                  <h3 className="font-heading text-base font-bold text-white mb-3 flex items-center gap-1.5">
                    <CalendarDays className="h-5 w-5 text-indigo-400" />
                    <span>Growth Milestones</span>
                  </h3>
                  <div className="relative border-l border-slate-800 pl-4 ml-2 space-y-4">
                    {currentProject.launchPlanner.milestones?.map((milestone, idx) => (
                      <div key={idx} className="relative">
                        <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-indigo-500" />
                        <div>
                          <span className="text-[10px] font-bold text-indigo-400">{milestone.timeframe}</span>
                          <h4 className="text-xs font-semibold text-white">{milestone.name}</h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Launch Risks & Mitigations */}
              <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
                <h3 className="font-heading text-base font-bold text-white mb-4 flex items-center gap-1.5">
                  <AlertTriangle className="h-5 w-5 text-indigo-400" />
                  <span>Launch Risks & Mitigation Strategies</span>
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300 min-w-[400px]">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-semibold">
                        <th className="py-2.5 pr-4">Identified Risk</th>
                        <th className="py-2.5">Mitigation Strategy</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {currentProject.launchPlanner.risks?.map((riskObj, idx) => (
                        <tr key={idx}>
                          <td className="py-3 pr-4 font-bold text-white flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                            <span>{riskObj.risk}</span>
                          </td>
                          <td className="py-3 text-emerald-400/90 leading-relaxed">{riskObj.mitigation}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Bottom Step Forward CTA */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/20 p-5 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Timeline and launch checklist generated successfully. Next, compile a 10-slide pitch deck presentation.
                </p>
                <button
                  onClick={() => setActiveTab("deck")}
                  className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-colors"
                >
                  <span>Build Pitch Deck</span>
                  <Sparkles className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* Empty State */
            <div className="rounded-2xl border-2 border-dashed border-slate-855 p-12 text-center">
              <CalendarDays className="mx-auto h-12 w-12 text-slate-700 mb-3" />
              <h3 className="font-heading text-lg font-bold text-white mb-1">Launch Plan Awaiting</h3>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                No launch planner metrics generated yet. Click "Generate Launch Plan" to create your timeline checklists.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
