/**
 * Stand-in for src/components/project/CodeViewer.astro in VS Code's MDX
 * Preview extension (mapped in .mdx-previewrc.json). Shows the file name, or a
 * tab per file, above the code, without syntax highlighting. Only the editor
 * preview uses this file; the site never does.
 */
import React from "react";

const h = React.createElement;

const frame = { margin: "2rem 0", border: "1px solid var(--vscode-panel-border, #8884)", borderRadius: 6, overflow: "hidden" };
const header = { display: "flex", gap: "0.25rem", padding: "0 0.5rem", borderBottom: "1px solid var(--vscode-panel-border, #8884)", fontFamily: "var(--vscode-editor-font-family, monospace)", fontSize: "0.75rem" };
const tab = (selected) => ({ padding: "0.5rem 0.75rem", border: 0, borderBottom: `2px solid ${selected ? "var(--vscode-focusBorder, currentColor)" : "transparent"}`, background: "none", color: "inherit", font: "inherit", cursor: "pointer", opacity: selected ? 1 : 0.6 });
const pre = { margin: 0, padding: "1rem 1.25rem", overflowX: "auto", lineHeight: 1.6 };
const captionStyle = { padding: "0.6rem 1rem", borderTop: "1px solid var(--vscode-panel-border, #8884)", fontSize: "0.875rem", opacity: 0.75 };

// Drop the blank first line and trailing space a template literal leaves, but keep indentation.
const tidy = (code = "") => code.replace(/^\n+/, "").trimEnd();

export default function CodeViewer({ files, code, lang = "plaintext", title, caption }) {
  const list = files?.length ? files : [{ name: title ?? lang, lang, code }];
  const [active, setActive] = React.useState(0);
  const file = list[Math.min(active, list.length - 1)];
  const hasTabs = list.length > 1;

  return h(
    "figure",
    { style: frame },
    h(
      "div",
      { style: header, role: hasTabs ? "tablist" : undefined },
      list.map((entry, index) =>
        hasTabs
          ? h("button", { key: index, type: "button", role: "tab", "aria-selected": index === active, onClick: () => setActive(index), style: tab(index === active) }, entry.name)
          : h("span", { key: index, style: { padding: "0.5rem" } }, entry.name),
      ),
    ),
    h("pre", { style: pre }, h("code", { className: `language-${file.lang ?? "plaintext"}` }, tidy(file.code))),
    caption && h("figcaption", { style: captionStyle }, caption),
  );
}
