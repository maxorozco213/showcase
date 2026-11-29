import { getCollection, type CollectionEntry } from "astro:content";

export type ProjectEntry = CollectionEntry<"projects">;

/** Card data for a project: its frontmatter plus its id. */
export type App = ProjectEntry["data"] & { id: string };

export function toApp(entry: ProjectEntry): App {
  return { id: entry.id, ...entry.data };
}

export async function getProjects(): Promise<ProjectEntry[]> {
  const entries = await getCollection("projects");
  return entries.sort((a, b) => a.data.sortOrder - b.data.sortOrder);
}

export async function getApps(): Promise<App[]> {
  return (await getProjects()).map(toApp);
}
