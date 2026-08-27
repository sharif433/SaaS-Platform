import React, { useState, useEffect, useRef } from "react";
import { useStartup } from "../context/StartupContext";
import {
  Sparkles,
  RefreshCw,
  Presentation,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  BookOpen,
  ArrowRight
} from "lucide-react";

export const PresentationPage = ({ setActiveTab }) => {
  const { currentProject, loading, generateStep, addToast } = useStartup();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const slideRef = useRef(null);

  const handleGenerate = async () => {
    try {
      await generateStep("presentation");
      setCurrentSlideIndex(0);
    } catch (e) {
      console.error(e);
    }
  };

  // Keyboard navigation listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!currentProject?.presentation) return;
      if (e.key === "ArrowRight") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "Escape" && isFullscreen) {
        exitFullscreen();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentProject, currentSlideIndex, isFullscreen]);

  // Fullscreen state listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const nextSlide = () => {
    if (!currentProject?.presentation) return;
    if (currentSlideIndex < currentProject.presentation.length - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (!currentProject?.presentation) return;
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
    }
  };

  const toggleFullscreen = () => {
    if (!slideRef.current) return;
    if (!document.fullscreenElement) {
      slideRef.current.requestFullscreen().catch((err) => {
        console.error("Error attempting to enable fullscreen:", err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const exitFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    }
  };

  const slides = currentProject?.presentation || [];
  const currentSlide = slides[currentSlideIndex];

  // Helper check to verify if all steps are generated (prerequisites for pitch deck)
  const isPlanComplete =
    currentProject?.idea &&
    currentProject?.branding &&
    currentProject?.marketResearch &&
    currentProject?.businessModel &&
    currentProject?.launchPlanner;

  return (
    <div className="space-y-8 p-6 animate-fade-in">
      {!isPlanComplete ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0d1321]/30 p-12 text-center space-y-6">
          <Presentation className="mx-auto h-12 w-12 text-indigo-500" />
          <h3 className="font-heading text-lg font-bold text-white">Full Plan Details Required</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto">
            To build a cohesive 10-slide pitch presentation, Gemini requires completion of all previous workspace modules:
          </p>
          <div className="grid gap-2 grid-cols-2 max-w-xs mx-auto text-left text-xs">
            <div className="flex items-center gap-1.5 text-slate-350">
              <span className={`h-2 w-2 rounded-full ${currentProject?.idea ? "bg-emerald-500" : "bg-slate-700"}`} />
              <span>Startup Idea</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-350">
              <span className={`h-2 w-2 rounded-full ${currentProject?.branding ? "bg-emerald-500" : "bg-slate-700"}`} />
              <span>Branding Guideline</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-350">
              <span className={`h-2 w-2 rounded-full ${currentProject?.marketResearch ? "bg-emerald-500" : "bg-slate-700"}`} />
              <span>Market Research</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-350">
              <span className={`h-2 w-2 rounded-full ${currentProject?.businessModel ? "bg-emerald-500" : "bg-slate-700"}`} />
              <span>Business Canvas</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-350">
              <span className={`h-2 w-2 rounded-full ${currentProject?.launchPlanner ? "bg-emerald-500" : "bg-slate-700"}`} />
              <span>Launch Plan</span>
            </div>
          </div>
          <button
            onClick={() => {
              if (!currentProject?.idea) setActiveTab("idea");
              else if (!currentProject?.branding) setActiveTab("branding");
              else if (!currentProject?.marketResearch) setActiveTab("market");
              else if (!currentProject?.businessModel) setActiveTab("canvas");
              else setActiveTab("launch");
            }}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500"
          >
            Complete Missing Modules
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Action Header Card */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0d1321]/40 p-6 backdrop-blur-sm">
            <div>
              <h3 className="font-heading text-lg font-bold text-white mb-1">AI Pitch Deck Presentation</h3>
              <p className="text-xs text-slate-400">
                Compile a 10-slide VC investor pitch presentation based on your completed business structure.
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
                    <span>Structuring Deck...</span>
                  </>
                ) : slides.length > 0 ? (
                  <>
                    <RefreshCw className="h-4 w-4" />
                    <span>Regenerate Slides</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Generate Presentation</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {loading ? (
            /* Skeletons */
            <div className="rounded-3xl border border-slate-850 bg-slate-900/10 p-12 h-96 flex flex-col justify-between shimmer-wrapper">
              <div className="h-8 w-1/4 rounded bg-slate-800" />
              <div className="space-y-4">
                <div className="h-6 w-3/4 rounded bg-slate-800/85" />
                <div className="h-6 w-2/3 rounded bg-slate-800/85" />
                <div className="h-6 w-1/2 rounded bg-slate-800/85" />
              </div>
              <div className="h-10 w-24 rounded bg-slate-800" />
            </div>
          ) : slides.length > 0 && currentSlide ? (
            /* Slide Deck Container */
            <div className="space-y-4">
              {/* Slide Workspace wrapper */}
              <div
                ref={slideRef}
                className="group relative flex min-h-[460px] flex-col justify-between rounded-3xl border border-slate-800 bg-gradient-to-tr from-[#0b0f19] via-[#0d1321] to-[#161a29] p-8 md:p-12 shadow-2xl transition-all"
              >
                {/* Fullscreen control overlay */}
                <div className="absolute right-6 top-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={toggleFullscreen}
                    className="rounded-xl bg-slate-950/80 border border-slate-800 p-2.5 text-slate-400 hover:text-white transition-all backdrop-blur-md"
                    title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Presentation"}
                  >
                    {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                  </button>
                </div>

                {/* Slide Header */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">
                    Slide {currentSlide.slideNumber} / {slides.length}
                  </span>
                  <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                    {currentProject.idea.startupName}
                  </span>
                </div>

                {/* Slide Content */}
                <div className="my-auto py-8 space-y-6 max-w-3xl">
                  <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl md:text-5xl tracking-tight leading-tight">
                    {currentSlide.title}
                  </h2>
                  <ul className="space-y-3.5 pl-1.5">
                    {currentSlide.bullets?.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm md:text-base text-slate-350 leading-relaxed"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400 font-bold text-xs mt-0.5">
                          ✓
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Slide Footer */}
                <div className="flex items-center justify-between border-t border-slate-900 pt-6">
                  {/* Left-right controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={prevSlide}
                      disabled={currentSlideIndex === 0}
                      className="rounded-xl border border-slate-800 bg-slate-950/40 p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      onClick={nextSlide}
                      disabled={currentSlideIndex === slides.length - 1}
                      className="rounded-xl border border-slate-800 bg-slate-950/40 p-2 text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-600 uppercase tracking-widest font-semibold">
                      Use Arrow Keys for navigation
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Step Forward CTA */}
              <div className="rounded-2xl border border-slate-800 bg-slate-900/20 p-5 flex items-center justify-between gap-4">
                <p className="text-xs text-slate-400">
                  Your pitch deck is complete! You can view and edit custom prompts in the library or download the full plan as a PDF.
                </p>
                <button
                  onClick={() => setActiveTab("prompts")}
                  className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-500 transition-colors"
                >
                  <span>Explore Prompt Library</span>
                  <BookOpen className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* Empty State */
            <div className="rounded-2xl border-2 border-dashed border-slate-855 p-12 text-center">
              <Presentation className="mx-auto h-12 w-12 text-slate-700 mb-3" />
              <h3 className="font-heading text-lg font-bold text-white mb-1">Slides Awaiting</h3>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                No presentation generated yet. Click "Generate Presentation" to create a 10-slide venture capitalist pitch deck.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
