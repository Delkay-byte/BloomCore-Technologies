import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ArrowLink, Container, Prose } from "@/components/Page";
import { ViewTracker } from "@/components/ViewTracker";
import { ButtonLink } from "@/components/ui/Button";
import { BRAND, CONTACT, PRODUCTS, ROUTES } from "@/lib/brand";
import { getResource, relatedResources, RESOURCES, type ResourceBlock } from "@/lib/resources";
import { articleSchema, breadcrumbSchema, HOME_CRUMB } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

const productHrefs: Record<string, string> = {
  schemeknit: ROUTES.productsSchemeKnit,
  maacash: ROUTES.productsMaacash,
  tillproof: ROUTES.productsTillProof,
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

function headingId(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function Block({ block, index }: { block: ResourceBlock; index: number }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 id={headingId(block.text)} className="scroll-mt-28">
          <span className="mono mr-4 align-middle text-[0.72rem] tracking-[0.2em] text-gold">
            {String(index).padStart(2, "0")}
          </span>
          {block.text}
        </h2>
      );
    case "subheading":
      return <h3>{block.text}</h3>;
    case "list":
      return (
        <ul className="flex list-disc flex-col gap-2 pl-6 marker:text-gold">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="mt-2 flex flex-col gap-px">
          {block.items.map((item, i) => (
            <li
              key={item.title}
              className="grid grid-cols-[2.8rem_1fr] gap-4 border-t border-line py-5"
            >
              <span className="mono text-[0.72rem] tracking-[0.18em] text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-[1.08rem] font-semibold text-foreground">{item.title}</p>
                <p className="mt-1.5 text-[0.98rem] leading-[1.7] text-foreground-subtle">
                  {item.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "note":
      return (
        <aside className="rounded-[14px] border border-gold/35 bg-gold/[0.07] px-6 py-5">
          <p className="label text-gold">Note</p>
          <p className="mt-2.5 text-[0.98rem] leading-[1.75] text-foreground-subtle">{block.text}</p>
        </aside>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export function generateStaticParams() {
  return RESOURCES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getResource(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/resources/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      url: `/resources/${article.slug}`,
      description: article.description,
      publishedTime: article.published,
      modifiedTime: article.updated,
      authors: [BRAND.name],
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: ["/og-image.png"],
    },
  };
}

export default async function ResourceArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getResource(slug);
  if (!article) notFound();

  const product = PRODUCTS.find((item) => item.slug === article.product)!;
  const related = relatedResources(article.slug);
  const breadcrumbs = [
    HOME_CRUMB,
    { name: "Resources", href: ROUTES.resources },
    { name: article.title, href: `/resources/${article.slug}` },
  ];
  const headings = article.blocks.filter(
    (block): block is Extract<ResourceBlock, { type: "heading" }> => block.type === "heading",
  );

  return (
    <>
      <JsonLd
        data={articleSchema({
          slug: article.slug,
          title: article.title,
          description: article.description,
          published: article.published,
          updated: article.updated,
        })}
      />
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <ViewTracker event="resource_article_view" params={{ article_slug: article.slug }} />

      {/* ═══ Article masthead — journal cover ═══ */}
      <section className="relative overflow-hidden border-b border-line/70 bg-background pt-[128px] pb-12 lg:pt-[168px] lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(900px_480px_at_68%_-10%,rgba(183,139,69,0.18),transparent_70%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 grain" />
        <Container width="wide">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.href} className="flex items-center gap-2">
                {i > 0 && (
                  <span aria-hidden="true" className="text-foreground-faint">
                    /
                  </span>
                )}
                <Link
                  href={crumb.href}
                  className="mono text-[0.72rem] tracking-[0.18em] text-foreground-faint uppercase transition-colors hover:text-gold"
                >
                  {crumb.name}
                </Link>
              </span>
            ))}
          </nav>

          <div className="mt-10 flex items-center gap-4">
            <p className="label text-gold">{article.category}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <p className="label text-foreground-faint">Guide</p>
          </div>

          <h1 className="mt-8 max-w-[20ch] font-display text-[clamp(2.5rem,5.6vw,4.9rem)] leading-[0.98] font-medium tracking-[-0.028em]">
            {article.title}
          </h1>

          <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:gap-16">
            <p className="font-display text-[clamp(1.25rem,2.1vw,1.75rem)] leading-[1.35] text-foreground-subtle lg:col-span-8">
              {article.description}
            </p>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-4 lg:col-span-4">
              <div>
                <dt className="label text-foreground-faint">Published</dt>
                <dd className="mt-1.5 text-[0.98rem] text-foreground">
                  {formatDate(article.published)}
                </dd>
              </div>
              <div>
                <dt className="label text-foreground-faint">Reading time</dt>
                <dd className="mt-1.5 text-[0.98rem] text-foreground">
                  {article.readingMinutes} minutes
                </dd>
              </div>
              <div>
                <dt className="label text-foreground-faint">Author</dt>
                <dd className="mt-1.5 text-[0.98rem] text-foreground">By {BRAND.name}</dd>
              </div>
              <div>
                <dt className="label text-foreground-faint">Related product</dt>
                <dd className="mt-1.5 text-[0.98rem] text-foreground">{product.name}</dd>
              </div>
            </dl>
          </div>

          {/* contents strip — the guide's sections, on one line */}
          {headings.length > 0 && (
            <nav aria-label="In this guide" className="mt-10 border-t border-line pt-5">
              <p className="label text-foreground-faint">In this guide</p>
              <ol className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {headings.map((heading, i) => (
                  <li key={heading.text}>
                    <a
                      href={`#${headingId(heading.text)}`}
                      className="inline-flex items-baseline gap-2 text-[0.95rem] text-foreground-subtle transition-colors hover:text-gold"
                    >
                      <span className="mono text-[0.72rem] tracking-[0.16em] text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </Container>
      </section>

      {/* ═══ Reading layout — margin column + wide measure ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* margin rail */}
            <aside className="lg:col-span-3">
              <div className="sticky top-28">
                <p className="label text-gold">Filed under</p>
                <p className="mt-3 text-[1.02rem] leading-6 text-foreground">{article.category}</p>
                <p className="mt-1 text-[0.92rem] leading-6 text-foreground-faint">
                  {product.name} · {product.statusLabel}
                </p>
                <div className="mt-6 border-t border-line pt-5">
                  <p className="label text-foreground-faint">Ask about this</p>
                  <a
                    href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Question about: ${article.title}`)}`}
                    className="mt-3 inline-flex items-center gap-2 text-[0.98rem] font-semibold text-foreground underline-offset-4 hover:underline"
                  >
                    Email the team
                  </a>
                </div>
              </div>
            </aside>

            {/* the article body */}
            <Prose className="lg:col-span-8">
              {article.blocks.map((block, index) => (
                <Block key={index} block={block} index={index + 1} />
              ))}
            </Prose>
          </div>
        </Container>
      </section>

      {/* ═══ Related product band ═══ */}
      <section className="gold-seam bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <p className="label text-accent-contrast/60">Related product</p>
              <h2 className="mt-5 font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                {product.name}
              </h2>
              <p className="mt-5 max-w-[52ch] text-[1.05rem] leading-[1.7] text-accent-contrast/80">
                {product.short}
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
              <ButtonLink href={productHrefs[product.slug]} variant="inverse">
                View {product.name}
              </ButtonLink>
              <a
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Enquiry about ${product.name}`)}`}
                className="text-[0.98rem] font-semibold text-accent-contrast underline decoration-1 underline-offset-4"
              >
                Enquire about {product.name}
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ More guides ═══ */}
      {related.length > 0 && (
        <section className="bg-background section-pad-sm">
          <Container width="wide">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <h2 className="max-w-[12ch] font-display text-[clamp(1.85rem,3.2vw,2.65rem)] leading-[1.05] font-medium tracking-[-0.022em] lg:col-span-4">
                More guides
              </h2>
              <ul className="flex flex-col lg:col-span-8">
                {related.map((item) => (
                  <li key={item.slug} className="border-t border-line last:border-b">
                    <Link
                      href={`${ROUTES.resources}/${item.slug}`}
                      className="group grid items-baseline gap-x-8 gap-y-2 py-6 transition-colors hover:bg-surface/40 lg:grid-cols-[7rem_1fr_auto]"
                    >
                      <span className="label text-gold/80">{item.category}</span>
                      <span className="font-display text-[clamp(1.25rem,2.2vw,1.75rem)] leading-tight tracking-[-0.02em]">
                        {item.title}
                      </span>
                      <span className="text-[0.85rem] text-foreground-faint">
                        {item.readingMinutes} min read
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-10">
              <ArrowLink href={ROUTES.resources}>All resources</ArrowLink>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}