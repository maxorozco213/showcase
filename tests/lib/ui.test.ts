import { describe, expect, it } from "vitest";
import { badgeClasses, buttonClasses, cx, toTestIdSlug } from "@/lib/ui";

describe("cx", () => {
  it("joins truthy classes and drops falsy ones", () => {
    expect(cx("a", false, null, undefined, "", "b")).toBe("a b");
  });
});

describe("buttonClasses", () => {
  it("uses the default variant and size", () => {
    const classes = buttonClasses();
    expect(classes).toContain("bg-primary");
    expect(classes).toContain("min-h-9");
  });

  it("applies the requested variant, size, and extra classes", () => {
    const classes = buttonClasses({ variant: "ghost", size: "icon", className: "extra" });
    expect(classes).toContain("border-transparent");
    expect(classes).toContain("h-9 w-9");
    expect(classes.endsWith("extra")).toBe(true);
    expect(classes).not.toContain("bg-primary");
  });
});

describe("badgeClasses", () => {
  it("applies the requested variant", () => {
    expect(badgeClasses({ variant: "outline" })).toContain("border-(--badge-outline)");
  });
});

describe("toTestIdSlug", () => {
  it("lowercases and hyphenates spaces and dots", () => {
    expect(toTestIdSlug("Node.js Web App")).toBe("node-js-web-app");
  });
});
