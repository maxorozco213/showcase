import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type App } from "@shared/schema";

const accentGradients: Record<string, string> = {
  purple: "from-violet-500 to-purple-600",
  cyan: "from-cyan-400 to-blue-500",
  pink: "from-pink-500 to-rose-500",
  green: "from-emerald-400 to-teal-500",
  orange: "from-amber-400 to-orange-500",
  blue: "from-blue-400 to-indigo-600",
};

const accentDots: Record<string, string> = {
  purple: "bg-violet-400",
  cyan: "bg-cyan-400",
  pink: "bg-pink-400",
  green: "bg-emerald-400",
  orange: "bg-amber-400",
  blue: "bg-blue-400",
};

interface AppCardProps {
  app: App;
  index: number;
}

export default function AppCard({ app, index }: AppCardProps) {
  const gradient = accentGradients[app.accentColor] || accentGradients.purple;
  const dotColor = accentDots[app.accentColor] || accentDots.purple;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      data-testid={`card-app-${app.id}`}
    >
      <div className="relative rounded-md border border-border/60 bg-card hover-elevate active-elevate-2">
        <div className="relative h-48 rounded-t-md overflow-hidden">
          {app.imageUrl ? (
            <img
              src={app.imageUrl}
              alt={app.name}
              className="w-full h-full object-cover"
              data-testid={`img-app-${app.id}`}
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${gradient} opacity-20`} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />

          {app.featured && (
            <div className="absolute top-3 right-3">
              <Badge variant="secondary" className="text-xs font-mono no-default-active-elevate" data-testid={`badge-featured-${app.id}`}>
                Featured
              </Badge>
            </div>
          )}

          <div className="absolute bottom-3 left-4">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${dotColor}`} />
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider" data-testid={`text-category-${app.id}`}>
                {app.category}
              </span>
            </div>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-lg font-semibold text-foreground mb-1.5" data-testid={`text-app-name-${app.id}`}>
            {app.name}
          </h3>
          <p className="text-sm text-muted-foreground mb-1 font-medium" data-testid={`text-tagline-${app.id}`}>
            {app.tagline}
          </p>
          <p className="text-sm text-muted-foreground/70 mb-4 line-clamp-2 leading-relaxed" data-testid={`text-description-${app.id}`}>
            {app.description}
          </p>

          {app.techStack && app.techStack.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4" data-testid={`list-tech-${app.id}`}>
              {app.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-muted/50 text-muted-foreground border border-border/40"
                  data-testid={`text-tech-${app.id}-${tech.toLowerCase().replace(/[\s.]+/g, "-")}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-border/40">
            {app.liveUrl && (
              <Button variant="ghost" size="sm" asChild data-testid={`link-live-${app.id}`}>
                <a href={app.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                  Live
                </a>
              </Button>
            )}
            {app.repoUrl && (
              <Button variant="ghost" size="sm" asChild data-testid={`link-repo-${app.id}`}>
                <a href={app.repoUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="h-3.5 w-3.5 mr-1.5" />
                  Source
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
