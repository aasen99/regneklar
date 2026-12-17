import { calculators, calculatorPagesFor } from "./catalog";
import { calculatorHref } from "./calculator-groups";
import type { Calculator } from "./types";

/** Redaksjonelt utvalg til forsiden (maks 12). Endres her – ikke i komponentkode. */
export const FEATURED_CALCULATOR_SLUGS = [
  "prosent",
  "lanekalkulator",
  "rentes-rente",
  "egenkapital-bolig",
  "bmi",
  "km-t-min-km",
  "maltempo",
  "maling",
  "karakterkalkulator",
  "mva",
  "stromkostnad",
  "alder",
] as const;

export function featuredCalculators(): Calculator[] {
  return calculatorPagesFor(FEATURED_CALCULATOR_SLUGS);
}

/** Populære søk / snarveier på søkesiden før brukeren skriver. */
export const POPULAR_SEARCHES = [
  { label: "Lånekalkulator", href: calculatorHref("lanekalkulator") },
  { label: "Hvor mye kan jeg låne", href: calculatorHref("laneramme") },
  { label: "BMI", href: calculatorHref("bmi") },
  { label: "Prosent", href: calculatorHref("prosent") },
  { label: "Maling", href: calculatorHref("maling") },
  { label: "Løpefart", href: calculatorHref("km-t-min-km") },
  { label: "MVA", href: calculatorHref("mva") },
  { label: "Karakterkalkulator", href: calculatorHref("karakterkalkulator") },
  { label: "Kalorier", href: calculatorHref("kaloribehov") },
  { label: "Pytagoras", href: calculatorHref("pythagoras") },
  { label: "Egenkapital", href: calculatorHref("egenkapital-bolig") },
  { label: "Feriepenger", href: calculatorHref("feriepenger") },
  { label: "P/E", href: calculatorHref("pe-ratio") },
  { label: "Utbytteavkastning", href: calculatorHref("utbytteavkastning") },
] as const;

export const calculatorCount = calculators.length;
