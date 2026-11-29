/**
 * Helpers for browsing a public GitHub repository from the browser: the file
 * tree comes from the REST API (one request) and file contents from
 * raw.githubusercontent.com, which is not counted against the API rate limit.
 */

export interface GitHubRepo {
  owner: string;
  repo: string;
}

/** A file or folder in the repository tree. Folders are sorted before files. */
export interface TreeNode {
  name: string;
  path: string;
  type: "file" | "dir";
  /** Size in bytes, for files. */
  size?: number;
  children?: TreeNode[];
}

/** An entry from GET /repos/{owner}/{repo}/git/trees/{ref}?recursive=1 */
export interface GitTreeEntry {
  path: string;
  type: "blob" | "tree" | "commit";
  size?: number;
}

/** Files larger than this are not opened in the viewer. */
export const MAX_VIEWABLE_BYTES = 1_000_000;

/** Returns the owner and repository name of a github.com URL, or null for anything else. */
export function parseGitHubRepo(url: string | undefined): GitHubRepo | null {
  if (!url) return null;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.hostname !== "github.com" && parsed.hostname !== "www.github.com") return null;

  const [owner, repo] = parsed.pathname.split("/").filter(Boolean);
  if (!owner || !repo) return null;
  return { owner, repo: repo.replace(/\.git$/, "") };
}

export function treeApiUrl({ owner, repo }: GitHubRepo, ref = "HEAD"): string {
  return `https://api.github.com/repos/${owner}/${repo}/git/trees/${encodeURIComponent(ref)}?recursive=1`;
}

export function rawFileUrl({ owner, repo }: GitHubRepo, path: string, ref = "HEAD"): string {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  return `https://raw.githubusercontent.com/${owner}/${repo}/${encodeURIComponent(ref)}/${encodedPath}`;
}

export function blobUrl({ owner, repo }: GitHubRepo, path: string, ref = "HEAD"): string {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  return `https://github.com/${owner}/${repo}/blob/${encodeURIComponent(ref)}/${encodedPath}`;
}

/** Turns the flat list from the trees API into nested folders. Submodules are left out. */
export function buildTree(entries: GitTreeEntry[]): TreeNode[] {
  const root: TreeNode = { name: "", path: "", type: "dir", children: [] };
  const dirs = new Map<string, TreeNode>([["", root]]);

  const dirFor = (path: string): TreeNode => {
    const existing = dirs.get(path);
    if (existing) return existing;
    const slash = path.lastIndexOf("/");
    const parent = dirFor(slash === -1 ? "" : path.slice(0, slash));
    const node: TreeNode = { name: path.slice(slash + 1), path, type: "dir", children: [] };
    parent.children!.push(node);
    dirs.set(path, node);
    return node;
  };

  for (const entry of entries) {
    if (entry.type === "tree") {
      dirFor(entry.path);
    } else if (entry.type === "blob") {
      const slash = entry.path.lastIndexOf("/");
      const parent = dirFor(slash === -1 ? "" : entry.path.slice(0, slash));
      parent.children!.push({
        name: entry.path.slice(slash + 1),
        path: entry.path,
        type: "file",
        size: entry.size,
      });
    }
  }

  const sort = (nodes: TreeNode[]) => {
    nodes.sort((a, b) =>
      a.type === b.type
        ? a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" })
        : a.type === "dir"
          ? -1
          : 1,
    );
    nodes.forEach((node) => node.children && sort(node.children));
  };
  sort(root.children!);
  return root.children!;
}

/** The file to open first: a root README if there is one, otherwise the first root file. */
export function defaultFile(tree: TreeNode[]): string | null {
  const files = tree.filter((node) => node.type === "file");
  const readme = files.find((node) => /^readme(\.(md|markdown|txt|rst))?$/i.test(node.name));
  return (readme ?? files[0])?.path ?? null;
}

const BINARY_EXTENSIONS = new Set([
  "png", "jpg", "jpeg", "gif", "webp", "avif", "ico", "bmp", "tiff", "psd", "heic",
  "woff", "woff2", "ttf", "otf", "eot",
  "zip", "gz", "tgz", "bz2", "xz", "7z", "rar", "tar", "jar", "apk", "aab", "ipa",
  "pdf", "mp3", "mp4", "mov", "wav", "ogg", "webm", "m4a",
  "exe", "dll", "so", "dylib", "bin", "class", "o", "a", "wasm",
  "db", "sqlite", "keystore", "jks",
]);

function extensionOf(path: string): string {
  const name = path.slice(path.lastIndexOf("/") + 1).toLowerCase();
  const dot = name.lastIndexOf(".");
  return dot > 0 ? name.slice(dot + 1) : "";
}

export function isBinaryPath(path: string): boolean {
  return BINARY_EXTENSIONS.has(extensionOf(path));
}

const LANGUAGE_BY_EXTENSION: Record<string, string> = {
  ts: "typescript", tsx: "typescript", mts: "typescript", cts: "typescript",
  js: "javascript", jsx: "javascript", mjs: "javascript", cjs: "javascript",
  json: "json", jsonc: "json", webmanifest: "json",
  html: "html", htm: "html", astro: "html", vue: "html", svelte: "html",
  css: "css", scss: "scss", sass: "scss", less: "less",
  md: "markdown", mdx: "markdown", markdown: "markdown",
  go: "go", py: "python", rb: "ruby", rs: "rust", java: "java",
  kt: "kotlin", kts: "kotlin", swift: "swift", dart: "dart",
  c: "c", h: "c", cpp: "cpp", cc: "cpp", hpp: "cpp", cs: "csharp",
  php: "php", lua: "lua", r: "r", scala: "scala", ex: "elixir", exs: "elixir",
  sh: "shell", bash: "shell", zsh: "shell", ps1: "powershell", bat: "bat", cmd: "bat",
  sql: "sql", graphql: "graphql", gql: "graphql",
  yml: "yaml", yaml: "yaml", toml: "ini", ini: "ini", cfg: "ini", conf: "ini", env: "ini",
  xml: "xml", svg: "xml", plist: "xml", xaml: "xml",
  tf: "hcl", hcl: "hcl", proto: "protobuf",
};

const LANGUAGE_BY_NAME: Record<string, string> = {
  dockerfile: "dockerfile",
  containerfile: "dockerfile",
  makefile: "shell",
  ".gitignore": "ini",
  ".dockerignore": "ini",
  ".editorconfig": "ini",
  ".npmrc": "ini",
  ".nvmrc": "plaintext",
};

/** The Monaco language id for a file path, falling back to plain text. */
export function languageForPath(path: string): string {
  const name = path.slice(path.lastIndexOf("/") + 1).toLowerCase();
  if (LANGUAGE_BY_NAME[name]) return LANGUAGE_BY_NAME[name];
  if (name.startsWith("dockerfile.") || name.endsWith(".dockerfile")) return "dockerfile";
  if (name.startsWith(".env")) return "ini";
  return LANGUAGE_BY_EXTENSION[extensionOf(path)] ?? "plaintext";
}

/** Formats a byte count for display, e.g. 1536 -> "1.5 KB". */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[unit]}`;
}
