import type { Formula } from "@/lib/types";

export function FormulaDetails({ formula, nested = false }: { formula: Formula; nested?: boolean }) {
  const Heading = nested ? "h4" : "h2";
  const headingClass = nested ? "mt-6 font-serif text-xl" : "mt-8 font-serif text-2xl";
  return (
    <>
      <p className="mt-6 break-words rounded-2xl bg-pine-dark px-5 py-4 font-serif text-2xl text-sand">
        {formula.expression}
      </p>
      <Heading className={headingClass}>Størrelser</Heading>
      <dl className="mt-4 divide-y divide-line rounded-2xl border border-line bg-sand">
        {formula.variables.map((variable) => (
          <div
            key={variable.symbol}
            className="grid grid-cols-[7rem_1fr] gap-4 px-4 py-3"
          >
            <dt className="font-serif text-pine">{variable.symbol}</dt>
            <dd className="text-ink-soft">{variable.meaning}</dd>
          </div>
        ))}
      </dl>
      <Heading className={headingClass}>Forklaring</Heading>
      <p className="mt-3 leading-relaxed text-ink-soft">{formula.explanation}</p>
      {formula.example ? (
        <>
          <Heading className={headingClass}>Eksempel</Heading>
          <p className="mt-3 leading-relaxed text-ink-soft">{formula.example}</p>
        </>
      ) : null}
      {formula.prerequisites ? (
        <>
          <Heading className={headingClass}>Forutsetninger</Heading>
          <p className="mt-3 leading-relaxed text-ink-soft">
            {formula.prerequisites}
          </p>
        </>
      ) : null}
      {formula.commonMistakes && formula.commonMistakes.length > 0 ? (
        <>
          <Heading className={headingClass}>Vanlige feil</Heading>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-soft">
            {formula.commonMistakes.map((mistake) => (
              <li key={mistake}>{mistake}</li>
            ))}
          </ul>
        </>
      ) : null}
      {formula.source ? (
        <p className="mt-8 text-sm text-ink-soft">
          Kilde:{" "}
          <a
            href={formula.source.url}
            className="text-pine hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            {formula.source.label}
          </a>{" "}
          (kontrollert {formula.source.reviewedAt.split("-").reverse().join(".")}
          ).
        </p>
      ) : null}
    </>
  );
}
