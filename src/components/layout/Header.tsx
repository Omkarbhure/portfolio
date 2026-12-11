import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/#home", hash: "#home", label: "Home" },
  { href: "/#about", hash: "#about", label: "About" },
  { href: "/#work", hash: "#work", label: "Work" },
  { href: "/#resume", hash: "#resume", label: "Resume" },
  { href: "/#contact", hash: "#contact", label: "Contact" },
];

export function Header() {
  const location = useLocation();
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const isDark = theme !== "light";
  const nextTheme = isDark ? "light" : "dark";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <a
          href="/#home"
          className="flex min-w-0 items-center gap-2 text-primary hover:opacity-80 transition-opacity"
        >
          <span className="font-mono text-xs sm:text-sm font-medium">&lt;/&gt; OmkarBhure</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "font-mono text-sm transition-colors hover:text-primary link-underline",
                location.pathname === "/" &&
                  (location.hash === item.hash || (!location.hash && item.hash === "#home"))
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="min-h-[44px] min-w-[44px] text-foreground"
            aria-label={`Switch to ${nextTheme} mode`}
            title={`Switch to ${nextTheme} mode`}
            onClick={() => setTheme(nextTheme)}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-foreground min-h-[44px] min-w-[44px] md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[80vw] max-w-xs sm:w-72 bg-background border-border">
              <SheetTitle className="sr-only">Mobile navigation</SheetTitle>
              <SheetDescription className="sr-only">
                Navigate to the main portfolio sections.
              </SheetDescription>
              <div className="flex flex-col gap-6 mt-8">
                <div className="font-mono text-sm text-primary mb-4">
                  {"// Navigation"}
                </div>
                {navItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <a
                      href={item.href}
                      className={cn(
                        "font-mono text-lg transition-colors hover:text-primary py-2",
                        location.pathname === "/" &&
                          (location.hash === item.hash || (!location.hash && item.hash === "#home"))
                          ? "text-primary"
                          : "text-muted-foreground"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="text-primary mr-2">→</span>
                      {item.label}
                    </a>
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
