import { describe, expect, it } from "vitest";

import { exploreText, homeText, indiaHi, navHi, stateNamesHi, uiText } from "@/content/hindi";
import { culture, facts, modules, places, trails } from "@/content/india";
import { footerNav, mainNav } from "@/content/navigation";
import { states } from "@/content/states";
import { localeFromPath, localisedTo, otherLanguagePath } from "@/lib/i18n";
import { alternateLinks } from "@/lib/seo";

describe("language from the URL", () => {
  it("reads Hindi only under /hi", () => {
    expect(localeFromPath("/hi")).toBe("hi");
    expect(localeFromPath("/hi/explore")).toBe("hi");
    expect(localeFromPath("/hidden-gems")).toBe("en");
    expect(localeFromPath("/")).toBe("en");
  });

  it("switches between a page and its Hindi version", () => {
    expect(otherLanguagePath("/")).toBe("/hi");
    expect(otherLanguagePath("/explore")).toBe("/hi/explore");
    expect(otherLanguagePath("/hi/explore")).toBe("/explore");
    expect(otherLanguagePath("/hi/")).toBe("/");
    // Pages without a Hindi version lead to the Hindi home page.
    expect(otherLanguagePath("/destinations/hampi")).toBe("/hi");
  });

  it("keeps links in Hindi only where a Hindi page exists", () => {
    expect(localisedTo("/explore", "hi")).toBe("/hi/explore");
    expect(localisedTo("/plan", "hi")).toBe("/plan");
    expect(localisedTo("/explore", "en")).toBe("/explore");
  });

  it("links each page to its other-language version for search engines", () => {
    expect(alternateLinks("/explore").map((l) => `${l.hrefLang} ${l.href}`)).toEqual([
      "en /explore",
      "hi /hi/explore",
      "x-default /explore",
    ]);
    expect(alternateLinks("/plan")).toEqual([]);
  });
});

describe("Hindi copy", () => {
  it("has an entry for every item in the English home page lists", () => {
    expect(indiaHi.modules).toHaveLength(modules.length);
    expect(indiaHi.facts).toHaveLength(facts.length);
    expect(indiaHi.places).toHaveLength(places.length);
    expect(indiaHi.culture).toHaveLength(culture.length);
    expect(indiaHi.trails).toHaveLength(trails.length);
  });

  it("names every state and translates every menu and footer label", () => {
    for (const s of states) expect(stateNamesHi[s.id], s.id).toBeTruthy();
    const labels = [
      ...mainNav.flatMap((i) => [
        i.label,
        ...(i.children ?? []).flatMap((c) => [c.label, c.description]),
      ]),
      ...footerNav.flatMap((g) => [g.heading, ...g.links.map((l) => l.label)]),
    ];
    for (const label of labels) expect(navHi[label], label).toBeTruthy();
  });

  it("fills in every string in Devanagari", () => {
    const devanagari = /[ऀ-ॿ]/;
    for (const table of [uiText.hi, homeText.hi, exploreText.hi]) {
      for (const [key, value] of Object.entries(table)) {
        // Templates get sample arguments; each uses as many as it needs.
        const text =
          typeof value === "function"
            ? (value as unknown as (...args: unknown[]) => string)(3, "x", "y", "z")
            : value;
        if (key === "otherLanguage" || key === "otherLanguageLabel") continue;
        expect(text, key).toMatch(devanagari);
      }
    }
  });

  it("phrases the explore summary naturally", () => {
    expect(exploreText.hi.summary(25, "विरासत", "पश्चिम")).toBe("पश्चिम भारत में विरासत की 25 जगहें");
    expect(exploreText.hi.summary(1)).toBe("1 जगह");
    expect(exploreText.en.summary(2, "Heritage", "West", "fort")).toBe(
      "2 places for heritage in West India matching “fort”",
    );
  });
});
