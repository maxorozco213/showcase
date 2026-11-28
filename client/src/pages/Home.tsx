import { useQuery } from "@tanstack/react-query";
import { type App } from "@shared/schema";
import HeroSection from "@/components/HeroSection";
import AppGrid from "@/components/AppGrid";
import Footer from "@/components/Footer";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: apps, isLoading } = useQuery<App[]>({
    queryKey: ["/api/apps"],
  });

  return (
    <div className="min-h-screen bg-background" data-testid="page-home">
      <HeroSection />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" id="projects">
        <div className="mb-12">
          <p className="text-sm font-mono tracking-widest uppercase text-primary mb-2" data-testid="text-section-label">
            Portfolio
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-section-title">
            Featured Projects
          </h2>
          <p className="mt-3 text-muted-foreground max-w-2xl text-base sm:text-lg">
            A collection of applications I've built, ranging from developer tools to full-stack platforms.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="rounded-md bg-card border border-card-border p-5 space-y-4">
                <Skeleton className="h-44 w-full rounded-md" />
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <div className="flex gap-2 flex-wrap">
                  <Skeleton className="h-6 w-16 rounded-md" />
                  <Skeleton className="h-6 w-20 rounded-md" />
                  <Skeleton className="h-6 w-14 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <AppGrid apps={apps || []} />
        )}
      </section>
      <Footer />
    </div>
  );
}
