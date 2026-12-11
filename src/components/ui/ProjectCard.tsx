import { Link } from "react-router-dom";
import { TechTag } from "./TechTag";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  name: string;
  description: string;
  stack: string[];
  impact: string;
  slug: string;
  className?: string;
  category?: string;
  metric?: string;
  previewImage?: string;
}

export function ProjectCard({ name, description, stack, impact, slug, category, metric, previewImage, className }: ProjectCardProps) {
  return (
    <Link to={`/work/${slug}`} className="block h-full">
      <article
        className={cn(
          "group h-full w-full overflow-hidden bg-card border border-border rounded-lg transition-all hover:border-primary/50 hover:bg-card/80 cursor-pointer",
          className
        )}
      >
        <div className={cn("project-preview", previewImage && "project-preview-full")}>
          {previewImage ? (
            <img
              src={previewImage}
              alt={`${name} interface screenshot`}
              className="block h-full w-full object-contain"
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
        </div>
        <div className="p-4">
        {/* Project Name */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="line-clamp-2 font-mono text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors break-words">
            {name}
          </h3>
          <ArrowRight className="h-4 w-4 shrink-0 mt-1 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>

        {/* Description */}
        <p className="line-clamp-3 text-xs sm:text-sm text-muted-foreground mb-3 leading-relaxed break-words">
          {description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {stack.map((tech) => (
            <TechTag key={tech}>{tech}</TechTag>
          ))}
        </div>

        {/* Impact */}
        <div className="pt-3 sm:pt-4 border-t border-border">
          <span className="font-mono text-xs text-primary break-words leading-normal">
            <span className="text-muted-foreground">{"//"}</span> {impact}
          </span>
        </div>
        </div>
      </article>
    </Link>
  );
}
