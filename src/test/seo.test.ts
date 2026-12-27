import { describe, expect, it } from "vitest";

import { destinations } from "@/content/destinations";
import { festivals } from "@/content/festivals";
import { states } from "@/content/states";
import { festivalSchemas, placeSchema, stateSchema } from "@/lib/content-schema";
import { jsonLdScript } from "@/lib/seo";
import { robotsTxt, sitemapPaths, sitemapXml } from "@/lib/sitemap";

describe("sitemap", () => {
  const paths = sitemapPaths();

  it("lists every state and destination once", () => {
    for (const s of states) expect(paths).toContain(`/explore/${s.id}`);
    for (const d of destinations) expect(paths).toContain(`/destinations/${d.id}`);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("leaves out personal pages", () => {
    for (const p of paths) expect(p).not.toMatch(/^\/(journal|login|reset-password|trip)\b/);
  });

  it("builds absolute URLs from the request origin", () => {
    const xml = sitemapXml("https://example.org");
    expect(xml).toMatch(/^<\?xml version="1.0" encoding="UTF-8"\?>/);
    expect(xml).toContain("<loc>https://example.org/explore</loc>");
    expect(xml.match(/<url>/g)).toHaveLength(paths.length);
  });

  it("points robots.txt at the sitemap", () => {
    expect(robotsTxt("https://example.org")).toContain("Sitemap: https://example.org/sitemap.xml");
  });
});

describe("structured data", () => {
  it("cannot close its script tag early", () => {
    const script = jsonLdScript({ name: "</script><script>alert(1)</script>" });
    expect(script.type).toBe("application/ld+json");
    expect(script.children).not.toContain("</script>");
    expect(JSON.parse(script.children)).toEqual({ name: "</script><script>alert(1)</script>" });
  });

  it("describes a place with its state and Wikipedia page", () => {
    const d = destinations.find((x) => x.heritage)!;
    const data = placeSchema(d);
    expect(data["@type"]).toContain("LandmarksOrHistoricalBuildings");
    expect(data["name"]).toBe(d.name);
    expect(data["sameAs"]).toMatch(/^https:\/\/en\.wikipedia\.org\/wiki\//);
  });

  it("lists a state's places", () => {
    const s = states[0]!;
    const places = destinations.filter((d) => d.stateId === s.id);
    const data = stateSchema(s, places) as { includesAttraction: unknown[] };
    expect(data.includesAttraction).toHaveLength(places.length);
  });

  it("gives festivals the months they fall in rather than invented dates", () => {
    const data = festivalSchemas(festivals) as {
      itemListElement: { item: { startDate?: string; eventSchedule: { byMonth: number[] } } }[];
    };
    expect(data.itemListElement).toHaveLength(festivals.length);
    for (const { item } of data.itemListElement) {
      expect(item.startDate).toBeUndefined();
      expect(item.eventSchedule.byMonth.length).toBeGreaterThan(0);
    }
  });
});
