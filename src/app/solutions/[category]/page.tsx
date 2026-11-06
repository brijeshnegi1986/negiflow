import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { DiscoverySection } from "@/components/DiscoverySection";
import { CustomAutomationBand } from "@/components/CustomAutomationBand";
import { ProductGrid } from "@/components/catalogue";
import { Container } from "@/components/ui/Container";
import {
  SOLUTIONS_PATH,
  CATEGORIES,
  categoryPath,
  getCategory,
  productPath,
  productsInCategory,
} from "@/lib/catalogue";
import { breadcrumbList, jsonLd, pageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.id }));
}

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  if (!category) return {};
  return pageMetadata(categoryPath(category.id), `${category.label}: Automation for Small Businesses`, category.description);
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  const products = productsInCategory(category.id);
  const path = categoryPath(category.id);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList([
        ["Solutions", SOLUTIONS_PATH],
        [category.label, path],
      ]),
      {
        "@type": "ItemList",
        name: category.label,
        itemListElement: products.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}${productPath(p)}`,
          name: p.name,
        })),
      },
    ],
  };

  return (
    <>
      <a href="#main" className="skip-link rounded-lg bg-action px-5 py-2.5 text-sm font-semibold text-on-action">
        Skip to content
      </a>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <Navigation />
      <main id="main">
        <section aria-labelledby="category-title" className="pt-32 pb-12 sm:pt-40">
          <Container>
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-3">
                <li><Link href="/" className="rounded hover:text-ink">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href={SOLUTIONS_PATH} className="rounded hover:text-ink">Solutions</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-2">{category.label}</li>
              </ol>
            </nav>
            <h1
              id="category-title"
              className="mt-10 max-w-4xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl"
            >
              {category.label}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-ink-2 sm:text-xl">
              {category.description}
            </p>
          </Container>
        </section>

        <section aria-label={category.label} className="border-t border-line py-16 lg:py-20">
          <Container>
            <ProductGrid products={products} />
          </Container>
        </section>

        <CustomAutomationBand />
        <DiscoverySection />
      </main>
      <Footer />
    </>
  );
}
