/**
 * Stand-in for src/components/project/Diagram.astro in VS Code's MDX Preview
 * extension (mapped in .mdx-previewrc.json). The preview can't run Astro
 * components, so this outputs the element the extension draws Mermaid
 * diagrams into. Only the editor preview uses this file; the site never does.
 */
import React from "react";

const h = React.createElement;

const frame = { margin: "2rem 0", border: "1px solid var(--vscode-panel-border, #8884)", borderRadius: 6, overflow: "hidden" };
const header = { padding: "0.5rem 1rem", borderBottom: "1px solid var(--vscode-panel-border, #8884)", fontFamily: "var(--vscode-editor-font-family, monospace)", fontSize: "0.75rem", letterSpacing: "0.05em", textTransform: "uppercase", opacity: 0.75 };
const body = { padding: "1rem", overflowX: "auto" };
const captionStyle = { padding: "0 1rem 1rem", fontSize: "0.875rem", textAlign: "center", opacity: 0.75 };

/** A short id for the diagram source; the extension redraws a diagram when its id changes. */
function hash(text) {
  let value = 2166136261;
  for (let i = 0; i < text.length; i++) value = Math.imul(value ^ text.charCodeAt(i), 16777619);
  return (value >>> 0).toString(36);
}

export default function Diagram({ title, caption, code, src, alt }) {
  const source = code?.trim();
  return h(
    "figure",
    { style: frame },
    title && h("div", { style: header }, title),
    h(
      "div",
      { style: body },
      source
        ? h("div", { className: "mermaid-container", "data-mermaid-chart": source, "data-mermaid-id": `diagram-${hash(source)}` })
        : src && h("img", { src, alt: alt ?? title ?? "", style: { maxWidth: "100%" } }),
    ),
    caption && h("figcaption", { style: captionStyle }, caption),
  );
}
