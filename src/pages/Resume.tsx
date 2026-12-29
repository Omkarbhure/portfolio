import { Seo } from "@/components/Seo";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { ExternalLink, Printer } from "lucide-react";
import { TechTag } from "@/components/ui/TechTag";

const resumeUrl = "/resume.pdf";
const skills = [
  ["Languages", ["Java", "JavaScript", "TypeScript", "Python"]],
  ["Backend", ["Spring Boot", "Node.js", "Express.js", "REST APIs"]],
  ["Frontend", ["React", "Next.js", "HTML", "CSS"]],
  ["Databases", ["PostgreSQL", "MongoDB"]],
  ["ML", ["Scikit-learn", "Streamlit"]],
  ["Tools", ["Git", "GitHub", "Vercel", "Postman"]],
] as const;

export function ResumeSection() {
  return (
      <section id="resume" className="py-12 sm:py-16 lg:py-20">
        <div className="container max-w-5xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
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

          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_260px]">
            <div className="space-y-10">
              <section>
                <h2 className="mb-3 font-mono text-sm text-primary">Professional Summary</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Final-year B.Tech Computer Science student (graduating 2027) and software developer
                  skilled in Java, Spring Boot, React, Next.js, Node.js, PostgreSQL, and MongoDB.
                  Built and deployed three end-to-end applications featuring role-based access control,
                  concurrency-safe booking and payment workflows, and RESTful API design. Seeking a
                  Software Developer role.
                </p>
              </section>

              <section>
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

              <section>
                <h2 className="mb-4 font-mono text-sm text-primary">Projects</h2>
                <div className="space-y-6">
                  <article>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold">TripNest — Travel Planning and Trip Management Platform</h3>
                      <a className="font-mono text-xs text-primary hover:underline" href="https://github.com/Omkarbhure/tripnest" target="_blank" rel="noopener noreferrer">Source</a>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Built a full-stack travel platform with trip management, day-by-day itineraries,
                      activity scheduling, group roles and join requests. Implemented JWT authentication,
                      role-based access control, BCrypt password hashing, weather and geolocation
                      integrations, and scheduled budget-threshold notifications.
                    </p>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">Next.js · React · TypeScript · Java · Spring Boot · PostgreSQL</p>
                  </article>

                  <article>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold">Handwritten Character &amp; Symbol Recognition</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Built a Soft Voting Ensemble of Logistic Regression, Random Forest, and MLP to
                      classify 48 handwritten digit, alphabet, and symbol classes. Created a Streamlit
                      dashboard for model comparison and weight tuning, with image preprocessing and
                      out-of-distribution detection.
                    </p>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">Python · Scikit-learn · Streamlit</p>
                  </article>

                  <article>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold">CineBook — Online Movie Ticket Booking Platform</h3>
                      <a className="font-mono text-xs text-primary hover:underline" href="https://github.com/Omkarbhure/Cinebook" target="_blank" rel="noopener noreferrer">Source</a>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Engineered location-based theatre discovery, dynamic show scheduling, and booking
                      management. Designed atomic 10-minute seat locks and a transactional wallet/refund
                      engine using MongoDB atomic operations and compare-and-swap techniques. Automated
                      showtimes across 117 theatres in 39 cities and implemented JWT authentication,
                      OTP verification, and QR-validated PDF tickets.
                    </p>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">Next.js · React · TypeScript · Node.js · Express.js · MongoDB</p>
                  </article>
                </div>
              </section>

              <section>
                <h2 className="mb-3 font-mono text-sm text-primary">Education</h2>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-semibold">B.Tech, Computer Science and Engineering</h3>
                  <span className="font-mono text-xs text-muted-foreground">Expected 2027</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">MGM’s College of Engineering, Nanded · CGPA: 6.01</p>
              </section>

              <section>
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

            <aside>
              <h2 className="mb-4 font-mono text-sm text-primary">Technical Skills</h2>
              <div className="space-y-5">
                {skills.map(([category, items]) => (
                  <div key={category}>
                    <h3 className="mb-2 text-xs text-muted-foreground">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map((item) => <TechTag key={item}>{item}</TechTag>)}
                    </div>
                  </div>
                ))}
              </div>
            </aside>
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
