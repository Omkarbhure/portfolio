import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  name: string;
  slug: string;
  className?: string;
  category?: string;
  metric?: string;
  previewImage?: string;
}

export function ProjectCard({ name, slug, category, metric, previewImage, className }: ProjectCardProps) {
  return (
    <Link to={`/work/${slug}`} className="project-card-link block h-full rounded-lg">
      <article
        className={cn(
          "project-card group flex h-full w-full flex-col overflow-hidden bg-card border border-border rounded-lg cursor-pointer",
          className
        )}
      >
        <div className={cn("project-preview", previewImage && "project-preview-full")}>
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
              <div className="project-preview-grid" />
              <div className="project-preview-window">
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
