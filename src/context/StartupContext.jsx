import React, { createContext, useContext, useState, useEffect } from "react";
import * as geminiService from "../services/geminiService";

const StartupContext = createContext();

export const useStartup = () => {
  const context = useContext(StartupContext);
  if (!context) {
    throw new Error("useStartup must be used within a StartupProvider");
  }
  return context;
};

export const StartupProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [apiKeyConfigured, setApiKeyConfigured] = useState(!!geminiService.getApiKey());
  const [toasts, setToasts] = useState([]);

  // Load projects from localStorage on startup
  useEffect(() => {
    const savedProjects = localStorage.getItem("startup-studio:projects");
    if (savedProjects) {
      try {
        setProjects(JSON.parse(savedProjects));
      } catch (e) {
        console.error("Failed to parse projects from local storage:", e);
        setProjects([]);
      }
    }

    // Event listeners for offline/online tracking
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Update API Key state whenever settings change or localStorage keys change
  const refreshApiKeyStatus = () => {
    setApiKeyConfigured(!!geminiService.getApiKey());
  };

  // Toast notifications manager
  const addToast = (message, type = "success") => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Local Storage helper
  const saveProjectsToStorage = (updatedProjects) => {
    setProjects(updatedProjects);
    localStorage.setItem("startup-studio:projects", JSON.stringify(updatedProjects));
  };

  // Create a new blank project
  const createProject = (name) => {
    if (!name.trim()) return null;
    const newProject = {
      id: Date.now().toString(),
      name: name.trim(),
      lastUpdated: Date.now(),
      idea: null,
      branding: null,
      marketResearch: null,
      businessModel: null,
      launchPlanner: null,
      presentation: null,
    };

    const updatedProjects = [newProject, ...projects];
    saveProjectsToStorage(updatedProjects);
    setCurrentProject(newProject);
    addToast(`Project "${name}" created successfully!`);
    return newProject;
  };

  // Delete an existing project
  const deleteProject = (id) => {
    const updatedProjects = projects.filter((p) => p.id !== id);
    saveProjectsToStorage(updatedProjects);
    if (currentProject && currentProject.id === id) {
      setCurrentProject(null);
    }
    addToast("Project deleted successfully.", "info");
  };

  // Open a saved project
  const openProject = (id) => {
    const project = projects.find((p) => p.id === id);
    if (project) {
      setCurrentProject(project);
      addToast(`Opened project: ${project.name}`, "info");
    } else {
      addToast("Project not found.", "error");
    }
  };

  // Save current project state
  const saveProject = (updatedProject) => {
    if (!updatedProject) return;
    const projectWithTime = {
      ...updatedProject,
      lastUpdated: Date.now(),
    };
    setCurrentProject(projectWithTime);

    const updatedProjects = projects.map((p) =>
      p.id === projectWithTime.id ? projectWithTime : p
    );
    saveProjectsToStorage(updatedProjects);
  };

  // Manually update Business Model Canvas cells
  const updateBusinessModelCanvas = (key, items) => {
    if (!currentProject) return;
    const updatedCanvas = {
      ...(currentProject.businessModel || {
        keyPartners: [],
        keyActivities: [],
        keyResources: [],
        valuePropositions: [],
        customerRelationships: [],
        customerSegments: [],
        channels: [],
        costStructure: [],
        revenueStreams: [],
      }),
      [key]: items,
    };

    const updatedProject = {
      ...currentProject,
      businessModel: updatedCanvas,
    };
    saveProject(updatedProject);
    addToast("Business Model Canvas updated.");
  };

  // Centralized AI execution manager (Step-by-step workflow)
  const generateStep = async (stepName, options = {}) => {
    if (isOffline) {
      const offlineMsg = "AI generation requires an internet connection, but your saved startup projects are still available.";
      addToast(offlineMsg, "error");
      setError(offlineMsg);
      return;
    }

    if (!currentProject) {
      const errorMsg = "Please open or create a project first.";
      addToast(errorMsg, "error");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      let result = null;

      switch (stepName) {
        case "idea":
          result = await geminiService.generateStartupIdea(options);
          const updatedWithIdea = {
            ...currentProject,
            name: result.startupName || currentProject.name,
            idea: result,
            // Reset subsequent sections since the core idea changed
            branding: null,
            marketResearch: null,
            businessModel: null,
            launchPlanner: null,
            presentation: null,
          };
          saveProject(updatedWithIdea);
          addToast("Startup idea successfully generated!");
          break;

        case "branding":
          if (!currentProject.idea) throw new Error("Please generate a Startup Idea first.");
          result = await geminiService.generateBranding(currentProject.idea);
          saveProject({ ...currentProject, branding: result });
          addToast("Branding assets generated!");
          break;

        case "marketResearch":
          if (!currentProject.idea) throw new Error("Please generate a Startup Idea first.");
          result = await geminiService.generateMarketResearch(currentProject.idea);
          saveProject({ ...currentProject, marketResearch: result });
          addToast("Market research analysis completed!");
          break;

        case "businessModel":
          if (!currentProject.idea) throw new Error("Please generate a Startup Idea first.");
          // Business model takes startup idea + market research info
          result = await geminiService.generateBusinessModel(
            currentProject.idea,
            currentProject.marketResearch
          );
          saveProject({ ...currentProject, businessModel: result });
          addToast("Business Model Canvas generated!");
          break;

        case "launchPlanner":
          if (!currentProject.idea) throw new Error("Please generate a Startup Idea first.");
          // Launch planner takes idea + market research + business model canvas info
          result = await geminiService.generateLaunchStrategy(
            currentProject.idea,
            currentProject.marketResearch,
            currentProject.businessModel
          );
          saveProject({ ...currentProject, launchPlanner: result });
          addToast("Launch planning strategy ready!");
          break;

        case "presentation":
          if (!currentProject.idea || !currentProject.branding || !currentProject.marketResearch || !currentProject.businessModel || !currentProject.launchPlanner) {
            throw new Error("Complete plan details (Branding, Market Research, Business Model, Launch Plan) are required to build a pitch deck.");
          }
          result = await geminiService.generatePresentation(currentProject);
          saveProject({ ...currentProject, presentation: result.slides });
          addToast("Investor presentation pitch deck generated!");
          break;

        default:
          throw new Error(`Unsupported AI operation: ${stepName}`);
      }

      setLoading(false);
      return result;
    } catch (e) {
      console.error(`Error generating ${stepName}:`, e);
      let friendlyError = e.message;
      if (friendlyError.includes("API key")) {
        friendlyError = "Invalid or missing Gemini API Key. Please verify your settings.";
      } else if (friendlyError.includes("API request")) {
        friendlyError = "Gemini API request failed. Please check your network connection.";
      }
      setError(friendlyError);
      addToast(friendlyError, "error");
      setLoading(false);
      throw e;
    }
  };

  return (
    <StartupContext.Provider
      value={{
        projects,
        currentProject,
        loading,
        error,
        isOffline,
        apiKeyConfigured,
        toasts,
        addToast,
        removeToast,
        createProject,
        deleteProject,
        openProject,
        saveProject,
        updateBusinessModelCanvas,
        generateStep,
        refreshApiKeyStatus,
      }}
    >
      {children}
    </StartupContext.Provider>
  );
};
