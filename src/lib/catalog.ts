import { byggCalculators } from "./calculators/bygg";
import { elektroCalculators } from "./calculators/elektro";
import { enheterCalculators } from "./calculators/enheter";
import { fysikkCalculators } from "./calculators/fysikk";
import { helseCalculators } from "./calculators/helse";
import { hverdagCalculators } from "./calculators/hverdag";
import { matCalculators } from "./calculators/mat";
import { matematikkCalculators } from "./calculators/matematikk";
import { aksjerCalculators } from "./calculators/aksjer";
import { bettingCalculators } from "./calculators/betting";
import { okonomiCalculators } from "./calculators/okonomi";
import { skoleCalculators } from "./calculators/skole";
import { dyrCalculators } from "./calculators/dyr";
import { fotoCalculators } from "./calculators/foto";
import { musikkCalculators } from "./calculators/musikk";
import { sportCalculators } from "./calculators/sport";
import { statistikkCalculators } from "./calculators/statistikk";
import type { Calculator, CategoryId } from "./types";
import { canonicalCalculatorSlug, getCalculatorGroup } from "./calculator-groups";

export const calculators: Calculator[] = [
  ...okonomiCalculators,
  ...aksjerCalculators,
  ...bettingCalculators,
  ...helseCalculators,
  ...sportCalculators,
  ...matematikkCalculators,
  ...enheterCalculators,
  ...hverdagCalculators,
  ...byggCalculators,
  ...matCalculators,
  ...skoleCalculators,
  ...fysikkCalculators,
  ...elektroCalculators,
  ...statistikkCalculators,
  ...musikkCalculators,
  ...fotoCalculators,
  ...dyrCalculators,
];

export function getCalculator(slug: string): Calculator | undefined {
  return calculators.find((c) => c.slug === slug);
}

/** UI and sitemap use canonical pages; getCalculator keeps every original mode. */
export function getCalculatorPage(slug: string): Calculator | undefined {
  const canonical = canonicalCalculatorSlug(slug);
  const calculator = getCalculator(canonical);
  const group = getCalculatorGroup(canonical);
  if (!calculator || !group) return calculator;
  const members = group.members.flatMap((member) => {
    const item = getCalculator(member);
    return item ? [item] : [];
  });
  return {
    ...calculator,
    title: group.title,
    shortTitle: group.title,
    description: group.description,
    tags: [...new Set(members.flatMap((member) => member.tags))],
    popular: members.some((member) => member.popular),
  };
}

export function calculatorPagesFor(slugs: readonly string[]): Calculator[] {
  const canonical = [...new Set(slugs.map(canonicalCalculatorSlug))];
  return canonical.flatMap((slug) => {
    const calculator = getCalculatorPage(slug);
    return calculator ? [calculator] : [];
  });
}

export const calculatorPages = calculatorPagesFor(calculators.map((c) => c.slug));

export function calculatorPagesInCategory(id: CategoryId): Calculator[] {
  return calculatorPagesFor(calculatorsInCategory(id).map((c) => c.slug));
}

export function calculatorsInCategory(id: CategoryId): Calculator[] {
  return calculators.filter((c) => c.category === id);
}

export const calculatorsByCategory = calculatorsInCategory;

export function searchCalculators(query: string): Calculator[] {
  const matches = searchItems(query);
  const byPage = new Map<string, Calculator[]>();
  for (const match of matches) {
    const slug = canonicalCalculatorSlug(match.slug);
    const items = byPage.get(slug) ?? [];
    items.push(match);
    byPage.set(slug, items);
  }
  return [...byPage.values()].map((items) =>
    items.length === 1 ? items[0] : getCalculatorPage(items[0].slug) ?? items[0],
  );
}

export function popularCalculators(): Calculator[] {
  return calculators.filter((c) => c.popular);
}

export function searchItems(query: string): Calculator[] {
  const q = query.trim().toLowerCase();
  if (!q) return calculators;
  return calculators.filter((c) => {
    const hay = [c.title, c.shortTitle, c.description, c.slug, ...c.tags]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}
