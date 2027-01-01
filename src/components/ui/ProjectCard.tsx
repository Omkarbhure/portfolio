import { type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const handleCardPointerMove = (event: PointerEvent<HTMLElement>) => {
  if (event.pointerType !== "mouse") return;

  const bounds = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;

  event.currentTarget.style.setProperty("--project-card-rotate-x", `${-y * 8}deg`);
  event.currentTarget.style.setProperty("--project-card-rotate-y", `${x * 8}deg`);
};

const resetCardPointerTilt = (event: PointerEvent<HTMLElement>) => {
  event.currentTarget.style.setProperty("--project-card-rotate-x", "0deg");
  event.currentTarget.style.setProperty("--project-card-rotate-y", "0deg");
};

interface ProjectCardProps {
  name: string;
  slug: string;
  description: string;
  className?: string;
  category?: string;
  metric?: string;
  previewImage?: string;
}

export function ProjectCard({ name, slug, description, category, metric, previewImage, className }: ProjectCardProps) {
  return (
    <Link to={`/work/${slug}`} className="project-card-link block h-full rounded-lg">
      <article
        className={cn(
          "project-card group flex h-full w-full flex-col overflow-hidden rounded-lg border border-border bg-card cursor-pointer",
          className
        )}
        onPointerMove={handleCardPointerMove}
        onPointerLeave={resetCardPointerTilt}
      >
        <div className="project-preview">
          {previewImage ? (
            <img
              src={previewImage}
              alt={`${name} interface screenshot`}
              className="project-preview-image block h-full w-full object-contain"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <>
              <div className="project-preview-grid" aria-hidden="true" />
              <div className="project-preview-window" aria-hidden="true">
                <div className="project-preview-bar">
                  <i /><i /><i />
                  <span>{category || "PRODUCT"}</span>
                </div>
                <div className="project-preview-body">
                  <div>
                    <span className="project-preview-index">{slug.slice(0, 2).toUpperCase()}</span>
                    <strong>{metric || "Production system"}</strong>
                  </div>
                  <div className="project-preview-lines">
                    <i /><i /><i />
                  </div>
                </div>
              </div>
            </>
          )}
          {category && <span className="project-card-badge">{category}</span>}
          <span className="project-card-arrow" aria-hidden="true">
            <ArrowUpRight size={18} strokeWidth={1.8} />
          </span>
        </div>
        <div className="project-card-content mt-auto">
          <div className="min-w-0">
            <h3 className="line-clamp-2 font-mono text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors break-words">
              {name}
            </h3>
            <p className="project-card-description">{description}</p>
            {metric && <p className="project-card-metric">{metric}</p>}
          </div>
          <span className="project-card-arrow project-card-arrow-footer" aria-hidden="true">
            <ArrowUpRight size={18} strokeWidth={1.8} />
          </span>
        </div>
      </article>
    </Link>
  );
}
