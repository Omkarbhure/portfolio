import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { Github, Linkedin, Mail } from "lucide-react";
import { Seo } from "@/components/Seo";

const socialLinks = [
  { href: "https://github.com/Omkarbhure", icon: Github, label: "GitHub", handle: "@Omkarbhure", target: "_blank" as const },
  { href: "https://www.linkedin.com/in/omkar-bhure-022045363", icon: Linkedin, label: "LinkedIn", handle: "/in/omkar-bhure-022045363", target: "_self" as const },
];

export function ContactSection() {
  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20">
      <div className="container px-4 sm:px-6">
        {/* Page Header */}
        <div data-scroll-reveal className="max-w-2xl mb-12">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Contact
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Have a project in mind or want to discuss opportunities?
            I'm always open to interesting conversations and collaborations.
          </p>
        </div>

        <div data-scroll-reveal className="max-w-2xl">
          <CodeDivider label="Connect" />

          <div className="space-y-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.target}
                rel={link.target ? "noopener noreferrer" : undefined}
                className="flex min-h-[44px] items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors group"
              >
                <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-secondary rounded-lg group-hover:bg-primary/10 transition-colors">
                  <link.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div>
                  <p className="font-mono text-sm text-foreground group-hover:text-primary transition-colors">
                    {link.label}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {link.handle}
                  </p>
                </div>
              </a>
            ))}
            <div className="flex min-h-[44px] items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-card border border-border rounded-lg">
              <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-secondary rounded-lg">
                <Mail className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-mono text-sm text-foreground">Email</p>
                <p className="font-mono text-xs text-muted-foreground">
                  omkarbhure18@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* Availability */}
          <div className="mt-8 p-4 bg-card border border-border rounded-lg">
            <p className="font-mono text-xs text-muted-foreground mb-2">
              <span className="text-primary">/*</span> Availability <span className="text-primary">*/</span>
            </p>
            <p className="text-sm text-foreground">
              Currently open to new opportunities and freelance projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Contact() {
  return (
    <Layout>
      <Seo
        title="Contact"
        description="Contact Omkar Bhure for full-stack development, AI engineering, and software opportunities."
        path="/contact"
      />
      <ContactSection />
    </Layout>
  );
}
