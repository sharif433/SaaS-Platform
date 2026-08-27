# AI Startup Studio

AI Startup Studio is an AI-powered SaaS platform designed to help entrepreneurs, founders, and innovators transform a startup idea into a comprehensive, structured business proposal in minutes. 

Instead of jumping between separate tools for ideation, market research, branding, canvas modeling, and pitch deck creation, AI Startup Studio consolidates the entire startup lifecycle into one beautiful, fluid workspace powered by the **Google Gemini API**.

---

## 🌟 Core Features

1. **Dashboard**: Access recent saved projects, monitor workflow completeness checklists (6 operational steps), clear local databases, and quickly kick off ideas with simple prompt inputs.
2. **AI Startup Idea Generator**: Feed parameters (industry, problem statement, audience, location, budget, and technologies) to generate refined startup names, taglines, core features, and monetizations.
3. **Branding Generator**: Generate origins brand stories, vision, mission, typography guidelines, detailed logo descriptions, and an interactive, copyable HEX color palette.
4. **Market Research Engine**: Produce SWOT analysis grids, competitor matrices (strengths/weaknesses), customer segment tables, pain points, and go-to-market strategies.
5. **Business Model Canvas**: Renders the 9-block Business Model Canvas. Each segment supports double-click or edit-click textareas to manually add, delete, or refine items.
6. **Launch Planner**: Timeline checklists covering pre-launch, launch week, first 30 days, pricing models, key milestones, and launch risks.
7. **Presentation Mode**: Compiles slides for a 10-slide VC investor pitch deck, complete with keyboard arrow navigators and fullscreen controls.
8. **PDF Export**: Generates and formats a professional A4 multipage report containing cover pages and summaries of all business metrics.
9. **Prompt Library**: A reference guide of pre-engineered prompts with copy-to-clipboard, custom template editing, and custom prompt saving.
10. **Offline Support**: Automatically tracks network connection. All saved projects and custom configurations are fully accessible and editable offline using local storage.

---

## 🛠️ Technology Stack

* **Core**: React 19, JavaScript (ES6+), HTML5
* **Styling**: Tailwind CSS v4, Lucide Icons, Google Fonts (Outfit, Inter)
* **Build System**: Vite 8, NPM
* **AI Provider**: Google Gemini API (`gemini-3.5-flash` model, using JSON mode)
* **PDF Engine**: jsPDF (programmatic vector rendering)
* **Storage**: Browser LocalStorage for offline compatibility

---

## 🚀 Installation & Running Locally

### Prerequisites
Make sure you have Node.js (version 20+ recommended) and npm installed.

### Setup Steps
1. Clone or extract the project files into your directory.
2. Install the node dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root folder of the project.
4. Add your Google Gemini API Key to the `.env` file (see section below).
5. Run the local development server:
   ```bash
   npm run dev
   ```
6. Open your browser to `http://localhost:5173` (or the port specified by Vite).

---

## 🔑 Google Gemini API Setup & Security

The application communicates directly and securely client-side with the Gemini endpoint.

### 1. Environment Variable Configuration
To load your API key automatically at startup, configure it in your `.env` file in the root directory:

```env
# Required for development/local environment loading
VITE_GEMINI_API_KEY=your_google_gemini_api_key_here

# Fallback environment variable
GEMINI_API_KEY=your_google_gemini_api_key_here
```

> [!WARNING]
> Never commit your `.env` files to git repositories. The project comes pre-configured with a `.gitignore` ruleset that ignores `.env` and `.env.local` files automatically.

### 2. Client-Side Browser Storage (Alternative Setup)
If you build the project for production or do not wish to use environment variables, you can input your key directly inside the **Settings page** in the application UI.
* Keys entered in the UI are saved securely in your browser's local cache (`localStorage`) and are never sent to any server other than directly to Google's `@google/generative-ai` endpoint.

---

## ⚡ How the Gemini Integration Works

All AI features route through a centralized service at `src/services/geminiService.js` using the official `@google/generative-ai` SDK.

* **Prompt Chaining / Context Flow**:
  The system feeds results from previous steps into the next generator to ensure complete consistency:
  ```
  Startup Idea (Industry/Problem)
        ↓
  Branding Guidelines (Uses Startup Name & Value Prop)
        ↓
  Market Research (Uses Idea + Classified Vertical)
        ↓
  Business Model Canvas (Uses Idea + SWOT/Market Trends)
        ↓
  Launch Planner Timeline (Uses Idea + Canvas Channels & Target Segment)
        ↓
  Pitch Deck Presentation (Compiles all components into a 10-slide deck)
  ```
* **Structured Response Mode**: 
  We set `responseMimeType: "application/json"` in the Gemini generation config. If the response contains markdown wrappers, a parser extracts and validates the JSON payload.

---

## 📦 Build & Deployment

### Production Build
To compile the application into static HTML, CSS, and JS bundles inside the `dist/` directory, run:
```bash
npm run build
```

### Production Preview
To preview your production build locally:
```bash
npm run preview
```

The resulting assets in `dist/` are static and can be deployed directly to Netlify, Vercel, GitHub Pages, or any static hosting provider.

---

## ⚠️ Known Limitations

1. **API Rate Limits**: Depending on your Google Gemini API tier, you may face rate limit blocks if you trigger multiple generation steps in rapid succession.
2. **Offline Mode**: Generating new content requires an active internet connection to call the Gemini API. If offline, the generation triggers will disable, but you can still view, delete, and manually edit the Business Model Canvas cards.
3. **Data Loss Warning**: Since data is cached purely in your browser's local cache, clearing your browser history or site data will delete your saved projects. Ensure you export your completed proposals as PDFs.
