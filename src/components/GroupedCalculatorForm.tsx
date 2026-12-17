"use client";

import { useSyncExternalStore } from "react";
import { CalculatorForm } from "./CalculatorForm";
import { getCalculator } from "@/lib/catalog";
import { getCalculatorGroup } from "@/lib/calculator-groups";

const prefix = "#beregning-";

function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener);
  window.addEventListener("popstate", listener);
  return () => {
    window.removeEventListener("hashchange", listener);
    window.removeEventListener("popstate", listener);
  };
}

function getSelection() {
  const hash = window.location.hash;
  return hash.startsWith(prefix) ? hash.slice(prefix.length) : "";
}

function serverSelection() {
  return "";
}

export function GroupedCalculatorForm({ slug }: { slug: string }) {
  const group = getCalculatorGroup(slug);
  const selection = useSyncExternalStore(subscribe, getSelection, serverSelection);
  const members = group?.members ?? [slug];
  const active = members.includes(selection) ? selection : slug;
  const calculator = getCalculator(active);

  if (!calculator) return null;

  return (
    <div>
      <label className="mb-5 block max-w-xl">
        <span className="text-sm font-medium text-ink">Hva vil du beregne?</span>
        <select
          value={active}
          onChange={(event) => {
            window.location.hash = prefix + event.target.value;
          }}
          className="mt-2 w-full rounded-xl border border-line bg-paper px-3 py-3 text-ink outline-none ring-pine/25 focus:ring-2"
        >
          {members.map((member) => {
            const item = getCalculator(member);
            return item ? <option key={member} value={member}>{item.title}</option> : null;
          })}
        </select>
      </label>
      <p className="mb-4 text-sm leading-relaxed text-ink-soft">{calculator.description}</p>
      <CalculatorForm key={active} slug={active} />
      {calculator.formula ? (
        <p className="mt-4 rounded-xl border border-line bg-sand px-4 py-3 font-serif text-lg text-pine-dark">
          {calculator.formula}
        </p>
      ) : null}
      {calculator.explanation ? (
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">{calculator.explanation}</p>
      ) : null}
      {calculator.disclaimer ? (
        <p className="mt-2 max-w-3xl text-sm text-ink-soft">{calculator.disclaimer}</p>
      ) : null}
    </div>
  );
}
