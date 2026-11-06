import type { NodeIconId } from "@/components/ui/workflow-icons";
import {
  CATEGORIES,
  INDUSTRIES,
  INDUSTRIES_PATH,
  categoryPath,
  industryPath,
  productPath,
  productsInCategory,
  type Product,
} from "./catalogue";

/* What the header's Solutions menu needs, and nothing more: the client
 * header gets this from the server so the full catalogue copy never ships
 * to the browser. The four solution groups come first, then Industries as
 * its own entry, so the existing mega menu shows both without a new
 * component. */

export type MenuProduct = { name: string; href: string; icon: NodeIconId; summary: string; available: boolean };

export type MenuCategory = {
  id: string;
  label: string;
  description: string;
  href: string;
  groups: { label?: string; products: MenuProduct[] }[];
};

function toMenuProduct(p: Product): MenuProduct {
  return { name: p.name, href: productPath(p), icon: p.icon, summary: p.summary, available: p.status === "available" };
}

export function buildSolutionsMenu(): MenuCategory[] {
  return [
    ...CATEGORIES.map((c) => ({
      id: c.id,
      label: c.label,
      description: c.description,
      href: categoryPath(c.id),
      groups: [{ products: productsInCategory(c.id).map(toMenuProduct) }],
    })),
    {
      id: "industries",
      label: "Industries",
      description: "The same solutions, explained with examples from your kind of business.",
      href: INDUSTRIES_PATH,
      groups: [
        {
          products: INDUSTRIES.map((i) => ({
            name: i.name,
            href: industryPath(i),
            icon: i.icon,
            summary: i.summary,
            available: false,
          })),
        },
      ],
    },
  ];
}
