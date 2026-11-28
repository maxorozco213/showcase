import { useState } from "react";
import { type App } from "@shared/schema";
import AppCard from "./AppCard";
import { Button } from "@/components/ui/button";

interface AppGridProps {
  apps: App[];
}

export default function AppGrid({ apps }: AppGridProps) {
  const categories = ["All", ...Array.from(new Set(apps.map((a) => a.category)))];
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? apps
    : apps.filter((a) => a.category === activeCategory);

  const sorted = [...filtered].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return a.sortOrder - b.sortOrder;
  });

  return (
    <div data-testid="section-app-grid">
      {categories.length > 2 && (
        <div className="flex flex-wrap gap-2 mb-8" data-testid="filter-categories">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              data-testid={`button-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {cat}
            </Button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sorted.map((app, i) => (
          <AppCard key={app.id} app={app} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20" data-testid="text-empty-state">
          <p className="text-muted-foreground text-lg">No projects in this category yet.</p>
        </div>
      )}
    </div>
  );
}
