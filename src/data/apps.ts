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
    id: "nexus-dashboard",
    name: "Nexus Dashboard",
    tagline: "Real-time analytics at a glance",
    description:
      "A comprehensive analytics dashboard that aggregates data from multiple sources into beautiful, interactive visualizations. Track KPIs, monitor performance metrics, and generate reports instantly.",
    category: "Developer Tools",
    imageUrl: "/images/app-dashboard.png",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    techStack: ["React", "TypeScript", "D3.js", "Node.js"],
    accentColor: "purple",
    featured: true,
    sortOrder: 1,
  },
  {
    id: "pulse-messenger",
    name: "Pulse Messenger",
    tagline: "Encrypted conversations, beautifully designed",
    description:
      "End-to-end encrypted messaging app with real-time sync, rich media sharing, and thread-based conversations. Privacy-first architecture with zero compromises on user experience.",
    category: "Communication",
    imageUrl: "/images/app-messenger.png",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    techStack: ["React Native", "WebSocket", "PostgreSQL"],
    accentColor: "cyan",
    featured: true,
    sortOrder: 2,
  },
  {
    id: "codeforge",
    name: "CodeForge",
    tagline: "A modern code editor in the browser",
    description:
      "Full-featured browser-based code editor with syntax highlighting, terminal integration, Git support, and AI-powered code completion. Supports over 40 programming languages.",
    category: "Developer Tools",
    imageUrl: "/images/app-code-editor.png",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    techStack: ["TypeScript", "Monaco", "WASM", "Rust"],
    accentColor: "green",
    featured: false,
    sortOrder: 3,
  },
  {
    id: "flowboard",
    name: "FlowBoard",
    tagline: "Project management, simplified",
    description:
      "Kanban-style project management tool with drag-and-drop cards, team collaboration, time tracking, and automated workflow triggers. Keep your projects organized and your team aligned.",
    category: "Productivity",
    imageUrl: "/images/app-taskboard.png",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    techStack: ["Next.js", "Prisma", "Tailwind CSS"],
    accentColor: "pink",
    featured: false,
    sortOrder: 4,
  },
  {
    id: "wavelength",
    name: "Wavelength",
    tagline: "Discover your next favorite track",
    description:
      "Music streaming and discovery platform powered by machine learning recommendations. Features high-fidelity audio playback, collaborative playlists, and live listening rooms.",
    category: "Media",
    imageUrl: "/images/app-music-player.png",
    liveUrl: "https://example.com",
    techStack: ["Vue.js", "Python", "TensorFlow"],
    accentColor: "orange",
    featured: false,
    sortOrder: 5,
  },
  {
    id: "atmosphere",
    name: "Atmosphere",
    tagline: "Weather intelligence for your day",
    description:
      "Beautiful weather application with hyper-local forecasts, severe weather alerts, air quality monitoring, and interactive radar maps. Plan your day with confidence.",
    category: "Utility",
    imageUrl: "/images/app-weather.png",
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    techStack: ["React", "Go", "GraphQL"],
    accentColor: "blue",
    featured: false,
    sortOrder: 6,
  },
];
