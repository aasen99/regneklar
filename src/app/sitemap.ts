import type { MetadataRoute } from "next";
import { calculatorPages } from "@/lib/catalog";
import { categories } from "@/lib/categories";
import { formulas } from "@/lib/formulas";
import { isConsolidatedFormula } from "@/lib/formula-routing";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    {
      url: `${base}/formler`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${base}/personvern`,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${base}/om`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...categories.map((c) => ({
      url: `${base}/kategori/${c.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...calculatorPages.map((c) => ({
      url: `${base}/kalkulator/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...formulas.filter((f) => !isConsolidatedFormula(f)).map((f) => ({
      url: `${base}/formler/${f.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
