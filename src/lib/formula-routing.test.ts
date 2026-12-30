import { describe, expect, it } from "vitest";
import { calculatorPages, getCalculator } from "./catalog";
import { formulas, getFormula } from "./formulas";
import { canonicalCalculatorSlug } from "./calculator-groups";
import { consolidatedFormulaRedirects, formulaAnchor, formulaHref, isConsolidatedFormula } from "./formula-routing";
import sitemap from "../app/sitemap";

describe("samlede formelsider", () => {
  it("peker alle sammenslåtte formler til eksisterende kalkulatorer med unike ankre og permanente omdirigeringer", () => {
    const redirects = consolidatedFormulaRedirects(formulas);
    const canonical = new Set(calculatorPages.map((page) => page.slug));
    expect(redirects.length).toBeGreaterThan(0);
    expect(new Set(redirects.map((rule) => rule.source)).size).toBe(redirects.length);
    for (const f of formulas.filter(isConsolidatedFormula)) {
      expect(getCalculator(f.calculatorSlug!)).toBeDefined();
      const slug = canonicalCalculatorSlug(f.calculatorSlug!);
      expect(canonical.has(slug)).toBe(true);
      const destination = "/kalkulator/" + slug + "#" + formulaAnchor(f);
      expect(formulaHref(f)).toBe(destination);
      expect(redirects).toContainEqual({ source: "/formler/" + f.slug, destination, permanent: true });
    }
  });

  it("inkluderer bare selvstendige formelsider i sitemap og beholder alle andre via kalkulatoren", () => {
    const urls = new Set(sitemap().map((item) => item.url));
    for (const f of formulas) {
      expect(urls.has("https://www.regneklar.no/formler/" + f.slug)).toBe(!isConsolidatedFormula(f));
      expect(urls.has("https://www.regneklar.no" + formulaHref(f).split("#")[0])).toBe(true);
      if (!f.calculatorSlug) expect(isConsolidatedFormula(f)).toBe(false);
    }
  });

  it("beskytter formelsidene med observerte klikk, og lar nye formler være selvstendige", () => {
    const preserved = [
      "akselerasjon-formel",
      "aktivitet",
      "archimedes",
      "areal-trapes",
      "areal-trekant",
      "bevegelsesligning-s",
      "bevegelsesligning-v",
      "bevegelsesligning-v2",
      "bpm-tid-formel",
      "cooper-formel",
      "effektfaktor-formel",
      "fasovergang",
      "friksjon",
      "kirchhoff-spenning",
      "kirchhoff-strom",
      "led-motstand-formel",
      "linseformel",
      "maksimal-effektoverforing",
      "met-formel",
      "mifflin-st-jeor",
      "mosteller",
      "ohms-lov",
      "pearson-korrelasjon",
      "pendel",
      "reaktans-formel",
      "resistivitet-formel",
      "resonans-formel",
      "riegel",
      "rms-formel",
      "sirkelbue-formel",
      "speillov",
      "spenningsdeler-formel",
      "spenningsfall-formel",
      "spole-serie-parallell",
      "stromdeler-formel",
      "transformator-formel",
      "tyngdekraft",
      "varme-formel",
      "wheatstone-bro",
    ];
    for (const slug of preserved) {
      const formula = getFormula(slug);
      expect(formula).toBeDefined();
      expect(isConsolidatedFormula(formula!)).toBe(false);
    }
    const existing = formulas.find((f) => f.calculatorSlug)!;
    expect(isConsolidatedFormula({ ...existing, slug: "ny-formel-til-vurdering" })).toBe(false);
  });
});
