import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/founder-portrait.jpg";
import { ParticleSculpt } from "@/components/ParticleSculpt";
import { ParticleWave } from "@/components/ParticleWave";
import { ProductStage } from "@/components/products/ProductStages";
import { QuickEnquiry } from "@/components/QuickEnquiry";
import { Reveal } from "@/components/Reveal";
import { ArrowLink, Container, Eyebrow } from "@/components/Page";
import { SectionHeader, Statement } from "@/components/editorial";
import { ButtonLink } from "@/components/ui/Button";
import { BRAND, CONTACT, ROUTES } from "@/lib/brand";
import { RESOURCES } from "@/lib/resources";

export const metadata: Metadata = {
  title: { absolute: `${BRAND.name} — Software Development in Ghana` },
  description:
    "BloomCore Technologies builds SchemeKnit, MaaCash and TillProof, plus custom software, web applications and data systems for Ghanaian organisations.",
  alternates: { canonical: "/" },
  openGraph: {
    title: `${BRAND.name} — Software Development in Ghana`,
    description:
      "Ghanaian software company building SchemeKnit, MaaCash and TillProof, plus custom software, web applications and data systems.",
    url: "/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — Software Development in Ghana`,
    description:
      "Ghanaian software company building SchemeKnit, MaaCash and TillProof, plus custom software, web applications and data systems.",
    images: ["/og-image.png"],
  },
};

const capabilities = [
  "Custom software",
  "Web applications",
  "Data science",
  "AI integration",
  "Process digitisation",
  "Systems and APIs",
  "Technology consulting",
];

const stages = [
  {
    name: "Listen",
    detail:
      "A conversation with the people doing the work. What happens today, including the workarounds, because the workaround is usually the real requirement.",
  },
  {
    name: "Scope",
    detail:
      "A written statement of what the first version will do, what it will not do, and what evidence will show it worked. You keep that document.",
  },
  {
    name: "Build",
    detail:
      "Small, reviewable changes. Progress is visible before the end, so a wrong direction is corrected early rather than defended.",
  },
  {
    name: "Release",
    detail:
      "The system is released, documented and demonstrated to the people who will use it. Maintenance terms are agreed in writing.",
  },
];

function StatusTag({ status }: { status: string }) {
  return status === "live" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[0.72rem] font-semibold text-gold-contrast">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold-contrast/70" />
      Available
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.72rem] font-semibold text-foreground-subtle ring-1 ring-inset ring-line-strong">
      In development
    </span>
  );
}

const PRODUCT_ORDER: Array<{
  slug: "schemeknit" | "maacash" | "tillproof";
  index: string;
  eyebrow: string;
  title: string;
  body: string;
  points: Array<{ label: string; detail: string }>;
  app?: string;
  env: "forest" | "sand" | "grid";
}> = [
  {
    slug: "schemeknit",
    index: "01",
    eyebrow: "Education technology",
    title: "SchemeKnit",
    body:
      "A teacher works from a scheme of learning. SchemeKnit turns that term document into structured, indicator-focused lesson plans that can be reviewed, edited and exported. Available today.",
    points: [
      {
        label: "Scheme → plans",
        detail: "Turn a term scheme into structured, indicator-focused lesson plans.",
      },
      {
        label: "Review & export",
        detail: "Review, edit and export plans ready for the classroom.",
      },
    ],
    app: "https://schemeknit.bloomcoretech.com/",
    env: "forest",
  },
  {
    slug: "maacash",
    index: "02",
    eyebrow: "Business operations",
    title: "MaaCash",
    body:
      "Multi-location administration, staff roles, mobile-money operations and susu collection workflows in one operational workspace. Available today.",
    points: [
      {
        label: "Multi-location",
        detail: "Administration across locations from one workspace.",
      },
      {
        label: "Money workflows",
        detail: "Mobile-money operations and susu collection, recorded.",
      },
    ],
    app: "https://maacash.bloomcoretech.com/",
    env: "sand",
  },
  {
    slug: "tillproof",
    index: "03",
    eyebrow: "Retail technology",
    title: "TillProof",
    body:
      "Retail oversight for electrical shops: remote owner visibility, controlled pricing, accountable cash handling and traceable stock. Not yet available.",
    points: [
      {
        label: "Owner visibility",
        detail: "Remote visibility across shops and tills.",
      },
      {
        label: "Accountable stock",
        detail: "Controlled pricing, accountable cash, traceable stock.",
      },
    ],
    env: "grid",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ═══════════════ HERO — Agent Wave composition ═══════════════
          Full-bleed cinematic stage (particle wave + sculptural particle
          formation), transparent floating nav above it, headline anchored to
          the bottom of the viewport, evidence strip on the very last line. */}
      <section
        data-cursor-zone="deep-forest"
        className="relative flex min-h-[100svh] flex-col overflow-hidden bg-background pt-[86px]"
      >
        {/* media stage */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <ParticleWave className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0">
            <ParticleSculpt className="h-full w-full" density={1.15} />
          </div>
          <div className="hero-veil absolute inset-0" />
          <div className="hero-fade absolute inset-x-0 bottom-0 h-[62%]" />
          <div className="absolute inset-0 grain" />
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-end">
          <Container width="wide" className="pb-8 sm:pb-10">
            {/* badge */}
            <div
              className="blur-rise inline-flex items-center gap-2.5 rounded-full border border-line-strong/50 bg-surface/60 px-3.5 py-1.5 backdrop-blur-md"
              style={{ animationDelay: "80ms" }}
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="label text-foreground-subtle">
                {BRAND.name} · Akatsi, Ghana
              </span>
            </div>

            {/* oversized display headline — two masked lines, gold serif accent */}
            <h1 className="display mt-6 max-w-[16ch]">
              <span className="blur-rise block" style={{ animationDelay: "180ms" }}>
                Technology
              </span>
              <span className="blur-rise block" style={{ animationDelay: "300ms" }}>
                that <em className="display-accent">works.</em>
              </span>
            </h1>

            <p
              className="blur-rise mt-6 max-w-[46ch] text-[clamp(1.02rem,1.35vw,1.22rem)] leading-[1.55] text-foreground-subtle"
              style={{ animationDelay: "440ms" }}
            >
              We build software products and deliver digital systems for Ghanaian businesses and
              institutions, designed for mobile money, WhatsApp-centred work and small operating
              teams.
            </p>

            <div
              className="blur-rise mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "560ms" }}
            >
              <ButtonLink href={ROUTES.work} size="lg" className="btn-shine">
                Explore our work
              </ButtonLink>
              <ButtonLink href={ROUTES.products} variant="ghost" size="lg" className="glass">
                View products
              </ButtonLink>
            </div>
          </Container>

          {/* evidence strip — the Agent Wave stats footer */}
          <div className="relative border-t border-line/70 bg-surface/55 backdrop-blur-md">
            <Container width="wide">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 py-5 sm:grid-cols-4">
                {[
                  { icon: "M4 6h16M4 12h16M4 18h10", label: "Products built", value: "3" },
                  { icon: "M5 13l4 4L19 7", label: "Available today", value: "2" },
                  { icon: "M12 4v4m0 8v4m8-8h-4M8 12H4", label: "In development", value: "1" },
                  { icon: "M7 3h10v18l-5-4-5 4z", label: "Registered", value: "2025" },
                ].map((stat, i) => (
                  <div
                    key={stat.label}
                    className="blur-rise flex items-center gap-3"
                    style={{ animationDelay: `${680 + i * 90}ms` }}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong/60 bg-surface/60">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path
                          d={stat.icon}
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-gold"
                        />
                      </svg>
                    </span>
                    <div>
                      <dt className="label text-foreground-subtle">{stat.label}</dt>
                      <dd className="font-display text-[1.35rem] leading-none text-foreground">
                        {stat.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Container>
          </div>
        </div>
      </section>

      {/* ═══════════════ Company introduction — asymmetric editorial ═══════════════ */}
      <section className="relative border-b border-line/70 bg-background section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Eyebrow>Who we are</Eyebrow>
              <Statement
                className="mt-8 max-w-[22ch]"
                text="A company with a long attention span, building for how work is actually done in Ghana."
              />
              <p className="mt-8 max-w-[52ch] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-[1.6] text-foreground-subtle">
                Each product answers one recurring operating problem, and each engagement is scoped
                to what a small team can support properly.
              </p>
            </div>
            {/* running index of facts — a column of hairline entries, not cards */}
            <dl className="lg:col-span-5">
              {[
                {
                  term: "Who we are",
                  body: "A Ghanaian software company, registered in 2025, building its own products and delivering systems for organisations.",
                },
                {
                  term: "What we build",
                  body: "SchemeKnit for lesson planning, MaaCash for multi-location operations, and TillProof for electrical retail.",
                },
                {
                  term: "Where we work",
                  body: "From Akatsi in the Volta Region, for schools, institutions and businesses operating across Ghana.",
                },
                {
                  term: "How to reach us",
                  body: "Email, a call or WhatsApp. We answer with a plain assessment of fit, not a sales sequence.",
                },
              ].map((item, i) => (
                <div
                  key={item.term}
                  className="grid grid-cols-[3.2rem_1fr] items-start gap-4 border-t border-line py-5 first:border-t-0 sm:grid-cols-[4.2rem_1fr]"
                >
                  <span className="font-display text-[1.6rem] leading-none text-gold/45">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <dt className="h3">{item.term}</dt>
                    <dd className="mt-1.5 text-[0.95rem] leading-6 text-foreground-subtle">
                      {item.body}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ═══════════════ Products — three full-bleed presentations ═══════════════ */}
      <section id="products" className="bg-background section-pad">
        <Container width="wide">
          <SectionHeader
            index="// Products"
            align="wide"
            title="Products, in use."
            lead="Status is stated exactly. A product is described as available only when it is running for real users."
          />
          <div className="mt-6">
            <ArrowLink href={ROUTES.products}>The product directory</ArrowLink>
          </div>
        </Container>

        {/* 01 SchemeKnit — full-bleed forest band, copy rail left, stage right */}
        <div className="mt-14 border-y border-line/70 bg-surface/25 py-12 lg:py-16">
          <Container width="wide">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-none text-gold/30">
                    01
                  </span>
                  <div>
                    <p className="label text-foreground-faint">Education technology</p>
                    <h3 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.2rem)] leading-none tracking-[-0.025em]">
                      SchemeKnit
                    </h3>
                  </div>
                </div>
                <p className="mt-6 max-w-[50ch] text-[1.05rem] leading-[1.7] text-foreground-subtle">
                  A teacher works from a scheme of learning. SchemeKnit turns that term document
                  into structured, indicator-focused lesson plans that can be reviewed, edited and
                  exported. Available today.
                </p>
                <dl className="mt-7 flex flex-col gap-px overflow-hidden rounded-[14px] border border-line/60">
                  {PRODUCT_ORDER[0].points.map((p) => (
                    <div key={p.label} className="grid gap-1 bg-surface-2/40 px-4 py-3">
                      <dt className="text-[0.95rem] font-semibold text-foreground">{p.label}</dt>
                      <dd className="text-[0.9rem] leading-6 text-foreground-subtle">{p.detail}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <ArrowLink href={ROUTES.productsSchemeKnit}>Product details</ArrowLink>
                  <a
                    href={PRODUCT_ORDER[0].app}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics="product_outbound_click"
                    data-product="SchemeKnit"
                    data-location="homepage_feature"
                    data-destination="product_application"
                    className="link-quiet text-[0.95rem] font-semibold text-foreground"
                  >
                    Open application
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <StatusTag status="live" />
                </div>
              </div>
              <div className="lg:col-span-7">
                <SchemeKnitBlock />
              </div>
            </div>
          </Container>
        </div>

        {/* 02 MaaCash — full-bleed sand band, flipped and set as an operations board */}
        <div className="gold-seam mt-0 bg-accent py-12 text-accent-contrast lg:py-16">
          <Container width="wide">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="order-2 lg:order-1 lg:col-span-7">
                <ProductStage product="maacash" />
              </div>
              <div className="order-1 lg:order-2 lg:col-span-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-none text-accent-contrast/25">
                    02
                  </span>
                  <div>
                    <p className="label text-accent-contrast/60">Business operations</p>
                    <h3 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.2rem)] leading-none tracking-[-0.025em]">
                      MaaCash
                    </h3>
                  </div>
                </div>
                <p className="mt-6 max-w-[50ch] text-[1.05rem] leading-[1.7] text-accent-contrast/80">
                  Multi-location administration, staff roles, mobile-money operations and susu
                  collection workflows in one operational workspace. Available today.
                </p>
                <dl className="mt-7 flex flex-col gap-px overflow-hidden rounded-[14px] border border-accent-contrast/15">
                  {PRODUCT_ORDER[1].points.map((p) => (
                    <div
                      key={p.label}
                      className="grid gap-1 bg-accent-contrast/[0.05] px-4 py-3"
                    >
                      <dt className="text-[0.95rem] font-semibold text-accent-contrast">
                        {p.label}
                      </dt>
                      <dd className="text-[0.9rem] leading-6 text-accent-contrast/75">
                        {p.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <ArrowLink
                    href={ROUTES.productsMaacash}
                    className="text-accent-contrast decoration-accent-contrast"
                  >
                    Product details
                  </ArrowLink>
                  <a
                    href={PRODUCT_ORDER[1].app}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics="product_outbound_click"
                    data-product="MaaCash"
                    data-location="homepage_feature"
                    data-destination="product_application"
                    className="text-[0.95rem] font-semibold text-accent-contrast underline decoration-1 underline-offset-4"
                  >
                    Open application
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-contrast px-3 py-1 text-[0.72rem] font-semibold text-accent">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent/70" />
                    Available
                  </span>
                </div>
              </div>
            </div>
          </Container>
        </div>

        {/* 03 TillProof — technical grid band, stage above a wide spec bar */}
        <div className="border-b border-line/70 bg-background py-12 lg:py-16">
          <Container width="wide">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <ProductStage product="tillproof" />
              </div>
              <div className="lg:col-span-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-[clamp(3.5rem,7vw,6.5rem)] leading-none text-gold/30">
                    03
                  </span>
                  <div>
                    <p className="label text-foreground-faint">Retail technology</p>
                    <h3 className="mt-2 font-display text-[clamp(2.1rem,4vw,3.2rem)] leading-none tracking-[-0.025em]">
                      TillProof
                    </h3>
                  </div>
                </div>
                <p className="mt-6 max-w-[50ch] text-[1.05rem] leading-[1.7] text-foreground-subtle">
                  Retail oversight for electrical shops: remote owner visibility, controlled
                  pricing, accountable cash handling and traceable stock. Not yet available.
                </p>
                <dl className="mt-7 flex flex-col gap-px overflow-hidden rounded-[14px] border border-line/60">
                  {PRODUCT_ORDER[2].points.map((p) => (
                    <div key={p.label} className="grid gap-1 bg-surface-2/40 px-4 py-3">
                      <dt className="text-[0.95rem] font-semibold text-foreground">{p.label}</dt>
                      <dd className="text-[0.9rem] leading-6 text-foreground-subtle">{p.detail}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <ArrowLink href={ROUTES.productsTillProof}>Product details</ArrowLink>
                  <StatusTag status="development" />
                </div>
              </div>
            </div>
            <p className="mt-10 max-w-3xl text-[0.8125rem] leading-5 text-foreground-faint">
              Product interfaces shown here are representative, built from documented capabilities.
              No customer, staff or financial records are displayed.
            </p>
          </Container>
        </div>
      </section>

      {/* ═══════════════ Engineering — AXON full-viewport composition ═══════════════ */}
      <section
        id="engineering"
        data-spotlight
        data-cursor-zone="forest-green"
        className="relative min-h-[100svh] overflow-hidden bg-forest-green"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <ParticleSculpt className="h-full w-full" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_50%,rgba(8,37,29,0)_30%,rgba(8,37,29,0.72)_100%)]" />
          <div className="absolute inset-0 grain" />
        </div>

        <div className="relative z-10 flex min-h-[100svh] flex-col justify-between py-14 lg:py-16">
          {/* brand layer + counter (AXON placement) */}
          <Container width="wide">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="mono text-[0.72rem] tracking-[0.24em] text-gold uppercase">
                  [engineering]
                </p>
                <p className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-none">
                  BloomCore build practice
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong bg-background/60 text-[0.85rem] font-semibold text-foreground">
                07
              </span>
            </div>

            {/* navigation chips (AXON tag row) */}
            <ul className="mt-6 flex max-w-[34rem] flex-wrap gap-1.5">
              <li>
                <span className="rounded-[6px] bg-foreground px-2.5 py-1.5 text-[0.72rem] font-semibold text-background">
                  All
                </span>
              </li>
              {capabilities.map((cap) => (
                <li key={cap}>
                  <span className="rounded-[6px] bg-surface-2/80 px-2.5 py-1.5 text-[0.72rem] text-foreground-subtle ring-1 ring-inset ring-line">
                    {cap}
                  </span>
                </li>
              ))}
            </ul>
          </Container>

          {/* layered information: stage cards left, technical column right */}
          <Container width="wide">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              {/* media / stage list */}
              <ol className="flex flex-col gap-px lg:col-span-5">
                {stages.map((stage, i) => (
                  <li
                    key={stage.name}
                    className="group border-t border-line/60 bg-background/35 px-1 py-4 backdrop-blur-sm transition-colors hover:bg-surface/40"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="mono text-[0.72rem] tracking-[0.18em] text-gold">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-[1.55rem] leading-none tracking-[-0.02em]">
                        {stage.name}
                      </h3>
                    </div>
                    <p className="mt-2 max-w-[46ch] text-[0.95rem] leading-[1.7] text-foreground-subtle">
                      {stage.detail}
                    </p>
                  </li>
                ))}
              </ol>

              {/* technical column (AXON text blocks) */}
              <div className="lg:col-span-6 lg:col-start-7">
                <div className="flex flex-col gap-8 bg-background/30 p-1 backdrop-blur-sm">
                  <div>
                    <p className="mono text-[0.72rem] tracking-[0.22em] text-gold uppercase">
                      [aims]
                    </p>
                    <p className="mt-3 max-w-[46ch] text-[1.02rem] leading-[1.75] text-foreground-subtle">
                      We take on work where a workflow does not fit anything already built, and
                      where the result has to keep running after handover.
                    </p>
                  </div>
                  <div>
                    <p className="mono text-[0.72rem] tracking-[0.22em] text-gold uppercase">
                      [exploring]
                    </p>
                    <ul className="mt-3 flex flex-col gap-1.5 text-[0.95rem] text-foreground-subtle">
                      {[
                        "Mobile-money and messaging-centred workflows",
                        "Small teams, maintained systems",
                        "Evidence before claims",
                        "Data models that survive handover",
                      ].map((line) => (
                        <li key={line} className="flex items-baseline gap-3">
                          <span aria-hidden="true" className="text-gold">
                            ·
                          </span>
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="mono text-[0.72rem] tracking-[0.22em] text-gold uppercase">
                      [connect]
                    </p>
                    <div className="mt-3 flex flex-col gap-1">
                      <ArrowLink href={ROUTES.services} className="text-[1.02rem]">
                        Services and engagement
                      </ArrowLink>
                      <ArrowLink href={ROUTES.work} className="text-[1.02rem]">
                        The work
                      </ArrowLink>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* ═══════════════ Evidence — sand statement band ═══════════════ */}
      <section data-cursor-zone="sand" className="gold-seam bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <p className="label text-accent-contrast/60">Evidence</p>
              <h2 className="mt-5 font-display text-[clamp(2.15rem,4.4vw,3.6rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                Two products available. One in development.
              </h2>
              <p className="mt-6 max-w-2xl text-[1.05rem] leading-7 text-accent-contrast/80">
                We do not publish client names, revenue figures, awards or testimonials we cannot
                evidence. What appears here is software BloomCore Technologies has built, described
                with its real status.
              </p>
              <div className="mt-7">
                <Link
                  href={ROUTES.work}
                  className="inline-flex items-center gap-3 text-[1.05rem] font-semibold text-accent-contrast underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  See the work <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <dl className="grid grid-cols-3 gap-3">
                {[
                  ["Products", "3"],
                  ["Available", "2"],
                  ["In build", "1"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-[14px] border border-accent-contrast/15 bg-accent-contrast/[0.06] px-5 py-4"
                  >
                    <dt className="label text-accent-contrast/60">{label}</dt>
                    <dd className="mt-2 font-display text-[clamp(1.55rem,2.6vw,2.15rem)] leading-none">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══════════════ Founder — full-bleed portrait band ═══════════════ */}
      <section className="relative overflow-hidden bg-background">
        <div className="grid lg:grid-cols-12">
          <div className="relative z-10 flex flex-col justify-center px-5 py-14 sm:px-8 lg:col-span-7 lg:py-24 lg:pl-[max(2.5rem,calc((100vw-1480px)/2+2.5rem))] lg:pr-16">
            <Eyebrow>Founder</Eyebrow>
            <h2 className="mt-7 max-w-[16ch] font-display text-[clamp(2.3rem,4.6vw,3.9rem)] leading-[1.02] font-medium tracking-[-0.028em]">
              Taught in a classroom before building for <em className="display-accent">one.</em>
            </h2>
            <p className="mt-6 max-w-[54ch] text-[clamp(1.02rem,1.4vw,1.18rem)] leading-[1.65] text-foreground-subtle">
              Saviour Amegayie is a data scientist, IT educator and software developer. Seven years
              of classroom teaching inform how the company approaches software for schools, and a
              grounding in data science shapes how it approaches evidence.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <ButtonLink href={ROUTES.founder} variant="outline">
                Founder profile
              </ButtonLink>
              <ArrowLink href={ROUTES.about}>About BloomCore</ArrowLink>
            </div>
          </div>
          <div className="relative min-h-[380px] lg:col-span-5 lg:min-h-[560px]">
            <Image
              src={portrait}
              alt="Saviour Amegayie, founder of BloomCore Technologies"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              loading="lazy"
              placeholder="blur"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,37,29,0.85),rgba(8,37,29,0.05)_45%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(8,37,29,0.6),transparent)] lg:hidden"
            />
            <p className="absolute bottom-5 left-5 label text-foreground-subtle">
              Founder · BloomCore Technologies
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════ Resources — editorial index ═══════════════ */}
      <section className="border-y border-line/70 bg-surface/25 section-pad">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Eyebrow>Resources</Eyebrow>
              <h2 className="mt-7 font-display text-[clamp(2.15rem,4.2vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                Practical guides from the work.
              </h2>
              <p className="mt-6 max-w-[38ch] text-[1.05rem] leading-[1.65] text-foreground-subtle">
                Plain explanations of the operating problems our products are built around. No
                gated downloads and no invented statistics.
              </p>
              <div className="mt-7">
                <ArrowLink href={ROUTES.resources}>All resources</ArrowLink>
              </div>
            </div>
            <ul className="flex flex-col lg:col-span-8">
              {RESOURCES.map((article, i) => (
                <li key={article.slug} className="border-t border-line/70 last:border-b">
                  <Link
                    href={`${ROUTES.resources}/${article.slug}`}
                    className="group grid items-baseline gap-x-6 gap-y-1 py-7 transition-colors hover:bg-surface/40 sm:grid-cols-[4.5rem_1fr_auto]"
                  >
                    <span className="font-display text-[2.1rem] leading-none text-gold/45">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="label text-foreground-faint">{article.category}</p>
                      <h3 className="mt-2 font-display text-[clamp(1.3rem,2.2vw,1.85rem)] leading-tight font-medium tracking-[-0.02em] text-foreground">
                        {article.title}
                      </h3>
                    </div>
                    <p className="text-[0.85rem] text-foreground-faint">
                      {article.readingMinutes} min read
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ═══════════════ Closing CTA — composed enquiry stage ═══════════════ */}
      <section data-spotlight className="relative overflow-hidden bg-background section-pad">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[520px] bg-[radial-gradient(900px_460px_at_50%_120%,rgba(183,139,69,0.18),transparent_70%)]"
        />
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Eyebrow>Start a project</Eyebrow>
              <h2 className="mt-7 font-display text-[clamp(2.4rem,5.5vw,4.6rem)] leading-[0.98] font-medium tracking-[-0.03em]">
                Start with the <em className="display-accent">problem.</em>
              </h2>
              <p className="mt-6 max-w-[42ch] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-[1.6] text-foreground-subtle">
                Describe the problem you are trying to solve. We will tell you plainly whether it is
                work we can take on, and what it would involve.
              </p>
              <div className="mt-8">
                <QuickEnquiry formType="homepage_quick_enquiry" sourcePage="/" />
              </div>
            </div>
            {/* contact rails — a single column of hairline rows, not cards */}
            <dl className="flex flex-col lg:col-span-5">
              {[
                {
                  term: "Email",
                  value: CONTACT.email,
                  href: `mailto:${CONTACT.email}`,
                  mono: false,
                },
                {
                  term: "Calls and WhatsApp",
                  value: CONTACT.phoneCallsWhatsapp,
                  href: `tel:${CONTACT.phoneCallsWhatsapp}`,
                  mono: true,
                },
                {
                  term: "Calls only",
                  value: CONTACT.phoneCallsOnly,
                  href: `tel:${CONTACT.phoneCallsOnly}`,
                  mono: true,
                },
                {
                  term: "Registered address",
                  value: CONTACT.address,
                  href: ROUTES.contact,
                  mono: false,
                },
              ].map((row) => (
                <div key={row.term} className="border-t border-line py-5 first:border-t-0">
                  <dt className="label text-foreground-faint">{row.term}</dt>
                  <dd className="mt-2">
                    <Link
                      href={row.href}
                      className={`block text-[1.15rem] font-semibold break-all text-foreground underline-offset-4 hover:underline ${
                        row.mono ? "mono tracking-[0.02em]" : ""
                      }`}
                    >
                      {row.value}
                    </Link>
                  </dd>
                </div>
              ))}
              <div className="border-t border-line pt-5">
                <ButtonLink href={ROUTES.contact} variant="outline">
                  All contact details
                </ButtonLink>
              </div>
            </dl>
          </div>
        </Container>
      </section>
    </>
  );
}

/* SchemeKnit presentation — layered lesson-plan documents (see ProductStages). */
function SchemeKnitBlock() {
  return (
    <Reveal>
      <ProductStage product="schemeknit" />
    </Reveal>
  );
}