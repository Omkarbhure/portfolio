import { MouseEvent as ReactMouseEvent, ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const handleMouseMove = (event: ReactMouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--cursor-x", `${event.clientX}px`);
    event.currentTarget.style.setProperty("--cursor-y", `${event.clientY}px`);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[100] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only"
      >
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        className="relative isolate flex-1 bg-grid pt-16"
        onMouseMove={handleMouseMove}
      >
        <div className="cursor-glow" aria-hidden="true" />
        {children}
      </main>
      <Footer />
    </div>
  );
}
