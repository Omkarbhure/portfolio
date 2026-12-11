import { Link } from "react-router-dom";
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
    <Link to={`/work/${slug}`} className="block h-full">
      <article
        className={cn(
          "group flex h-full w-full flex-col overflow-hidden bg-card border border-border rounded-lg transition-all hover:border-primary/50 hover:bg-card/80 cursor-pointer",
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
        <div className="mt-auto p-4">
          <h3 className="line-clamp-2 font-mono text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors break-words">
            {name}
          </h3>
        </div>
      </article>
    </Link>
  );
}
