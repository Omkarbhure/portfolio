import type { CSSProperties } from "react";
import {
  siClaude,
  siCloudflare,
  siCss,
  siCursor,
  siDeepseek,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siHuggingface,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siNotebooklm,
  siNotion,
  siOllama,
  siPerplexity,
  siPostgresql,
  siPython,
  siReact,
  siReplit,
  siSpring,
  siTailwindcss,
  siTypescript,
  siVite,
  type SimpleIcon,
} from "simple-icons";

type TechStackItem = {
  name: string;
  icon?: SimpleIcon;
  image?: string;
};

type TechStackTileStyle = CSSProperties & {
  "--tech-brand-color": string;
};

type TechLogoGridProps = {
  rows: TechStackItem[][];
  ariaLabel: string;
  brandColors?: boolean;
};

const darkBrandColors = new Set(["000000", "0A0A0A", "181717"]);

const techStackRows: TechStackItem[][] = [
  [
    { name: "Python", icon: siPython },
    { name: "JavaScript", icon: siJavascript },
    { name: "TypeScript", icon: siTypescript },
    { name: "React", icon: siReact },
    { name: "Next.js", icon: siNextdotjs },
    { name: "Node.js", icon: siNodedotjs },
    { name: "Express", icon: siExpress },
    { name: "Java", image: "/images/java-original.svg" },
  ],
  [
    { name: "Spring", icon: siSpring },
    { name: "PostgreSQL", icon: siPostgresql },
    { name: "MongoDB", icon: siMongodb },
    { name: "Docker", image: "/images/docker-mark-ether.svg" },
    { name: "Git", icon: siGit },
    { name: "GitHub", icon: siGithub },
  ],
  [
    { name: "HTML5", icon: siHtml5 },
    { name: "CSS", icon: siCss },
    { name: "Vite", icon: siVite },
    { name: "Tailwind CSS", icon: siTailwindcss },
  ],
];

const aiToolRows: TechStackItem[][] = [
  [
    { name: "Replit", icon: siReplit },
    { name: "Ollama", icon: siOllama },
    { name: "Claude AI", icon: siClaude },
    { name: "OpenAI Codex", image: "/images/ai-tools/codex.svg" },
    { name: "Antigravity", image: "/images/ai-tools/antigravity.svg" },
    { name: "Cloudflare", icon: siCloudflare },
    { name: "Kiro", image: "/images/ai-tools/kiro-color.svg" },
  ],
  [
    { name: "Cursor", icon: siCursor },
    { name: "Hugging Face", icon: siHuggingface },
    { name: "Perplexity", icon: siPerplexity },
    { name: "DeepSeek", icon: siDeepseek },
    { name: "NotebookLM", icon: siNotebooklm },
    { name: "Figma", icon: siFigma },
  ],
  [
    { name: "Canva", image: "/images/ai-tools/canva-logo.svg" },
    { name: "Gemini", icon: siGooglegemini },
    { name: "Wispr Flow", image: "/images/ai-tools/wispr-flow.svg" },
    { name: "Muse", image: "/images/ai-tools/meta-muse.svg" },
    { name: "Bolt.new", image: "/images/ai-tools/bolt.svg" },
    { name: "Notion", icon: siNotion },
  ],
];

function TechLogoGrid({ rows, ariaLabel, brandColors = false }: TechLogoGridProps) {
  return (
    <div className={`tech-stack-grid${brandColors ? " tech-stack-grid--brand-colors" : ""}`}>
      {rows.map((row, rowIndex) => (
        <ul
          key={rowIndex}
          className="tech-stack-row"
          aria-label={`${ariaLabel}, row ${rowIndex + 1}`}
        >
          {row.map((technology) => {
            const brandHex = technology.icon?.hex.toUpperCase();
            const tileStyle: TechStackTileStyle = {
              "--tech-brand-color":
                brandHex && darkBrandColors.has(brandHex)
                  ? "hsl(var(--foreground))"
                  : brandHex
                    ? `#${brandHex}`
                    : "hsl(var(--primary))",
            };

            return (
              <li
                key={technology.name}
                className="tech-stack-tile"
                style={tileStyle}
                title={technology.name}
              >
                {technology.image ? (
                  <img
                    className="tech-stack-image"
                    src={technology.image}
                    alt=""
                    aria-hidden="true"
                    width={32}
                    height={32}
                    loading="eager"
                  />
                ) : technology.icon ? (
                  <svg
                    className="tech-stack-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d={technology.icon.path} />
                  </svg>
                ) : null}
                <span className="tech-stack-name">{technology.name}</span>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}

export function TechStackSection() {
  return (
    <>
      <section
        id="tech-stack"
        data-scroll-reveal
        className="bg-grid py-12 sm:py-16 lg:py-20"
        aria-labelledby="tech-stack-heading"
      >
        <div className="container px-4 sm:px-6">
          <header className="mx-auto mb-10 max-w-2xl text-center">
            <p className="font-mono text-xs text-primary">{"//"} Technologies I Use</p>
            <h2
              id="tech-stack-heading"
              className="mt-2 text-2xl font-bold text-foreground sm:text-3xl"
            >
              Tech Stack
            </h2>
          </header>
          <TechLogoGrid
            rows={techStackRows}
            ariaLabel="Technology logos"
            brandColors
          />
        </div>
      </section>

      <section
        id="ai-ml-tools"
        data-scroll-reveal
        className="bg-grid py-12 sm:py-16 lg:py-20"
        aria-labelledby="ai-ml-tools-heading"
      >
        <div className="container px-4 sm:px-6">
          <header className="mx-auto mb-10 max-w-2xl text-center">
            <p className="font-mono text-xs text-primary">{"//"} AI &amp; ML</p>
            <h2
              id="ai-ml-tools-heading"
              className="mt-2 text-2xl font-bold text-foreground sm:text-3xl"
            >
              AI &amp; ML Tools
            </h2>
          </header>
          <TechLogoGrid
            rows={aiToolRows}
            ariaLabel="AI, ML, and creative tools"
            brandColors
          />
        </div>
      </section>
    </>
  );
}
