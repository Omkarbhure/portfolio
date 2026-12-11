import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CodeLabel } from "@/components/ui/CodeLabel";
import { TypingCursor } from "@/components/ui/TypingCursor";
import { ArrowDown, Linkedin } from "lucide-react";
import { Seo } from "@/components/Seo";
import type { MouseEvent as ReactMouseEvent } from "react";
import { AboutSection } from "./About";
import { WorkSection } from "./Work";
import { ResumeSection } from "./Resume";
import { ContactSection } from "./Contact";

export default function Home() {
  const handleHeroMouseMove = (event: ReactMouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--hero-pointer-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--hero-pointer-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <Layout>
      <Seo
        title="Full-Stack Developer"
        description="Omkar Bhure builds scalable full-stack products and production-grade AI systems."
      />
      {/* Hero Section */}
      <section
        id="home"
        className="hero-section relative flex min-h-[75vh] items-center overflow-hidden bg-grid px-4 py-12 sm:min-h-[80vh] sm:px-6 sm:py-16"
        onMouseMove={handleHeroMouseMove}
      >
        <div className="hero-glow hero-glow-main" aria-hidden="true" />
        <div className="container relative z-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(250px,0.55fr)]">
          <div className="max-w-3xl opacity-0 animate-fade-in-up">
            {/* Code-style label */}
            <CodeLabel className="mb-4 sm:mb-6">Software Developer</CodeLabel>

            {/* Headline with typing cursor */}
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 leading-tight break-words">
              Hi, I'm Omkar.
              <br />
              <span className="text-muted-foreground">From architecture to execution, I build software that works at scale.</span>
              <TypingCursor />
            </h1>
            <div className="hero-accent-line mb-4 sm:mb-6" aria-hidden="true" />

            {/* Subheadline */}
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-xl leading-relaxed opacity-0 animate-fade-in-up stagger-1">
              A developer focused on building software that scales, performs, and lasts.
              I enjoy designing and developing reliable digital products that solve complex
              real-world problems and deliver meaningful impact.
            </p>

            {/* CTA */}
            <div className="opacity-0 animate-fade-in-up stagger-2">
              <div className="flex flex-col gap-3 xs:flex-row">
                <Button asChild size="lg" className="w-full xs:w-auto font-mono min-h-[44px] transition-transform hover:scale-105">
                  <a href="#work">View Work</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="w-full xs:w-auto font-mono min-h-[44px]">
                  <a
                    href="https://www.linkedin.com/in/omkar-bhure-022045363"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="mr-2 h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
        <a
          href="#about"
          className="hero-scroll-cue absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary sm:flex"
          aria-label="Scroll to About section"
        >
          SCROLL TO EXPLORE
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </section>

      <AboutSection />
      <WorkSection />
      <ResumeSection />
      <ContactSection />
    </Layout>
  );
}
