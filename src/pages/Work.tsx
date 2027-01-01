import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Seo } from "@/components/Seo";

const projects = [
  {
    name: "LocalPDF — Privacy-First Offline PDF Studio",
    slug: "localpdf-privacy-first-offline-pdf-studio",
    description: "A privacy-first PDF conversion studio for Web and Android. It processes sensitive documents locally, with browser-based conversion and compression alongside a native Kotlin PDF pipeline and on-device OCR.",
    stack: ["React 18", "TypeScript", "Vite 6", "Tailwind CSS", "PDF.js", "pdf-lib", "React Native 0.76", "Kotlin", "Zustand", "SQLite", "ML Kit OCR", "Swift / PDFKit"],
    impact: "100% client-side Web processing · 0 Android network permissions · 0 npm audit vulnerabilities · 25 automated tests",
    category: "Privacy-First PDF",
    metric: "Offline · 0 network permissions",
    previewImage: "/images/localpdf-interface.png",
  },
  {
    name: "Handwritten Character & Symbol Recognition — Ensemble ML Workspace",
    slug: "handwritten-character-symbol-recognition-ensemble-ml-workspace",
    description: "A real-time Streamlit machine-learning workspace recognizing 48 handwritten classes with a weighted classical ensemble, 28×28 input normalization, validation guards, model inspection, and feedback-driven retraining.",
    stack: ["Python", "Scikit-learn", "Streamlit", "SciPy", "NumPy", "Pillow", "Pandas", "HTML5 Canvas", "pytest"],
    impact: "85.52% accuracy · 86.88% F1 · 92% model-size reduction · sub-10 ms CPU inference · 88 pytest tests",
    category: "Machine Learning",
    metric: "48 classes",
    previewImage: "/images/handwritten-recognition-interface.png",
  },
  {
    name: "RepoPilot — GitHub CodeRAG: Developer Intelligence Platform",
    slug: "repopilot-github-coderag-developer-intelligence-platform",
    description: "A full-stack Retrieval-Augmented Generation platform that ingests public GitHub repositories and turns them into a searchable, conversational code workspace with AST-aware chunking, hybrid vector/keyword indexing, and a split-view Monaco editor with line-level citations.",
    stack: ["Next.js 14", "React 18", "TypeScript", "Java 17", "Spring Boot 3.3", "PostgreSQL 16", "Qdrant", "Google Gemini", "Docker"],
    impact: "Hybrid dense + sparse retrieval with weighted score fusion (0.7 vector / 0.3 keyword), 77 automated backend tests, CI/CD via GitHub Actions",
    category: "AI / Developer Tools",
    metric: "77 tests",
    previewImage: "/images/repopilot-interface.png",
  },
  {
    name: "CineBook — Online Movie Ticket Booking Platform",
    slug: "cinebook-online-movie-ticket-booking-platform",
    description: "A full-stack movie ticket booking engine built end-to-end, covering everything from location-aware showtime discovery to atomic seat locking, digital wallet payments, and an administrative control center.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Node.js", "Express", "MongoDB"],
    impact: "Automated scheduling across 117 theaters in 39 cities, 120 automated test cases",
    category: "Full-Stack Platform",
    metric: "117 theaters",
    previewImage: "/images/cinebook-interface.png",
  },
  {
    name: "TripNest — Travel Planning & Trip Management Platform",
    slug: "tripnest-travel-planning-and-trip-management-platform",
    description: "An interactive, full-stack travel platform built for individual travelers and collaborative group trips, combining live weather data, group budgeting, and real-time collaboration into a single luxury-travel-portal experience.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "Spring Boot 4", "Java 17", "PostgreSQL", "Spring Security / JWT"],
    impact: "Aggregated dashboards across 25+ destinations, automated daily reminder scheduling, real-time budget-threshold alerting",
    category: "Travel / SaaS",
    metric: "25+ destinations",
    previewImage: "/images/tripnest-interface.png",
  },
  {
    name: "SigmaGPT — Multimodal AI Chatbot & Productivity Assistant",
    slug: "sigmagpt-multimodal-ai-chatbot-productivity-assistant",
    description: "A modern, full-stack AI chatbot inspired by ChatGPT, Claude, and DeepSeek, powered by the Google Gemini API. Provides real-time streaming conversations with multimodal support for text, images, PDFs, and voice input, combined with secure user authentication and persistent prompt history.",
    stack: ["Node.js", "Express", "Google Gemini API", "Vanilla JavaScript", "Web Speech API", "PDF-Parse", "Multer", "JWT", "bcrypt"],
    impact: "Delivered a multimodal AI experience supporting real-time streaming conversations, image understanding, PDF analysis, voice-to-text input, and authenticated user sessions",
    category: "Generative AI",
    metric: "Text · Image · PDF",
  },
];

export function WorkSection() {
  return (
      <section id="work" aria-labelledby="work-heading" className="py-12 sm:py-16 lg:py-20">
        <div className="container px-4 sm:px-6">
          {/* Page Header */}
          <div data-scroll-reveal className="max-w-2xl mb-12 opacity-0 animate-fade-in-up">
            <h1 id="work-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Work
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              A selection of projects showcasing systems engineering, product development, 
              and technical problem-solving. Each project represents real challenges solved 
              with measurable impact.
            </p>
          </div>

          <div data-scroll-reveal className="opacity-0 animate-fade-in-up stagger-1">
            <CodeDivider label="Projects" />
          </div>

          {/* Project Showcase */}
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <li key={project.name} data-scroll-reveal className="min-w-0">
                <ProjectCard {...project} className="hover-lift" />
              </li>
            ))}
          </ul>
        </div>
      </section>
  );
}

export default function Work() {
  return (
    <Layout>
      <Seo
        title="Selected Work"
        description="Full-stack, AI, travel, and movie ticket booking projects built by Omkar Bhure."
        path="/work"
      />
      <WorkSection />
    </Layout>
  );
}
