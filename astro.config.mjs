import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

const MONACO_CSS = "\0monaco-css:";

/**
 * Monaco imports its CSS from inside its modules. Left alone, Astro hoists all
 * of it into a stylesheet linked on every project page, although the editor is
 * only loaded when the Code tab is opened. This turns those imports into a
 * <style> added when the module runs, so the CSS arrives with the editor.
 */
function lazyMonacoCss() {
  return {
    name: "lazy-monaco-css",
    enforce: "pre",
    async resolveId(source, importer, options) {
      if (!source.endsWith(".css") || source.startsWith(MONACO_CSS)) return null;
      const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
      if (!resolved || !/[\\/]monaco-editor[\\/]/.test(resolved.id)) return null;
      // The .js suffix keeps CSS plugins (Tailwind) from treating it as a stylesheet.
      return `${MONACO_CSS}${resolved.id}.js`;
    },
    load(id) {
      if (!id.startsWith(MONACO_CSS)) return null;
      const file = JSON.stringify(`${id.slice(MONACO_CSS.length, -".js".length)}?inline`);
      return `import css from ${file};
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = css;
  document.head.append(style);
}`;
    },
  };
}

export default defineConfig({
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      theme: "github-dark-default",
    },
  },
  vite: {
    plugins: [tailwindcss(), lazyMonacoCss()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        // Monaco's package exports hide its CSS and editor features, which the
        // Code tab imports one by one (see src/lib/monaco/viewer.ts).
        "monaco-esm": fileURLToPath(new URL("./node_modules/monaco-editor/esm/vs", import.meta.url)),
      },
    },
  },
});
