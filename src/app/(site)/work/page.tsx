import type { Metadata } from "next";
import { ArrowLink, Container, StatusBadge } from "@/components/Page";
import { HeroStage } from "@/components/stage/HeroStage";
import { ProductStage } from "@/components/products/ProductStages";
import { ButtonLink } from "@/components/ui/Button";
import { BRAND, CONTACT, PRODUCTS, ROUTES } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Software Products and Projects",
  description:
    "Software built by BloomCore Technologies: SchemeKnit, MaaCash and TillProof, with the operating problem each one addresses.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: `Work — ${BRAND.name}`,
    url: "/work",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
    description:
      "Software built by BloomCore Technologies: SchemeKnit, MaaCash and TillProof, with the operating problem each one addresses.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Work — ${BRAND.name}`,
    description:
      "Software built by BloomCore Technologies: SchemeKnit, MaaCash and TillProof, with the operating problem each one addresses.",
    images: ["/og-image.png"],
  },
};

const hrefs: Record<string, string> = {
  schemeknit: ROUTES.productsSchemeKnit,
  maacash: ROUTES.productsMaacash,
  tillproof: ROUTES.productsTillProof,
};

const detail: Record<
  string,
  { industry: string; problem: string; built: string; statusNote: string }
> = {
  schemeknit: {
    industry: "Education technology",
    problem:
      "Teachers hold a scheme of learning and separately produce weekly lesson plans. The repetition consumes planning time, and the plan can drift from the indicators the scheme sets out.",
    built:
      "A web platform that extracts the structure of an uploaded scheme, presents it for review, generates lesson plans around each indicator, and lets a teacher edit and export the result.",
    statusNote: "Available and in use by teachers.",
  },
  maacash: {
    industry: "Business operations",
    problem:
      "Organisations running several locations keep staff records, collection records and money records separately. Oversight depends on someone compiling figures by hand.",
    built:
      "A multi-location administration platform with scoped roles, staff management, mobile-money operations and susu collection workflows recorded against the person and location responsible.",
    statusNote: "Available and in use.",
  },
  tillproof: {
    industry: "Retail technology",
    problem:
      "Electrical retailers carry high-value, individually identifiable stock. When records live in a notebook, an owner cannot see what left the shelf, at what price, or who handled the cash.",
    built:
      "In development: stock traceability across shops, controlled price changes, recorded cash handling and an audit trail an owner can investigate.",
    statusNote: "In active development. Not released.",
  },
};

const principles = [
  {
    title: "No invented case studies",
    detail:
      "We do not publish client logos, testimonials or outcome figures we cannot evidence. What appears here is software BloomCore Technologies has built.",
  },
  {
    title: "Status stated plainly",
    detail:
      "A product is called available only when it is available. Anything in development is labelled as in development on every page that mentions it.",
  },
  {
    title: "Interfaces shown honestly",
    detail:
      "The interface representations on product pages are labelled as representations. They are not screenshots of customer environments.",
  },
];

export default function WorkPage() {
  return (
    <>
      {/* ═══ Contact-sheet masthead — media-led portfolio opening ═══ */}
      <section className="relative overflow-hidden bg-background pt-[128px] pb-0 lg:pt-[176px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(1000px_520px_at_24%_-10%,rgba(183,139,69,0.2),transparent_70%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 grain" />
        <Container width="wide">
          <div className="flex items-center gap-4">
            <p className="label text-gold">{"// Work"}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <p className="label text-foreground-faint">Portfolio · 2025 onward</p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <h1 className="max-w-[13ch] font-display text-[clamp(2.9rem,7vw,6.2rem)] leading-[0.94] font-medium tracking-[-0.032em] lg:col-span-7">
              Products built and <em className="display-accent">operated here.</em>
            </h1>
            <div className="lg:col-span-5">
              <p className="text-[clamp(1.12rem,1.8vw,1.45rem)] leading-[1.5] text-foreground-subtle">
                The portfolio is small on purpose. Each entry is software the company has built,
                described with the problem it addresses and its actual status.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink href={ROUTES.products}>Product directory</ButtonLink>
                <ArrowLink href={ROUTES.services}>Services</ArrowLink>
              </div>
            </div>
          </div>

          {/* stat strip on the fold */}
          <dl className="mt-12 grid grid-cols-3 border-t border-line">
            {[
              ["Products", "3"],
              ["Available", "2"],
              ["In build", "1"],
            ].map(([term, value]) => (
              <div key={term} className="border-r border-line px-1 py-6 last:border-r-0 lg:px-6">
                <dt className="label text-foreground-faint">{term}</dt>
                <dd className="mt-2 font-display text-[clamp(2.4rem,5vw,4rem)] leading-none text-foreground">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          {/* the live product stage — the portfolio's own media */}
          <figure className="mt-12 pb-14">
            <div className="h-[380px] sm:h-[440px] lg:h-[480px]">
              <HeroStage />
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center gap-3">
              <span className="label text-foreground-faint">
                Product stage · live interface · drag or use the arrows to change product
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
              <ArrowLink href={ROUTES.products} className="text-[0.92rem]">
                The product directory
              </ArrowLink>
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* ═══ Portfolio — three large media-led case plates ═══ */}
      <section className="bg-background">
        {PRODUCTS.map((product, index) => {
          const entry = detail[product.slug];
          const stage = product.slug as "schemeknit" | "maacash" | "tillproof";
          return (
            <article
              key={product.slug}
              className={`border-t border-line/70 ${
                index % 2 === 1 ? "bg-surface/25" : ""
              } section-pad-sm`}
            >
              <Container width="wide">
                {/* oversized project header */}
                <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-14">
                  <div className="lg:col-span-8">
                    <div className="flex items-center gap-4">
                      <span className="font-display text-[clamp(2.8rem,5vw,4.4rem)] leading-none text-gold/35">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="label text-foreground-faint">{entry.industry}</p>
                    </div>
                    <h2 className="mt-4 font-display text-[clamp(2.5rem,5.5vw,4.6rem)] leading-[0.94] font-medium tracking-[-0.03em]">
                      {product.name}
                    </h2>
                  </div>
                  <div className="lg:col-span-4">
                    <StatusBadge
                      label={product.statusLabel}
                      tone={product.status === "live" ? "default" : "muted"}
                    />
                    <p className="mt-4 text-[1.02rem] leading-[1.7] text-foreground-subtle">
                      {entry.statusNote}
                    </p>
                  </div>
                </div>

                {/* media + narrative — composition alternates per entry */}
                <div
                  className={`mt-10 grid items-start gap-10 lg:gap-14 ${
                    index === 1
                      ? "lg:grid-cols-1"
                      : index === 0
                        ? "lg:grid-cols-[1.15fr_0.85fr]"
                        : "lg:grid-cols-[0.85fr_1.15fr]"
                  }`}
                >
                  <div className={index === 2 ? "lg:order-2" : ""}>
                    <figure className="relative">
                      <ProductStage product={stage} />
                      <figcaption className="mt-3 flex items-center gap-3">
                        <span className="label text-foreground-faint">
                          {product.name} · representative interface
                        </span>
                        <span aria-hidden="true" className="h-px flex-1 bg-line" />
                        <ArrowLink href={hrefs[product.slug]} className="text-[0.92rem]">
                          Read the product page
                        </ArrowLink>
                      </figcaption>
                    </figure>
                  </div>

                  <dl
                    className={
                      index === 1
                        ? "grid gap-8 lg:grid-cols-2 lg:gap-14"
                        : "flex flex-col gap-8"
                    }
                  >
                    <div className="border-t border-line pt-4">
                      <dt className="label text-gold">The problem</dt>
                      <dd className="mt-3 max-w-[58ch] text-[1.02rem] leading-[1.75] text-foreground-subtle">
                        {entry.problem}
                      </dd>
                    </div>
                    <div className="border-t border-line pt-4">
                      <dt className="label text-gold">What was built</dt>
                      <dd className="mt-3 max-w-[58ch] text-[1.02rem] leading-[1.75] text-foreground-subtle">
                        {entry.built}
                      </dd>
                    </div>
                    <div>
                      <ArrowLink href={hrefs[product.slug]}>Read the product page</ArrowLink>
                    </div>
                  </dl>
                </div>
              </Container>
            </article>
          );
        })}
      </section>

      {/* ═══ Built to be maintained — sand rail ═══ */}
      <section className="gold-seam bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="max-w-[15ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                Built to be maintained after handover
              </h2>
              <p className="mt-6 max-w-[42ch] text-[1.05rem] leading-[1.7] text-accent-contrast/80">
                Each product is written as a maintained system rather than a demonstration: changes
                reviewed before merge, staged before release, and verified after.
              </p>
            </div>
            <dl className="grid gap-8 lg:col-span-7 sm:grid-cols-3">
              {[
                {
                  title: "Recorded decisions",
                  detail: "Commit messages and short specifications record what changed and why.",
                },
                {
                  title: "Small releases",
                  detail:
                    "Changes stay small enough to review and reverse without a rebuild.",
                },
                {
                  title: "Verified after release",
                  detail:
                    "Money, stock and personal data receive specific checks before and after deployment.",
                },
              ].map((item, i) => (
                <div key={item.title} className="border-t border-accent-contrast/25 pt-5">
                  <dt className="mono text-[0.72rem] tracking-[0.2em] text-accent-contrast/60">
                    0{i + 1}
                  </dt>
                  <dd>
                    <p className="mt-3 text-[1.12rem] font-semibold text-accent-contrast">
                      {item.title}
                    </p>
                    <p className="mt-2 text-[0.95rem] leading-[1.7] text-accent-contrast/80">
                      {item.detail}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ═══ Principles — editorial rows ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="section-index">{"// Principles"}</p>
              <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                Why the portfolio looks the way it does.
              </h2>
            </div>
          </div>
          <dl className="mt-12">
            {principles.map((item, i) => (
              <div
                key={item.title}
                className="grid gap-3 border-t border-line py-7 last:border-b lg:grid-cols-12 lg:gap-10"
              >
                <dt className="flex items-baseline gap-4 lg:col-span-5">
                  <span className="mono text-[0.72rem] tracking-[0.2em] text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-[clamp(1.45rem,2.4vw,1.95rem)] leading-tight tracking-[-0.02em]">
                    {item.title}
                  </span>
                </dt>
                <dd className="max-w-[62ch] text-[1.02rem] leading-[1.75] text-foreground-subtle lg:col-span-7">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ═══ Closing CTA ═══ */}
      <section className="gold-seam bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-8">
              <h2 className="font-display text-[clamp(2.15rem,4.6vw,3.6rem)] leading-[1.0] font-medium tracking-[-0.028em]">
                A problem close to one of these?
              </h2>
              <p className="mt-5 max-w-2xl text-[1.05rem] leading-[1.7] text-accent-contrast/80">
                Tell us how your organisation handles it today. We will say whether the work is a
                fit.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <ButtonLink
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Project enquiry — BloomCore Technologies")}`}
                variant="inverse"
                size="lg"
              >
                Email BloomCore Technologies
              </ButtonLink>
              <ButtonLink
                href={ROUTES.contact}
                variant="outline"
                size="lg"
                className="!border-accent-contrast/40 !text-accent-contrast hover:!bg-accent-contrast/10"
              >
                Contact details
              </ButtonLink>
            </div>
          </div>
          <div className="mt-8">
            <ArrowLink href={ROUTES.founder} className="text-accent-contrast">
              Who leads the company
            </ArrowLink>
          </div>
        </Container>
      </section>
    </>
  );
}