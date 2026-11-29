import { describe, expect, it } from "vitest";
import {
  blobUrl,
  buildTree,
  defaultFile,
  formatBytes,
  isBinaryPath,
  languageForPath,
  parseGitHubRepo,
  rawFileUrl,
  treeApiUrl,
} from "@/lib/github";
import { hslTokenToHex } from "@/lib/monaco/theme";

describe("parseGitHubRepo", () => {
  it("reads the owner and repo from a github.com URL", () => {
    expect(parseGitHubRepo("https://github.com/octo/app")).toEqual({ owner: "octo", repo: "app" });
    expect(parseGitHubRepo("https://github.com/octo/app.git")).toEqual({ owner: "octo", repo: "app" });
    expect(parseGitHubRepo("https://github.com/octo/app/tree/main/src")).toEqual({
      owner: "octo",
      repo: "app",
    });
  });

  it("rejects anything that is not a github.com repository", () => {
    expect(parseGitHubRepo(undefined)).toBeNull();
    expect(parseGitHubRepo("not a url")).toBeNull();
    expect(parseGitHubRepo("https://gitlab.com/octo/app")).toBeNull();
    expect(parseGitHubRepo("https://github.com/octo")).toBeNull();
  });
});

describe("GitHub URLs", () => {
  const repo = { owner: "octo", repo: "app" };

  it("builds API, raw and blob URLs with encoded paths", () => {
    expect(treeApiUrl(repo)).toBe("https://api.github.com/repos/octo/app/git/trees/HEAD?recursive=1");
    expect(rawFileUrl(repo, "src/my file#1.ts")).toBe(
      "https://raw.githubusercontent.com/octo/app/HEAD/src/my%20file%231.ts",
    );
    expect(blobUrl(repo, "README.md")).toBe("https://github.com/octo/app/blob/HEAD/README.md");
  });
});

describe("buildTree", () => {
  const tree = buildTree([
    { path: "src", type: "tree" },
    { path: "src/b.ts", type: "blob", size: 10 },
    { path: "src/a.ts", type: "blob", size: 5 },
    { path: "README.md", type: "blob", size: 1 },
    { path: "docs/guide/intro.md", type: "blob", size: 2 },
    { path: "vendor/lib", type: "commit" },
  ]);

  it("nests files under their folders, folders first and sorted by name", () => {
    expect(tree.map((node) => node.name)).toEqual(["docs", "src", "README.md"]);
    expect(tree[1].children?.map((node) => node.name)).toEqual(["a.ts", "b.ts"]);
    expect(tree[0].children?.[0]).toMatchObject({ name: "guide", path: "docs/guide", type: "dir" });
    expect(tree[0].children?.[0].children?.[0]).toMatchObject({
      name: "intro.md",
      path: "docs/guide/intro.md",
      type: "file",
      size: 2,
    });
  });

  it("leaves out submodules", () => {
    expect(tree.some((node) => node.name === "vendor")).toBe(false);
  });

  it("opens the README first", () => {
    expect(defaultFile(tree)).toBe("README.md");
    expect(defaultFile(buildTree([{ path: "main.go", type: "blob" }]))).toBe("main.go");
    expect(defaultFile(buildTree([{ path: "src", type: "tree" }]))).toBeNull();
  });
});

describe("languageForPath", () => {
  it("maps extensions and well-known file names to Monaco languages", () => {
    expect(languageForPath("src/index.tsx")).toBe("typescript");
    expect(languageForPath("cmd/main.go")).toBe("go");
    expect(languageForPath("app/build.gradle.kts")).toBe("kotlin");
    expect(languageForPath("Dockerfile")).toBe("dockerfile");
    expect(languageForPath("deploy/Dockerfile.prod")).toBe("dockerfile");
    expect(languageForPath(".env.example")).toBe("ini");
    expect(languageForPath("LICENSE")).toBe("plaintext");
  });
});

describe("isBinaryPath", () => {
  it("recognises images, fonts and archives", () => {
    expect(isBinaryPath("public/logo.PNG")).toBe(true);
    expect(isBinaryPath("fonts/x.woff2")).toBe(true);
    expect(isBinaryPath("src/logo.svg")).toBe(false);
    expect(isBinaryPath(".gitignore")).toBe(false);
  });
});

describe("formatBytes", () => {
  it("uses the largest sensible unit", () => {
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(1536)).toBe("1.5 KB");
    expect(formatBytes(250 * 1024)).toBe("250 KB");
    expect(formatBytes(3 * 1024 * 1024)).toBe("3.0 MB");
  });
});

describe("hslTokenToHex", () => {
  it("converts theme tokens to hex colors", () => {
    expect(hslTokenToHex("0 0% 100%")).toBe("#ffffff");
    expect(hslTokenToHex(" 0 100% 50% ")).toBe("#ff0000");
    expect(hslTokenToHex("240 100% 50%", 0.5)).toBe("#0000ff80");
  });

  it("returns null for values it cannot read", () => {
    expect(hslTokenToHex("")).toBeNull();
    expect(hslTokenToHex("red")).toBeNull();
  });
});
