import Link from "next/link";
import { getCalculatorGroup } from "@/lib/calculator-groups";
import { getCalculator } from "@/lib/catalog";
import { formulas } from "@/lib/formulas";
import { formulaHref, isConsolidatedFormula } from "@/lib/formula-routing";
import { PIF_LINKS } from "@/lib/related";

export function CalculatorGroupGuide({ slug }: { slug: string }) {
  const group = getCalculatorGroup(slug);
  if (!group) return null;

  return (
    <section className="mt-12">
      <h2 className="font-serif text-2xl">Formler og forklaringer</h2>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {group.members.map((member) => {
          const item = getCalculator(member);
          if (!item) return null;
          const linked = formulas.filter((formula) => formula.calculatorSlug === member);
          const pif = PIF_LINKS[member];

          return (
            <section key={member} className="rounded-2xl border border-line bg-sand p-5">
              <h3 className="font-serif text-xl text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-soft">{item.description}</p>
              {item.formula ? (
                <p className="mt-3 break-words rounded-xl bg-paper px-4 py-3 font-serif text-lg text-pine-dark">{item.formula}</p>
              ) : null}
              {item.explanation ? <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.explanation}</p> : null}
              {item.disclaimer ? <p className="mt-3 text-sm text-ink-soft">{item.disclaimer}</p> : null}
              {item.faqs?.length ? (
                <dl className="mt-4 space-y-3 text-sm">
                  {item.faqs.map((faq) => (
                    <div key={faq.question}>
                      <dt className="font-medium text-ink">{faq.question}</dt>
                      <dd className="mt-1 text-ink-soft">{faq.answer}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {linked.length ? (
                <ul className="mt-4 space-y-2 text-sm">
                  {linked.map((formula) => (
                    <li key={formula.slug}>
                      <Link className="text-pine hover:underline" href={formulaHref(formula)}>
                        Se formelen {formula.title}
                      </Link>
                      {formula.example && !isConsolidatedFormula(formula) ? <p className="mt-1 text-ink-soft">{formula.example}</p> : null}
                    </li>
                  ))}
                </ul>
              ) : null}
              {item.source ? (
                <p className="mt-4 text-xs text-ink-soft">
                  Kilde{" "}
                  <a href={item.source.url} className="text-pine hover:underline" target="_blank" rel="noopener noreferrer">{item.source.label}</a>
                  {" "}(kontrollert {item.source.reviewedAt.split("-").reverse().join(".")}).
                </p>
              ) : null}
              {pif ? (
                <p className="mt-3 text-sm"><a href={pif.href} className="text-pine hover:underline" target="_blank" rel="noopener noreferrer">{pif.label}</a></p>
              ) : null}
            </section>
          );
        })}
      </div>
    </section>
  );
}
