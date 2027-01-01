import { Seo } from "@/components/Seo";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ExternalLink, Printer } from "lucide-react";

const resumeUrl = "/resume.pdf";

export function ResumeSection() {
  return (
      <section id="resume" className="py-12 sm:py-16 lg:py-20">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div data-scroll-reveal className="mb-10 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <p className="font-mono text-xs text-primary">// Resume</p>
              <h1 className="mt-2 text-3xl font-bold">Omkar Bhure</h1>
              <p className="mt-2 text-sm text-primary">
                Software Developer | Java &amp; MERN Stack
              </p>
              <p className="mt-3 break-words font-mono text-xs leading-6 text-muted-foreground">
                +91 92265 17318 ·{" "}
                <a className="hover:text-primary" href="mailto:omkarbhure18@gmail.com">omkarbhure18@gmail.com</a>
                {" · "}
                <a className="hover:text-primary" href="https://www.linkedin.com/in/omkar-bhure-022045363" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                {" · "}
                <a className="hover:text-primary" href="https://github.com/Omkarbhure" target="_blank" rel="noopener noreferrer">GitHub</a>
              </p>
            </div>
            <Button asChild className="shrink-0 font-mono">
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                <Printer className="mr-2 h-4 w-4" />
                Print / Save Resume
              </a>
            </Button>
          </div>

          <div className="space-y-10">
              <section data-scroll-reveal>
                <h2 className="mb-3 font-mono text-sm text-primary">Professional Summary</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Final-year B.Tech Computer Science student (graduating 2027) and software developer
                  skilled in Java, Spring Boot, React, Next.js, Node.js, PostgreSQL, and MongoDB.
                  Built and deployed three end-to-end applications featuring role-based access control,
                  concurrency-safe booking and payment workflows, and RESTful API design. Seeking a
                  Software Developer role.
                </p>
              </section>

              <section data-scroll-reveal>
                <h2 className="mb-4 font-mono text-sm text-primary">Experience</h2>
                <article className="border-l border-primary/40 pl-5">
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-semibold">Virtual Intern, Infosys Springboard</h3>
                    <span className="font-mono text-xs text-muted-foreground">Jul 2026 – Sep 2026</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">Java Web Technologies</p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                    <li>Completed Infosys Springboard Virtual Internship 7.0 (B2) by delivering a collaborative travel management system for itinerary planning and group coordination.</li>
                    <li>Developed the backend with Java, Spring Boot, and PostgreSQL, including JWT-secured REST APIs, role-based access control, and group collaboration workflows.</li>
                  </ul>
                </article>
              </section>

              <section data-scroll-reveal>
                <h2 className="mb-3 font-mono text-sm text-primary">Education</h2>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-semibold">B.Tech, Computer Science and Engineering</h3>
                  <span className="font-mono text-xs text-muted-foreground">Expected 2027</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">MGM’s College of Engineering, Nanded · CGPA: 6.01</p>
              </section>

              <section data-scroll-reveal>
                <h2 className="mb-3 font-mono text-sm text-primary">Certification</h2>
                <h3 className="font-semibold">Infosys Springboard Virtual Internship 7.0 (B2)</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Collaborative Travel Management System for Itinerary Planning and Group Coordination · Infosys Limited · Nov 2026
                </p>
                <a
                  href="/certificates/infosys-springboard-internship-7.0-certificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 font-mono text-xs text-primary hover:underline"
                >
                  View certificate
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </section>
          </div>
        </div>
      </section>
  );
}

export default function Resume() {
  return (
    <Layout>
      <Seo
        title="Resume"
        description="View, print, or download Omkar Bhure's resume."
        path="/resume"
      />
      <ResumeSection />
    </Layout>
  );
}
