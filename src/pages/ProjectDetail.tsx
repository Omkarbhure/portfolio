import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { TechTag } from "@/components/ui/TechTag";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/Seo";
import { cn } from "@/lib/utils";

type ArchitectureStep = {
  label: string;
  detail: string;
};

type ProjectCaseStudy = {
  name: string;
  description: string;
  fullDescription: string;
  stack: string[];
  impact: string;
  challenges: string[];
  features: string[];
  architecture: ArchitectureStep[];
  technicalDecisions: string[];
  nextSteps: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
};

const projectsData: Record<string, ProjectCaseStudy> = {
  "localpdf-privacy-first-offline-pdf-studio": {
    name: "LocalPDF — Privacy-First Offline PDF Studio",
    description: "A privacy-first PDF conversion studio for Web and Android that processes sensitive documents locally, with browser-based conversion and compression alongside a native Kotlin PDF pipeline and on-device OCR.",
    fullDescription: "LocalPDF is an end-to-end document conversion engine for Web and Android. Browser workflows and Android native processing keep sensitive document content on the user's device, with no server uploads or user accounts. The Android app removes network permissions at manifest merge time and uses scoped storage for exports.",
    stack: ["React 18", "TypeScript", "Vite 6", "Tailwind CSS", "PDF.js", "pdf-lib", "React Native 0.76", "Kotlin", "Zustand", "SQLite", "ML Kit OCR", "Swift / PDFKit"],
    impact: "100% client-side Web processing and airplane-mode execution · 0 Android network permissions · 0 Web npm audit vulnerabilities · 25 automated unit and SRS benchmark tests passing. Benchmarks: 20 images → PDF in 268 ms, 200-page merge in 560 ms, 300-page split in 402 ms.",
    challenges: [
      "Rendering, compressing, and splitting PDFs with 300+ pages on 3 GB RAM mobile devices without OutOfMemoryError or React Native bridge crashes",
      "Removing transitive INTERNET, ACCESS_WIFI_STATE, and background permissions injected by third-party native SDKs during Android manifest merging",
      "Supporting multi-page PDF-to-JPG export, DOCX/XLSX conversion, and live compression previews under a strict self-only Content Security Policy with no unsafe-inline styles",
      "Handling Android 10+ scoped storage safely across third-party Share Sheets and user-selected document saves without broad storage permissions",
    ],
    features: [
      "Offline Web conversion for PDF to DOCX, PDF to XLSX, per-page PDF to JPG in ZIP archives, PDF merging, and images to PDF, all in browser memory",
      "Size-wise PDF compression with -25%, -50%, and -75% presets, a custom 15%–85% target slider, and interactive Page-1 Before/After quality preview",
      "Seven Android tools: images to PDF, merge, split, compress, PDF to images, on-device ML Kit OCR to TXT or searchable PDF, and text to PDF",
      "Encrypted PDF viewer holding passwords only in volatile RAM, plus SQLite conversion history, Clear History, and a persistent Don't save history preference",
      "Hardened exports using FileProvider content:// URIs for ACTION_SEND and Storage Access Framework ACTION_CREATE_DOCUMENT, with filename sanitization",
    ],
    architecture: [
      { label: "Web & Mobile UI", detail: "React 18 · React Native 0.76 · TypeScript · Tailwind CSS · Zustand" },
      { label: "JS PDF & OCR Services", detail: "PDF.js · pdf-lib · ML Kit OCR · browser-memory conversion flows" },
      { label: "Local Data & Exports", detail: "SQLite history · app_preferences · scoped storage · FileProvider · SAF" },
      { label: "Native Engine & Security", detail: "Kotlin PdfRenderer + PdfCompressor · Swift PDFKit · zero-network Android manifest" },
    ],
    technicalDecisions: [
      "Render Web PDF pages sequentially into a single reused canvas clamped to 4,096 px / 4M pixels, then package JPG output with JSZip; enforce 200-page / 100 MB limits and a 90-second AbortController timeout.",
      "Render and compress Android PDFs one page at a time through Kotlin PdfRenderer and PdfDocument inside try/finally loops, recycling bitmaps promptly and supporting instant job cancellation; guard JS pdf-lib operations with upfront 50 MB–80 MB limits.",
      "Remove INTERNET, ACCESS_WIFI_STATE, and background permissions with Gradle tools:node=\"remove\" rules, verify the three-permission allowlist in CI, disable Android backup, and align strict CSP headers in vercel.json and public/_headers.",
      "Keep conversion history and the Don't save history opt-out flag in local SQLite; purge stale picked/ and jobs/ temporary folders at cold start and constrain FileProvider sharing to filesDir/outputs/.",
    ],
    nextSteps: [
      "Generate a production release keystore outside the repository, rebuild split APKs and AAB, and validate signatures with apksigner and aapt2.",
      "Run on-device Detox E2E suites, mitmproxy/tcpdump offline verification, and Android 8/10/14 SAF and FileProvider tests on physical hardware; compile the Swift PDFKit implementation on macOS/Xcode.",
      "Migrate remaining JS pdf-lib merge, split, and image-embedding flows to the proposed zero-Base64 native streaming pipeline and add local WebAssembly OCR for scanned PDFs on Web.",
    ],
    githubUrl: "https://github.com/Omkarbhure/offline-pdf",
    liveDemoUrl: "https://offline-pdf.cipherplanet1.workers.dev/",
  },
  "handwritten-character-symbol-recognition-ensemble-ml-workspace": {
    name: "Handwritten Character & Symbol Recognition — Ensemble ML Workspace",
    description: "A real-time interactive machine-learning application that recognizes 48 isolated handwritten classes, including digits, combined-case letters, and mathematical symbols.",
    fullDescription: "A real-time interactive machine-learning web application that recognizes 48 isolated handwritten classes—digits, combined-case letters, and mathematical symbols—through classical ensemble learning. It normalizes raw canvas drawings and uploads into a centered 28×28 feature space, guards against invalid or ambiguous inputs, and powers a Streamlit dashboard with live weight tuning, visual model inspection, and feedback-driven retraining.",
    stack: ["Python", "Scikit-learn", "Streamlit", "SciPy", "NumPy", "Pillow", "Pandas", "HTML5 Canvas", "pytest"],
    impact: "85.52% accuracy and 86.88% F1 across 48 classes (McNemar p = 0.0474 vs. best single model), 92% model compression (418.8 MB → 33.55 MB), sub-10 ms CPU inference, 88 automated pytest tests",
    challenges: [
      "Distinguishing visually similar twin characters (1 vs. I/l, P vs. 9, B vs. 8, D vs. 0, / vs. 1) without losing genuine model consensus",
      "Normalizing unconstrained browser canvas drawings with RGBA transparency, varying polarity, anti-aliasing haze, and off-center strokes into a uniform 28×28 distribution",
      "Filtering out non-character inputs—blank canvases, solid blocks, and multi-character strings—before they force false predictions from a closed-set classifier",
      "Eliminating Random Forest multi-thread contention and Streamlit module-reload overhead to keep single-sample CPU inference under 10 ms and within cloud memory limits",
      "Preventing feedback-driven model degradation when incorporating noisy user corrections back into the training pipeline",
    ],
    features: [
      "Weighted Soft Voting Ensemble (1:3:5) combining Logistic Regression, Random Forest (120 trees), and a 384×192 MLP across 33,600 balanced samples",
      "Interactive HTML5 PointerEvents canvas supporting mouse, touch, and stylus drawing, stroke-level Undo/Redo, Eraser, brush presets, and debounced auto-prediction",
      "Live 28×28 normalized tensor preview, individual estimator vote cards, top-3 confidence bars, and a real-time weight/voting-mode sandbox",
      "Multi-stage validation and disambiguation using Connected Component Analysis, OOD confidence gating (<16%), and topological homoglyph rules",
      "Benchmark analytics comparing per-model accuracy, weighted precision/F1, category scores (Symbols 94.64%, Digits 89.00%, Letters 79.97%), and top confused pairs",
      "Active-learning feedback loop logging user corrections for 4.0× sample-weighted retraining with validation-gated rollback protection",
    ],
    architecture: [
      { label: "Frontend & canvas", detail: "Streamlit · custom HTML5 PointerEvents canvas · CSS/HTML templates" },
      { label: "Preprocessing & guards", detail: "Pillow · SciPy connected-component analysis · centered 28×28 normalization" },
      { label: "Ensemble inference", detail: "Scikit-learn · LR + RF (120 trees) + MLP (384×192) · 1:3:5 voting" },
      { label: "Analytics & retraining", detail: "Joblib model · metric evaluation · feedback CSV · rollback gate" },
    ],
    technicalDecisions: [
      "Combine linear, tree-based, and neural estimators with default 1:3:5 soft voting to use their complementary decision boundaries.",
      "Set n_jobs=1 on loaded tree estimators and cache the model with Streamlit's cache_resource to avoid worker-process and memory overhead.",
      "Apply parameter-free structural validation first, and use homoglyph disambiguation only when consensus or a probability margin below 12% indicates ambiguity.",
      "Evaluate candidate retrained models against a held-out validation split before promotion so feedback cannot silently degrade the deployed model.",
    ],
    nextSteps: [
      "Integrate the 324-dimensional HOG features from the offline benchmark into the production ensemble pipeline.",
      "Add character-level deduplication and writer-independent cross-validation splits to address dataset overlap and test affine-perturbation robustness.",
      "Extend single-character connected-component rejection toward multi-character segmentation for handwritten mathematical expressions.",
    ],
    githubUrl: "https://github.com/Omkarbhure/ensemble-learning",
    liveDemoUrl: "https://ensemble-learning-omkarbhure.streamlit.app/",
  },
  "repopilot-github-coderag-developer-intelligence-platform": {
    name: "RepoPilot — GitHub CodeRAG: Developer Intelligence Platform",
    description: "A full-stack Retrieval-Augmented Generation platform that ingests public GitHub repositories and turns them into a searchable, conversational code workspace. It performs AST-aware chunking and hybrid vector/keyword indexing, then powers a split-view Monaco editor where every answer is grounded in the repo and backed by line-level citations.",
    fullDescription: "A full-stack Retrieval-Augmented Generation platform that ingests public GitHub repositories and turns them into a searchable, conversational code workspace. It performs AST-aware chunking and hybrid vector/keyword indexing, then powers a split-view Monaco editor where every answer is grounded in the repo and backed by line-level citations.",
    stack: ["Next.js 14", "React 18", "TypeScript", "Java 17", "Spring Boot 3.3", "PostgreSQL 16", "Qdrant", "Google Gemini", "Docker"],
    impact: "Hybrid dense + sparse retrieval with weighted score fusion (0.7 vector / 0.3 keyword), 77 automated backend tests, CI/CD via GitHub Actions",
    challenges: [
      "Combining Qdrant vector similarity and PostgreSQL full-text scores into a single ranking through normalized, weighted fusion",
      "Keeping LLM answers grounded by forcing responses to cite retrieved chunks as [filePath:startLine-endLine]",
      "Ingesting large repositories safely with 100MB/10MB size caps, Zip Slip protection, and filtering of binaries, minified code, and generated files",
      "Running long indexing jobs asynchronously with live status tracking (Downloading → Scanning → Chunking → Embedding → Completed)",
      "Securing dual authentication (email/password + GitHub OAuth2) with stateless HttpOnly JWT cookies, CSRF protection, rate limiting, and daily API quotas"
    ],
    features: [
      "Hybrid search across 768-dimensional Gemini embeddings and PostgreSQL tsvector/GIN full-text indexes",
      "Grounded RAG chat with clickable citation chips that jump to and highlight exact lines in the editor",
      "Split-view workspace with a read-only Monaco editor, 20+ language detection, and a related-files drawer",
      "Automated architecture overview generation, cached per commit SHA",
      "Stack trace and bug investigation for Java, Python, JS/TS, and Go, with root-cause analysis and suggested fixes",
      "Smart ingestion pipeline with thread-pooled background workers and low-value code detection to save embedding budget"
    ],
    architecture: [
      { label: "Workspace", detail: "Next.js 14 · React 18 · Monaco editor" },
      { label: "API & ingestion", detail: "Spring Boot 3.3 · Java 17 · asynchronous indexing" },
      { label: "Hybrid search", detail: "PostgreSQL 16 full-text · Qdrant vectors" },
      { label: "RAG responses", detail: "Gemini embeddings · cited repository answers" },
    ],
    technicalDecisions: [
      "Fuse normalized vector and keyword scores at 0.7 / 0.3 to combine semantic and exact-term retrieval.",
      "Use AST-aware chunks and line ranges so retrieved context maps back to source locations.",
      "Run indexing asynchronously and report stages so repository processing does not block the workspace.",
      "Cap and filter repository inputs before indexing, and protect authenticated endpoints with CSRF checks and quotas.",
    ],
    nextSteps: [
      "Evaluate retrieval quality against a labeled set of repository questions before tuning fusion weights.",
      "Track indexing duration, failure rates, and embedding usage across repository sizes.",
      "Add end-to-end tests for citations from retrieval through the editor's highlighted source lines.",
    ],
    githubUrl: "https://github.com/Omkarbhure/Github-CodeRag",
    liveDemoUrl: "https://github-code-rag.vercel.app/"
  },
  "cinebook-online-movie-ticket-booking-platform": {
    name: "CineBook — Online Movie Ticket Booking Platform",
    description: "A full-stack movie ticket booking engine built end-to-end, covering everything from location-aware showtime discovery to atomic seat locking, digital wallet payments, and an administrative control center.",
    fullDescription: "A full-stack movie ticket booking engine built end-to-end, covering everything from location-aware showtime discovery to atomic seat locking, digital wallet payments, and an administrative control center. The platform automates showtime generation across 117 theaters in 39 cities and issues verifiable, QR-coded PDF tickets for every booking.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Node.js", "Express", "MongoDB", "JWT", "Cloudinary", "Twilio"],
    impact: "Automated scheduling across 117 theaters in 39 cities, 120 automated test cases",
    challenges: [
      "Preventing seat double-booking under concurrent access with atomic, temporary 10-minute seat locks",
      "Coordinating multi-channel OTP verification (email + SMS) with reliable fallback when SMS providers are unavailable",
      "Automating showtime generation on a recurring schedule without manual intervention or drift",
      "Managing wallet balance integrity across top-ups, bookings, and automatic refunds on cancellation"
    ],
    features: [
      "Real-time atomic seat map with tiered pricing (Silver, Gold, Platinum)",
      "Digital wallet with UPI/card mock payments and automatic refund processing",
      "Location-aware showtime discovery via geolocation or manual city selection",
      "Dynamic PDF ticket generation with scannable QR verification codes",
      "Background cron scheduler for automated 7-day showtime generation",
      "Administrative dashboard for movies, revenue tracking, bookings, and ticket verification"
    ],
    architecture: [
      { label: "Booking UI", detail: "Next.js 16 · React 19 · TypeScript" },
      { label: "Application API", detail: "Node.js · Express · JWT sessions" },
      { label: "Booking data", detail: "MongoDB · atomic seat locks · wallet operations" },
      { label: "Jobs & services", detail: "Node-Cron · OTP channels · Cloudinary" },
    ],
    technicalDecisions: [
      "Reserve seats with atomic, temporary 10-minute locks to prevent concurrent bookings for the same seat.",
      "Use MongoDB atomic updates and compare-and-swap checks to keep wallet debits and cancellation refunds idempotent.",
      "Generate a rolling seven-day showtime window with a scheduled job instead of requiring manual show setup.",
      "Support email and SMS OTP verification, with fallback handling when an SMS provider is unavailable.",
    ],
    nextSteps: [
      "Replace mock wallet payments with a payment-provider integration and verified webhook handling.",
      "Add concurrent booking tests that measure the behavior of competing seat-lock requests.",
      "Add monitoring and alerting for scheduled showtime generation and OTP delivery failures.",
    ],
    githubUrl: "https://github.com/Omkarbhure/Cinebook",
    liveDemoUrl: "https://cinebook-client.cipherplanet1.workers.dev/"
  },
  "sigmagpt-multimodal-ai-chatbot-productivity-assistant": {
    name: "SigmaGPT — Multimodal AI Chatbot & Productivity Assistant",
    description: "A modern, full-stack AI chatbot inspired by ChatGPT, Claude, and DeepSeek, powered by the Google Gemini API. Provides real-time streaming conversations with multimodal support for text, images, PDFs, and voice input, combined with secure user authentication and persistent prompt history.",
    fullDescription: "A modern, full-stack AI chatbot inspired by ChatGPT, Claude, and DeepSeek, powered by the Google Gemini API. SigmaGPT provides real-time streaming conversations with multimodal support for text, images, PDFs, and voice input, combined with secure JWT-based user authentication and persistent prompt history — delivering a complete, production-grade AI assistant experience.",
    stack: ["Node.js", "Express", "Google Gemini API", "Vanilla JavaScript", "Web Speech API", "PDF-Parse", "Multer", "JWT", "bcrypt"],
    impact: "Delivered a multimodal AI experience supporting real-time streaming conversations, image understanding, PDF analysis, voice-to-text input, and authenticated user sessions",
    challenges: [
      "Building low-latency streaming AI responses with a typing-effect experience while allowing users to stop and regenerate generations",
      "Coordinating multimodal input across text, images, PDFs, and voice while converting each input into Gemini-compatible requests",
      "Processing uploaded PDFs through server-side text extraction and passing relevant document content to the AI for contextual analysis",
      "Implementing secure authentication with JWT-based sessions and bcrypt password hashing while protecting authenticated API endpoints",
    ],
    features: [
      "Real-time Gemini-powered AI chat with streaming responses, stop generation, regeneration, and Markdown rendering",
      "Multimodal AI interaction with image upload, preview, and AI-powered image analysis",
      "PDF upload with automatic text extraction and document-based question answering",
      "Real-time voice-to-text input using the browser Web Speech API",
      "JWT-based authentication with registration, login, protected user sessions, and bcrypt password hashing",
      "ChatGPT-style responsive interface with dark theme, animated gradients, welcome screen, quick suggestions, and recent prompt history",
      "File upload handling with Multer, validation, and configurable 50MB file-size limits",
      "REST API architecture for streaming chat, PDF extraction, authentication, and authenticated user information",
    ],
    architecture: [
      { label: "Chat interface", detail: "Vanilla JavaScript · Web Speech API" },
      { label: "Application API", detail: "Node.js · Express · JWT authentication" },
      { label: "Input processing", detail: "Multer uploads · PDF-Parse extraction" },
      { label: "Model responses", detail: "Gemini API · streamed multimodal chat" },
    ],
    technicalDecisions: [
      "Stream model output to the interface so users can read responses as they are generated.",
      "Extract PDF text on the server and combine it with user prompts for document-based questions.",
      "Use the browser Web Speech API for voice-to-text without adding a separate speech service.",
      "Hash passwords with bcrypt and protect authenticated endpoints with JWT sessions.",
    ],
    nextSteps: [
      "Add integration tests for model-provider errors, interrupted streams, and invalid uploads.",
      "Apply and monitor per-user rate limits and model usage quotas.",
      "Define and test a clear retention policy for uploaded files and extracted document text.",
    ],
    githubUrl: "https://github.com/Omkarbhure/SigmaGPT",
    liveDemoUrl: "https://sigmagpt.antideploy.com/",
  },
  "tripnest-travel-planning-and-trip-management-platform": {
    name: "TripNest — Travel Planning & Trip Management Platform",
    description: "An interactive, full-stack travel platform built for individual travelers and collaborative group trips, combining live weather data, group budgeting, and real-time collaboration into a single luxury-travel-portal experience.",
    fullDescription: "An interactive, full-stack travel platform built for individual travelers and collaborative group trips, combining live weather data, group budgeting, and real-time collaboration into a single luxury-travel-portal experience. The system aggregates dashboards for both travelers and administrators, automates trip and activity reminders, and tracks shared budgets with threshold-based alerting.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Spring Boot 4", "Java 17", "PostgreSQL", "Spring Security / JWT"],
    impact: "Aggregated dashboards across 25+ destinations, automated daily reminder scheduling, real-time budget-threshold alerting",
    challenges: [
      "Aggregating cross-trip analytics (budgets, expenses, destinations, stats) into a single performant dashboard query",
      "Coordinating role-based access (Owner, Group Admin, Member) across trips, itineraries, activities, and budgets via a reusable access-check layer",
      "Running duplicate-safe scheduled notifications (trip/activity reminders) without re-alerting users on every scheduler pass",
      "Detecting budget threshold crossings (80%/100%) in real time during expense writes without firing duplicate alerts"
    ],
    features: [
      "Dual-persona dashboards — traveler stats/budget overview and admin platform-wide analytics",
      "Group trip collaboration with role management, join requests, and approval flow",
      "Category-based budget & expense tracking with visual burn-rate and over-budget alerts",
      "Real-time notification system (trip reminders, activity reminders, budget alerts, role/travel updates) with live-polling bell UI",
      "Live weather integration (temperature, humidity, wind, forecast) via OpenWeather on destination pages",
      "Day-by-day itinerary timeline with type-specific activity categorization"
    ],
    architecture: [
      { label: "Traveler UI", detail: "Next.js 16 · React 19 · TypeScript" },
      { label: "Application API", detail: "Spring Boot 4 · Java 17 · Spring Security" },
      { label: "Trip data", detail: "PostgreSQL · trips · itineraries · expenses" },
      { label: "Scheduled & live data", detail: "OpenWeather · reminders · budget alerts" },
    ],
    technicalDecisions: [
      "Centralize Owner, Group Admin, and Member authorization checks across trips and related resources.",
      "Trigger budget alerts at 80% and 100% thresholds during expense updates, while avoiding duplicate alerts.",
      "Make scheduled reminders duplicate-safe so repeated scheduler runs do not re-notify users.",
      "Aggregate cross-trip dashboard metrics in a focused query rather than assembling each statistic in the client.",
    ],
    nextSteps: [
      "Evaluate server-push notifications to reduce reliance on polling as concurrent usage grows.",
      "Add load tests for dashboard aggregation across larger trip and expense datasets.",
      "Add observability for reminder scheduling and budget-alert delivery.",
    ],
    githubUrl: "https://github.com/Omkarbhure/tripnest",
    liveDemoUrl: "https://tripnest-frontend-three.vercel.app"
  }
};

function ArchitectureDiagram({ steps }: { steps: ArchitectureStep[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (steps.length === 0) {
    return (
      <p className="mb-8 text-sm text-muted-foreground">
        Architecture details are not available for this project yet.
      </p>
    );
  }

  const selectedStep = steps[selectedIndex];

  return (
    <div className="mb-8">
      <p className="mb-3 text-sm text-muted-foreground">
        Select a layer to explore its role and technologies.
      </p>
      <ol aria-label="Architecture layers" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {steps.map((step, index) => {
          const isSelected = selectedIndex === index;

          return (
            <li key={step.label} className="relative">
              <button
                type="button"
                aria-pressed={isSelected}
                aria-controls="architecture-details"
                onClick={() => setSelectedIndex(index)}
                className={cn(
                  "w-full rounded-lg border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected
                    ? "border-primary/60 bg-primary/10"
                    : "border-border bg-card hover:border-primary/40"
                )}
              >
                <span className="mb-3 block font-mono text-xs text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="block text-sm font-semibold text-foreground">
                  {step.label}
                </span>
              </button>
              {index < steps.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="absolute -right-6 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-primary/60 lg:block"
                />
              )}
            </li>
          );
        })}
      </ol>
      <div
        id="architecture-details"
        role="status"
        aria-live="polite"
        className="mt-4 rounded-lg border border-primary/20 bg-primary/5 p-4"
      >
        <p className="font-mono text-xs text-primary">
          {String(selectedIndex + 1).padStart(2, "0")} / {selectedStep.label}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {selectedStep.detail}
        </p>
      </div>
    </div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? projectsData[slug] : null;

  if (!project) {
    return (
      <Layout>
        <Seo
          title="Project Not Found"
          description="The requested portfolio project could not be found."
          path={`/work/${slug}`}
        />
        <section className="py-20">
          <div className="container">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-foreground mb-4">Project Not Found</h1>
              <p className="text-muted-foreground mb-8">The project you're looking for doesn't exist.</p>
              <Button asChild>
                <Link to="/work">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Work
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <Seo
        title={project.name}
        description={project.description}
        path={`/work/${slug}`}
      />
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container max-w-4xl px-4 sm:px-6">
          {/* Back Link */}
          <Link 
            to="/work" 
            className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors mb-8 opacity-0 animate-fade-in-up"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Work
          </Link>

          {/* Project Header */}
          <div className="mb-8 sm:mb-12 opacity-0 animate-fade-in-up stagger-1">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 break-words leading-tight">
              {project.name}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed mb-6 break-words">
              {project.fullDescription}
            </p>
            
            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-6">
              {project.stack.map((tech) => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </div>

            {/* Impact */}
            <div className="p-3.5 sm:p-4 bg-primary/5 border border-primary/20 rounded-lg break-words">
              <span className="font-mono text-xs sm:text-sm text-primary break-words leading-normal">
                <span className="text-muted-foreground">{"//"}</span> Impact: {project.impact}
              </span>
            </div>
          </div>

          <div className="opacity-0 animate-fade-in-up stagger-2">
            <CodeDivider label="Challenges" />
          </div>

          {/* Challenges */}
          <div className="mb-8 sm:mb-12 opacity-0 animate-fade-in-up stagger-3">
            <ul className="space-y-3">
              {project.challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-2.5 sm:gap-3">
                  <span className="font-mono text-primary mt-1 shrink-0">→</span>
                  <span className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed break-words">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="opacity-0 animate-fade-in-up stagger-3">
            <CodeDivider label="Features" />
          </div>

          {/* Features */}
          <div className="mb-8 sm:mb-12 opacity-0 animate-fade-in-up stagger-4">
            <ul className="space-y-3">
              {project.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2.5 sm:gap-3">
                  <span className="font-mono text-primary mt-1 shrink-0">✓</span>
                  <span className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed break-words">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="opacity-0 animate-fade-in-up stagger-3">
            <CodeDivider label="Architecture" />
          </div>

          <div className="opacity-0 animate-fade-in-up stagger-4">
            <ArchitectureDiagram key={slug} steps={project.architecture} />
          </div>

          <div className="mb-8 grid gap-6 lg:grid-cols-2">
            <div>
              <h2 className="mb-3 font-mono text-sm text-primary">Technical Decisions</h2>
              <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {project.technicalDecisions.map((decision) => (
                  <li key={decision} className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-3 font-mono text-sm text-primary">Potential Next Steps</h2>
              <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {project.nextSteps.map((step) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="text-primary">→</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4 pt-8 border-t border-border opacity-0 animate-fade-in-up stagger-4">
            {project.githubUrl && (
              <Button
                variant="outline"
                className="w-full xs:w-auto font-mono min-h-[44px]"
                asChild
              >
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github className="mr-2 h-4 w-4" />
                  View Code
                </a>
              </Button>
            )}
            {project.liveDemoUrl && (
              <Button
                variant="outline"
                className="w-full xs:w-auto font-mono min-h-[44px]"
                asChild
              >
                <a href={project.liveDemoUrl} target="_blank" rel="noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Demo
                </a>
              </Button>
            )}
            {!project.githubUrl && !project.liveDemoUrl && (
              <p className="text-sm text-muted-foreground">
                Source code and live demo links have not been added yet.
              </p>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
