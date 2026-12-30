import Link from "next/link";
import { calculatorHref, canonicalCalculatorSlug } from "@/lib/calculator-groups";
import { formulas } from "@/lib/formulas";
import { formulaAnchor, isConsolidatedFormula } from "@/lib/formula-routing";
import { FormulaDetails } from "@/components/FormulaDetails";

export function ConsolidatedFormulas({ slug }: { slug: string }) {
  const entries = formulas.filter(
    (formula) =>
      formula.calculatorSlug &&
      isConsolidatedFormula(formula) &&
      canonicalCalculatorSlug(formula.calculatorSlug) === slug,
  );

  if (!entries.length) return null;

  return (
    <section className="mt-12">
      <h2 className="font-serif text-2xl">Formelsamling for denne kalkulatoren</h2>
      <p className="mt-2 text-sm text-ink-soft">Formler, symbolforklaringer og regneeksempler.</p>
      <div className="mt-5 space-y-6">
        {entries.map((formula) => {
          const modeHref = calculatorHref(formula.calculatorSlug!);
          const calculationHref = modeHref.includes("#") ? modeHref : "#kalkulator";
          return (
            <section
              key={formula.slug}
              id={formulaAnchor(formula)}
              className="scroll-mt-24 rounded-2xl border border-line bg-sand p-5 sm:p-8"
            >
              <h3 className="font-serif text-2xl text-ink">{formula.title}</h3>
              <FormulaDetails formula={formula} nested />
              <Link href={calculationHref} className="mt-6 inline-flex rounded-full bg-pine px-5 py-2.5 text-sm font-medium text-sand hover:bg-pine-dark">
                Til utregningen
              </Link>
            </section>
          );
        })}
      </div>
    </section>
  );
}
