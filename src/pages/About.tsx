import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { TechTag } from "@/components/ui/TechTag";
import { Seo } from "@/components/Seo";

const stack = [
  "React", "Next.js", "TypeScript", "Node.js", "Express",
  "Java", "Spring Boot", "Python", "PostgreSQL", "MongoDB",
  "Docker", "Git", "GitHub", "RAG / LLM",
];

export function AboutSection() {
  return (
      <section id="about" className="py-12 sm:py-16 lg:py-20">
        <div className="container px-4 sm:px-6">
          {/* Page Header */}
          <div className="max-w-3xl mb-12 opacity-0 animate-fade-in-up">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              About
            </h1>
          </div>

          <div className="grid gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
            {/* Main Content */}
            <div className="space-y-6">
              <div className="mb-8 grid grid-cols-[112px_minmax(0,1fr)] items-center gap-5 opacity-0 animate-fade-in-up stagger-1 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-8">
                <div className="group aspect-square overflow-hidden rounded-full bg-black transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_0_28px_hsl(130_100%_50%/0.24)]">
                  <img
                    src="/images/omkar-bhure-portrait.jpeg"
                    alt="Portrait of Omkar Bhure"
                    className="h-full w-full scale-[1.35] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.45]"
                  />
                </div>
                <div className="font-mono text-xs leading-7 text-muted-foreground">
                  <p><span className="text-primary">ROLE</span> / Full-Stack Developer</p>
                  <p><span className="text-primary">FOCUS</span> / AI Systems</p>
                  <p><span className="text-primary">STATUS</span> / Open to work</p>
                </div>
              </div>

              <div className="opacity-0 animate-fade-in-up stagger-1">
                <p className="text-sm sm:text-base md:text-lg text-foreground leading-relaxed break-words">
                  I'm <span className="text-primary font-medium">Omkar</span>, a developer focused on building software that scales, performs, and lasts. I enjoy designing and developing reliable digital products that solve complex real-world problems and deliver meaningful impact.
                </p>
              </div>

              <div className="opacity-0 animate-fade-in-up stagger-2">
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed break-words">
                  I focus on creating systems that are practical, resilient, and built to grow with real user needs over time.
                </p>
              </div>

              <div className="opacity-0 animate-fade-in-up stagger-3">
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed break-words">
                  My approach blends engineering discipline with product thinking so every solution is both technically strong and genuinely valuable.
                </p>
              </div>

              <div className="opacity-0 animate-fade-in-up stagger-4">
                <CodeDivider label="Philosophy" />
              </div>

              <div className="space-y-4 font-mono text-xs sm:text-sm opacity-0 animate-fade-in-up stagger-4 break-words">
                <p className="text-muted-foreground transition-colors hover:text-foreground">
                  <span className="text-primary">{"//"}</span> Build for reliability, not just speed
                </p>
                <p className="text-muted-foreground transition-colors hover:text-foreground">
                  <span className="text-primary">{"//"}</span> Measure impact, not just output
                </p>
                <p className="text-muted-foreground transition-colors hover:text-foreground">
                  <span className="text-primary">{"//"}</span> Simplify complexity, don't hide it
                </p>
                <p className="text-muted-foreground transition-colors hover:text-foreground">
                  <span className="text-primary">{"//"}</span> Document decisions, not just code
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Tech Stack */}
              <div className="opacity-0 animate-fade-in-up stagger-3">
                <h2 className="font-mono text-sm text-primary mb-4">
                  <span className="text-muted-foreground">/*</span> Stack <span className="text-muted-foreground">*/</span>
                </h2>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {stack.map((tech) => (
                    <TechTag key={tech}>{tech}</TechTag>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="opacity-0 animate-fade-in-up stagger-4">
                <h2 className="font-mono text-sm text-primary mb-4">
                  <span className="text-muted-foreground">/*</span> Experience <span className="text-muted-foreground">*/</span>
                </h2>
                <div className="space-y-4 border-l border-primary/30 pl-4 text-xs sm:text-sm text-muted-foreground break-words">
                  <div>
                    <p className="font-mono text-primary">Infosys Springboard</p>
                    <p>Virtual Internship 7.0</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}

export default function About() {
  return (
    <Layout>
      <Seo
        title="About"
        description="About Omkar Bhure, a full-stack developer focused on scalable systems and AI engineering."
        path="/about"
      />
      <AboutSection />
    </Layout>
  );
}
