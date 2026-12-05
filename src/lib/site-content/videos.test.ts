import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { PAGE_SOURCE } from "./pages.server";

describe("Videos page", () => {
  const html = PAGE_SOURCE["videos"] ?? "";

  it("is a published page", () => {
    expect(html).toBeTruthy();
  });

  it("uses self-hosted covers and links to the client's Facebook page", () => {
    for (const name of ["video-01", "video-02", "video-03", "short-01", "short-06", "channel-avatar"]) {
      expect(existsSync(resolve("public/media/youtube", `${name}.webp`))).toBe(true);
    }
    expect(html).toContain("https://www.facebook.com/DieticianSanzida");
    expect(html).not.toMatch(/youtube\.com\/@|instagram\.com/);
  });

  it("is linked from the menu of every page", () => {
    for (const [slug, page] of Object.entries(PAGE_SOURCE)) {
      expect(page, slug).toMatch(/<a href="videos\.html" class="nav-item nav-link[^"]*">Videos<\/a>/);
    }
  });
});
