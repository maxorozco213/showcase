/**
 * A read-only Monaco editor for the project Code tab. This module is heavy, so
 * it is only ever loaded with a dynamic import() when the tab is first opened.
 *
 * It pulls in the core editor, the Monarch syntax highlighters for every
 * language, and the handful of editor features that make sense when reading
 * code. The language services (TypeScript, JSON, CSS, HTML) and their workers
 * are left out: they add megabytes for diagnostics nobody needs here.
 */
import * as monaco from "monaco-esm/editor/editor.api.js";
import EditorWorker from "monaco-esm/editor/editor.worker.js?worker";

import "monaco-esm/base/browser/ui/codicons/codicon/codicon.css";
import "monaco-esm/base/browser/ui/codicons/codicon/codicon-modifiers.css";
import "monaco-esm/basic-languages/monaco.contribution.js";
import "monaco-esm/editor/browser/coreCommands.js";
import "monaco-esm/editor/browser/widget/codeEditor/codeEditorWidget.js";
import "monaco-esm/editor/contrib/bracketMatching/browser/bracketMatching.js";
import "monaco-esm/editor/contrib/clipboard/browser/clipboard.js";
import "monaco-esm/editor/contrib/contextmenu/browser/contextmenu.js";
import "monaco-esm/features/find/register.js";
import "monaco-esm/editor/contrib/find/browser/findController.js";
import "monaco-esm/editor/contrib/folding/browser/folding.js";
import "monaco-esm/editor/contrib/fontZoom/browser/fontZoom.js";
import "monaco-esm/editor/contrib/lineSelection/browser/lineSelection.js";
import "monaco-esm/editor/contrib/links/browser/links.js";
import "monaco-esm/editor/contrib/multicursor/browser/multicursor.js";
import "monaco-esm/editor/contrib/readOnlyMessage/browser/contribution.js";
import "monaco-esm/editor/contrib/smartSelect/browser/smartSelect.js";
import "monaco-esm/editor/contrib/stickyScroll/browser/stickyScrollContribution.js";
import "monaco-esm/editor/contrib/wordHighlighter/browser/wordHighlighter.js";
import "monaco-esm/editor/contrib/wordOperations/browser/wordOperations.js";
import "monaco-esm/editor/standalone/browser/quickAccess/standaloneGotoLineQuickAccess.js";

import { hslTokenToHex } from "./theme";

self.MonacoEnvironment = {
  getWorker: () => new EditorWorker(),
};

const THEME = "showcase";

/** Builds a Monaco theme from the site's current light/dark tokens. */
function applySiteTheme() {
  const styles = getComputedStyle(document.documentElement);
  const token = (name: string, alpha?: number) =>
    hslTokenToHex(styles.getPropertyValue(name), alpha) ?? undefined;
  const dark = document.documentElement.classList.contains("dark");

  const colors: Record<string, string | undefined> = {
    "editor.background": token("--card"),
    "editor.foreground": token("--foreground"),
    "editorLineNumber.foreground": token("--muted-foreground", 0.6),
    "editorLineNumber.activeForeground": token("--foreground"),
    "editor.lineHighlightBackground": token("--muted", 0.35),
    "editor.lineHighlightBorder": "#00000000",
    "editor.selectionBackground": token("--primary", 0.3),
    "editor.inactiveSelectionBackground": token("--primary", 0.15),
    "editorCursor.foreground": token("--primary"),
    "editorWidget.background": token("--card"),
    "editorWidget.border": token("--border"),
    "editorStickyScroll.background": token("--card"),
    "editorStickyScrollHover.background": token("--muted"),
    "scrollbarSlider.background": token("--muted-foreground", 0.2),
    "scrollbarSlider.hoverBackground": token("--muted-foreground", 0.35),
    "scrollbarSlider.activeBackground": token("--muted-foreground", 0.5),
    focusBorder: token("--primary", 0.6),
  };

  monaco.editor.defineTheme(THEME, {
    base: dark ? "vs-dark" : "vs",
    inherit: true,
    rules: [],
    colors: Object.fromEntries(
      Object.entries(colors).filter((entry): entry is [string, string] => Boolean(entry[1])),
    ),
  });
  monaco.editor.setTheme(THEME);
}

export interface CodeViewer {
  show(path: string, content: string, language: string): void;
  dispose(): void;
}

export function createCodeViewer(container: HTMLElement): CodeViewer {
  applySiteTheme();
  const styles = getComputedStyle(document.documentElement);

  const editor = monaco.editor.create(container, {
    readOnly: true,
    domReadOnly: true,
    automaticLayout: true,
    theme: THEME,
    fontFamily: styles.getPropertyValue("--font-mono").trim() || "monospace",
    fontSize: 13,
    lineHeight: 20,
    minimap: { enabled: false },
    overviewRulerLanes: 0,
    overviewRulerBorder: false,
    hideCursorInOverviewRuler: true,
    scrollBeyondLastLine: false,
    renderLineHighlight: "line",
    padding: { top: 12, bottom: 12 },
    stickyScroll: { enabled: true },
    contextmenu: true,
    wordWrap: "off",
  });

  const models = new Map<string, monaco.editor.ITextModel>();
  const onThemeChange = () => applySiteTheme();
  document.addEventListener("themechange", onThemeChange);

  return {
    show(path, content, language) {
      let model = models.get(path);
      if (!model) {
        model = monaco.editor.createModel(content, language, monaco.Uri.file(path));
        models.set(path, model);
      }
      editor.setModel(model);
      editor.setScrollPosition({ scrollTop: 0, scrollLeft: 0 });
    },
    dispose() {
      document.removeEventListener("themechange", onThemeChange);
      editor.dispose();
      models.forEach((model) => model.dispose());
      models.clear();
    },
  };
}
