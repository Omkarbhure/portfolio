import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Seo } from "@/components/Seo";

const socialLinks = [
  { href: "https://github.com/Omkarbhure", icon: Github, label: "GitHub", handle: "@Omkarbhure", target: "_blank" as const },
  { href: "https://www.linkedin.com/in/omkar-bhure-022045363", icon: Linkedin, label: "LinkedIn", handle: "/in/omkar-bhure-022045363", target: "_self" as const },
];

export function ContactSection() {
  const { toast } = useToast();
  const [emailDraftUrl, setEmailDraftUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      toast({
        title: "Please check your message",
        description: "Enter your name, a valid email address, and a message.",
        variant: "destructive",
      });
      return;
    }

    let mailtoUrl: string;
    try {
      const subject = encodeURIComponent(`Portfolio enquiry from ${name.trim()}`);
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
      );
      mailtoUrl = `mailto:omkarbhure18@gmail.com?subject=${subject}&body=${body}`;
    } catch (error) {
      console.error("Failed to prepare the contact email", error);
      toast({
        title: "Couldn't prepare your message",
        description: "Please email omkarbhure18@gmail.com directly.",
        variant: "destructive",
      });
      return;
    }

    setEmailDraftUrl(mailtoUrl);
    toast({
      title: "Email draft ready",
      description: "Review and send it in your email app. A fallback is available below if it doesn't open.",
    });

    try {
      window.location.assign(mailtoUrl);
    } catch (error) {
      console.error("Failed to open the email app", error);
      toast({
        title: "Couldn't open your email app",
        description: "Use the prepared draft below or email omkarbhure18@gmail.com directly.",
        variant: "destructive",
      });
    }
  };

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

          <div className="grid gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <div data-scroll-reveal>
              <CodeDivider label="Send a Message" />
              
              <form
                onSubmit={handleSubmit}
                onChange={() => setEmailDraftUrl(null)}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <Label htmlFor="name" className="font-mono text-sm">
                    <span className="text-primary">//</span> Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    required
                    className="bg-card border-border font-mono text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="font-mono text-sm">
                    <span className="text-primary">//</span> Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="bg-card border-border font-mono text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="font-mono text-sm">
                    <span className="text-primary">//</span> Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project..."
                    rows={6}
                    required
                    className="bg-card border-border font-mono text-sm resize-none"
                  />
                </div>

                <Button type="submit" className="font-mono min-h-[44px] w-full sm:w-auto">
                  Send Message
                  <Send className="ml-2 h-4 w-4" />
                </Button>
                {emailDraftUrl && (
                  <div role="status" className="space-y-2 text-sm text-muted-foreground">
                    <p>
                      If your email app didn't open,{" "}
                      <a className="text-primary underline" href={emailDraftUrl}>
                        open the prepared draft
                      </a>{" "}
                      or email{" "}
                      <a className="text-primary underline" href="mailto:omkarbhure18@gmail.com">
                        omkarbhure18@gmail.com
                      </a>{" "}
                      directly.
                    </p>
                  </div>
                )}
                <p className="font-mono text-xs text-muted-foreground">
                  Typical response time: within 1–2 business days.
                </p>
              </form>
            </div>

            {/* Social Links */}
            <div data-scroll-reveal>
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
