import { describe, expect, it } from "vitest";
import { calculatorGroups, calculatorHref, canonicalCalculatorSlug, consolidatedCalculatorRedirects } from "./calculator-groups";
import { calculators, calculatorPages, calculatorPagesInCategory, getCalculator, searchCalculators } from "./catalog";
import { categories } from "./categories";
import { relatedCalculators } from "./related";
import sitemap from "../app/sitemap";

describe("samlede kalkulatorer", () => {
  it("beholder alle beregninger og bruker bare én side per gruppe", () => {
    const slugs = calculators.map((c) => c.slug);
    const members = calculatorGroups.flatMap((g) => [...g.members]);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(members).size).toBe(members.length);
    for (const group of calculatorGroups) {
      expect(group.members[0]).toBe(group.slug);
      for (const slug of group.members) {
        expect(Boolean(getCalculator(slug))).toBe(true);
        expect(canonicalCalculatorSlug(slug)).toBe(group.slug);
      }
    }
    expect(calculatorPages.length).toBe(calculators.length - members.length + calculatorGroups.length);
    expect(new Set(calculatorPages.map((c) => c.slug)).size).toBe(calculatorPages.length);
  });

  it("sender gamle adresser til riktig beregning uten kjeder", () => {
    const redirects = consolidatedCalculatorRedirects();
    const canonicals = new Set(calculatorPages.map((c) => c.slug));
    const sources = new Set(redirects.map((r) => r.source));
    for (const { source, destination, permanent } of redirects) {
      const [path, hash] = destination.split("#");
      expect(permanent).toBe(true);
      expect(canonicals.has(path.replace("/kalkulator/", ""))).toBe(true);
      expect(sources.has(path)).toBe(false);
      expect(hash).toBe("beregning-" + source.replace("/kalkulator/", ""));
    }
    expect(calculatorHref("prosentpoeng")).toBe("/kalkulator/prosent#beregning-prosentpoeng");
  });

  it("har bare kanoniske kalkulatoradresser i sitemap", () => {
    const urls = sitemap().filter((item) => item.url.includes("/kalkulator/")).map((item) => item.url);
    expect(urls.length).toBe(calculatorPages.length);
    for (const page of calculatorPages) {
      expect(urls.includes("https://www.regneklar.no/kalkulator/" + page.slug)).toBe(true);
    }
  });

  it("gir hver kategori unike sider og beholder tilgang på tvers av kategorier", () => {
    for (const category of categories) {
      const pages = calculatorPagesInCategory(category.id);
      expect(new Set(pages.map((c) => c.slug)).size).toBe(pages.length);
      for (const calculator of calculators.filter((c) => c.category === category.id)) {
        expect(pages.some((page) => page.slug === canonicalCalculatorSlug(calculator.slug))).toBe(true);
      }
    }
  });

  it("finner prosentpoeng og viser ikke relaterte lenker tilbake til samme side", () => {
    const matches = searchCalculators("prosentpoeng");
    expect(matches.length).toBeGreaterThan(0);
    expect(matches.some((c) => canonicalCalculatorSlug(c.slug) === "prosent")).toBe(true);
    for (const page of calculatorPages) {
      const related = relatedCalculators(page.slug);
      expect(related.some((c) => c.slug === page.slug)).toBe(false);
      expect(new Set(related.map((c) => c.slug)).size).toBe(related.length);
    }
  });
});
