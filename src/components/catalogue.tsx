import Link from "next/link";
import { NodeIcon } from "./ui/workflow-icons";
import { ArrowRight } from "./ui/icons";
import {
  STATUS_META,
  industryPath,
  productPath,
  type Industry,
  type Product,
  type ProductStatus,
} from "@/lib/catalogue";
import { cn } from "@/lib/utils";

const BADGE_STYLES: Record<ProductStatus, string> = {
  available: "border-transparent bg-green-tint text-green-ink",
  "custom-build": "border-line bg-paper text-ink-2",
  "in-development": "border-dashed border-line-strong bg-transparent text-ink-3",
};

export function StatusBadge({ status, className }: { status: ProductStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        BADGE_STYLES[status],
        className,
      )}
    >
      {STATUS_META[status].label}
    </span>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={productPath(product)}
      className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-[0_16px_32px_-24px_rgba(30,34,53,0.35)] sm:p-7"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-paper">
          <NodeIcon id={product.icon} active className="size-5" />
        </span>
        <StatusBadge status={product.status} />
      </span>
      <h3 className="mt-5 text-xl font-semibold text-ink">{product.name}</h3>
      <p className="mt-3 flex-1 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{product.summary}</p>
      <p className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-action-ink">
        {product.status === "available" ? STATUS_META.available.cta : "Learn more"}
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </p>
    </Link>
  );
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {products.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}

/** An industry landing page link, styled like a product card without the
 * status badge: an industry is a way in, not something to buy. */
export function IndustryCard({ industry }: { industry: Industry }) {
  return (
    <Link
      href={industryPath(industry)}
      className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-[0_16px_32px_-24px_rgba(30,34,53,0.35)] sm:p-7"
    >
      <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-paper">
        <NodeIcon id={industry.icon} active className="size-5" />
      </span>
      <h3 className="mt-5 text-xl font-semibold text-ink">{industry.name}</h3>
      <p className="mt-3 flex-1 text-pretty text-[0.9375rem] leading-relaxed text-ink-2">{industry.summary}</p>
      <p className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-action-ink">
        See solutions
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </p>
    </Link>
  );
}

export function IndustryGrid({ industries }: { industries: Industry[] }) {
  return (
    <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {industries.map((i) => (
        <li key={i.slug}>
          <IndustryCard industry={i} />
        </li>
      ))}
    </ul>
  );
}
