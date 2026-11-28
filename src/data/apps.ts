export interface App {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  imageUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
  techStack: string[];
  accentColor: string;
  featured: boolean;
  sortOrder: number;
}

export const apps: App[] = [
  {
    id: "systemhealthhub",
    name: "System Health Hub",
    tagline: "Self-hosted uptime, logs, and incident monitoring",
    description:
      "Monitors application availability with queued health polling, rolling 30-day uptime, searchable structured and Docker logs, incidents, and dependency update tracking. Ships with a web dashboard, an Expo mobile client, and a reusable Node sender.",
    category: "Web Apps",
    repoUrl: "https://github.com/maxorozco213/systemhealthhub",
    techStack: ["React", "TypeScript", "Express", "PostgreSQL", "Drizzle", "Grafana Loki", "Expo"],
    accentColor: "green",
    featured: true,
    sortOrder: 1,
  },
  {
    id: "photo-portfolio",
    name: "Photo Portfolio",
    tagline: "Private photo galleries with atomic publishing",
    description:
      "A server-rendered photo portfolio with authenticated albums. A Node/Sharp generator scans the photo library, builds WebP thumbnails, and publishes catalog generations atomically, so a failed run never replaces the live catalog.",
    category: "Web Apps",
    repoUrl: "https://github.com/maxorozco213/photo-portfolio",
    techStack: ["Astro", "React", "Go", "PostgreSQL", "Sharp", "Garage S3", "Nginx"],
    accentColor: "purple",
    featured: true,
    sortOrder: 2,
  },
  {
    id: "cellar",
    name: "Cellar",
    tagline: "A spirits and wine tasting notebook",
    description:
      "A tasting journal with a notebook aesthetic, page-turn animations, and cloud sync. Installable as a PWA, with native Android and iOS apps backed by the same Go API.",
    category: "Web Apps",
    repoUrl: "https://github.com/maxorozco213/cellar",
    techStack: ["React", "TypeScript", "Go", "PostgreSQL", "Kotlin", "SwiftUI"],
    accentColor: "pink",
    featured: true,
    sortOrder: 3,
  },
  {
    id: "tailscale-acl",
    name: "Tailscale ACL GitOps",
    tagline: "Deny-by-default network policy as code",
    description:
      "Source-controlled Tailscale policy with tag ownership, SSH rules, and ACL tests. GitHub Actions lints and tests every pull request and applies the policy on merge.",
    category: "Infrastructure",
    techStack: ["Tailscale", "HuJSON", "GitHub Actions", "Node.js"],
    accentColor: "cyan",
    featured: false,
    sortOrder: 5,
  },
  {
    id: "ProjectSripts",
    name: "ProjectSripts",
    tagline: "Reusable git and Docker scripts for any repo",
    description:
      "Version-controlled shell scripts symlinked into project directories. A setup wizard detects git repositories and Compose files, generates a per-project CLI, and installs a shell alias, with a test suite pinning the CLI behavior.",
    category: "Developer Tools",
    repoUrl: "https://github.com/maxorozco213/ProjectSripts",
    techStack: ["Bash", "Git", "Docker"],
    accentColor: "orange",
    featured: false,
    sortOrder: 6,
  },
];
