import { describe, expect, it } from "vitest";
import { accentColors, accentDot, accentGradient } from "@/lib/accents";

describe("accents", () => {
  it.each(accentColors)("defines a gradient and dot for %s", (color) => {
    expect(accentGradient(color)).toMatch(/^from-\S+ to-\S+$/);
    expect(accentDot(color)).toMatch(/^bg-\S+$/);
  });
});
