import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/Page";
import { ButtonLink } from "@/components/ui/Button";
import { BRAND, ROUTES } from "@/lib/brand";
import { RESOURCES } from "@/lib/resources";
import { breadcrumbSchema, HOME_CRUMB } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Resources — Practical Software and Operations Guides" },
  description:
    "Practical guides from BloomCore Technologies on lesson planning, mobile money recordkeeping and electrical shop stock control.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: `Resources — ${BRAND.name}`,
    url: "/resources",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
    description:
      "Practical guides on lesson planning, mobile money recordkeeping and electrical shop stock control.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Resources — ${BRAND.name}`,
    description:
      "Practical guides on lesson planning, mobile money recordkeeping and electrical shop stock control.",
    images: ["/og-image.png"],
  },
};

const breadcrumbs = [HOME_CRUMB, { name: "Resources", href: ROUTES.resources }];

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export default function ResourcesPage() {
  const [featured, ...rest] = RESOURCES;
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      {/* ═══ Masthead — the front page of a small journal ═══ */}
      <section className="relative overflow-hidden bg-background pt-[128px] pb-14 lg:pt-[176px] lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(1000px_520px_at_70%_-10%,rgba(183,139,69,0.18),transparent_70%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 grain" />
        <Container width="wide">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[0.82rem] text-foreground-faint">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.name} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  <Link
                    href={crumb.href}
                    className="underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {crumb.name}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-10 flex items-center gap-4">
            <p className="label text-gold">{"// Resources"}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <p className="label text-foreground-faint">
              {RESOURCES.length} published · no gated downloads
            </p>
          </div>

          <h1 className="mt-10 max-w-[17ch] font-display text-[clamp(2.9rem,7vw,6.2rem)] leading-[0.94] font-medium tracking-[-0.032em]">
            Practical guides from the <em className="display-accent">work.</em>
          </h1>

          <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:gap-16">
            <p className="text-[clamp(1.12rem,1.8vw,1.45rem)] leading-[1.5] text-foreground-subtle lg:col-span-7">
              These guides explain operating problems we build for: planning lessons from a scheme,
              keeping mobile money records that reconcile, and controlling stock in an electrical
              shop. They are written to be useful without a purchase.
            </p>
            <div className="lg:col-span-5">
              <p className="label text-foreground-faint">In this issue</p>
              <ul className="mt-4">
                {RESOURCES.map((article) => (
                  <li
                    key={article.slug}
                    className="flex items-baseline gap-3 border-t border-line py-2.5"
                  >
                    <span className="mono text-[0.72rem] tracking-[0.16em] text-gold">
                      {article.category}
                    </span>
                    <span className="ml-auto text-[0.85rem] text-foreground-faint">
                      {article.readingMinutes} min
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ Featured guide — the lead article of the issue ═══ */}
      <section className="border-y border-line/70 bg-surface/25 section-pad">
        <Container width="wide">
          <p className="label text-gold">Featured guide</p>
          <Link
            href={`${ROUTES.resources}/${featured.slug}`}
            className="group mt-6 grid gap-10 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="label text-foreground-faint">{featured.category}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />
                <span className="text-[0.85rem] text-foreground-faint">
                  {formatDate(featured.published)} · {featured.readingMinutes} min read
                </span>
              </div>
              <h2 className="mt-5 font-display text-[clamp(2.15rem,4.4vw,3.6rem)] leading-[1.0] font-medium tracking-[-0.025em] text-foreground">
                {featured.title}
              </h2>
              <p className="mt-5 max-w-[52ch] text-[1.08rem] leading-[1.7] text-foreground-subtle">
                {featured.description}
              </p>
              <span className="mt-7 inline-flex items-center gap-3 text-[1.02rem] font-semibold text-foreground">
                Read the guide
                <svg
                  width="17"
                  height="12"
                  viewBox="0 0 17 12"
                  fill="none"
                  aria-hidden="true"
                  className="text-gold transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path d="M1 6h14M10.5 1.5 15 6l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
            </div>

            {/* dossier panel — the guide's standing, in numbers */}
            <aside className="lg:col-span-4">
              <div className="elev-3d rounded-[18px] p-6">
                <p className="label text-foreground-faint">Dossier</p>
                <p className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] leading-none text-gold/45">
                  {String(featured.readingMinutes).padStart(2, "0")}
                </p>
                <p className="mt-2 label text-foreground-faint">Minute read</p>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-[0.95rem] leading-6 text-foreground-subtle">
                    Published {formatDate(featured.published)}
                  </p>
                  <p className="mt-1 text-[0.95rem] leading-6 text-foreground-subtle">
                    Written by {BRAND.name}
                  </p>
                </div>
              </div>
            </aside>
          </Link>
        </Container>
      </section>

      {/* ═══ Library — editorial index ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <div className="flex items-end justify-between gap-6">
            <h2 className="max-w-[14ch] font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
              The library.
            </h2>
            <p className="label text-foreground-faint">
              {rest.length} further {rest.length === 1 ? "guide" : "guides"}
            </p>
          </div>

          <ol className="mt-12">
            {rest.map((article, i) => (
              <li key={article.slug}>
                <Link
                  href={`${ROUTES.resources}/${article.slug}`}
                  className="group grid items-baseline gap-x-8 gap-y-2 border-t border-line py-8 last:border-b lg:grid-cols-12"
                >
                  <span className="font-display text-[2.1rem] leading-none text-gold/45 lg:col-span-1">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <div className="lg:col-span-3">
                    <p className="label text-gold/80">{article.category}</p>
                    <p className="mt-2 text-[0.85rem] text-foreground-faint">
                      {formatDate(article.published)}
                    </p>
                  </div>
                  <div className="lg:col-span-6">
                    <h3 className="font-display text-[clamp(1.45rem,2.6vw,2.15rem)] leading-tight font-medium tracking-[-0.02em] text-foreground">
                      {article.title}
                    </h3>
                    <p className="mt-3 max-w-[56ch] text-[0.98rem] leading-[1.65] text-foreground-subtle">
                      {article.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 lg:col-span-2 lg:justify-end">
                    <p className="text-[0.85rem] text-foreground-faint">
                      {article.readingMinutes} min read
                    </p>
                    <span
                      aria-hidden="true"
                      className="text-gold opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>

          <div className="gold-seam mt-12 grid gap-8 rounded-[24px] bg-accent p-8 text-accent-contrast sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <h2 className="font-display text-[clamp(2.15rem,4.4vw,3.4rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                Quality before volume.
              </h2>
              <p className="mt-5 max-w-2xl text-[1.05rem] leading-[1.7] text-accent-contrast/80">
                We publish when there is something specific to explain, not on a fixed schedule.
                Each guide is tied to a real product workflow and states its limits. Where a product
                is not released, the guide says so.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <ButtonLink href={ROUTES.products} variant="inverse">
                Explore the products
              </ButtonLink>
              <ButtonLink
                href={ROUTES.contact}
                variant="outline"
                className="!border-accent-contrast/40 !text-accent-contrast hover:!bg-accent-contrast/10"
              >
                Ask a question
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}