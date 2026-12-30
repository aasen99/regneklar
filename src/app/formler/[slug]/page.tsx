import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { FormulaDetails } from "@/components/FormulaDetails";
import { formulaHref, isConsolidatedFormula } from "@/lib/formula-routing";
import { getCategory } from "@/lib/categories";
import { calculatorHref } from "@/lib/calculator-groups";
import { getCalculator } from "@/lib/catalog";
import { formulas, getFormula } from "@/lib/formulas";
import { formulaMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return formulas.filter((f) => !isConsolidatedFormula(f)).map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const formula = getFormula(slug);
  if (!formula) return { title: "Ikke funnet" };
  return formulaMetadata(formula);
}

export default async function FormulaPage({ params }: Props) {
  const { slug } = await params;
  const formula = getFormula(slug);
  if (!formula) notFound();
  if (isConsolidatedFormula(formula)) permanentRedirect(formulaHref(formula));

  const category = getCategory(formula.category);
  const calculator = formula.calculatorSlug
    ? getCalculator(formula.calculatorSlug)
    : undefined;

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-xs uppercase tracking-[0.16em] text-pine">
        {category?.title} · formel
      </p>
      <h1 className="mt-2 font-serif text-4xl">{formula.title}</h1>
      <FormulaDetails formula={formula} />
      {calculator ? (
        <p className="mt-8">
          <Link
            href={calculatorHref(calculator.slug)}
            className="inline-flex rounded-full bg-pine px-5 py-2.5 text-sm font-medium text-sand hover:bg-pine-dark"
          >
            Åpne {calculator.title}
          </Link>
        </p>
      ) : null}
    </article>
  );
}
