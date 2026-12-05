import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, Container, StatusBadge } from "@/components/Page";
import { ProductStage } from "@/components/products/ProductStages";
import { ButtonLink } from "@/components/ui/Button";
import { BRAND, CONTACT, PRODUCTS, ROUTES } from "@/lib/brand";

export const metadata: Metadata = {
  title: { absolute: "Software Products for Ghanaian Organisations" },
  description:
    "Software products built by BloomCore Technologies: SchemeKnit for lesson planning, MaaCash for business operations, and TillProof for electrical retail.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: `Products — ${BRAND.name}`,
    url: "/products",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
    description:
      "Software products built by BloomCore Technologies: SchemeKnit for lesson planning, MaaCash for business operations, and TillProof for electrical retail.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Products — ${BRAND.name}`,
    description:
      "Software products built by BloomCore Technologies: SchemeKnit for lesson planning, MaaCash for business operations, and TillProof for electrical retail.",
    images: ["/og-image.png"],
  },
};

const hrefs: Record<string, string> = {
  schemeknit: ROUTES.productsSchemeKnit,
  maacash: ROUTES.productsMaacash,
  tillproof: ROUTES.productsTillProof,
};

const summaries: Record<string, { detail: string; capabilities: string[]; users: string }> = {
  schemeknit: {
    detail:
      "SchemeKnit takes the scheme of learning a teacher already works from and turns it into structured, indicator-focused lesson plans — reviewed, editable and exportable.",
    capabilities: [
      "Curriculum document upload and extraction",
      "Structured curriculum review",
      "Lesson-plan generation around indicators",
      "Saving and editing individual lessons",
      "Document exports",
      "Credit and package management",
    ],
    users: "Teachers and subject leads working from national curriculum schemes.",
  },
  maacash: {
    detail:
      "MaaCash supports organisations operating across several locations, combining staff administration, role-based access and financial operations in one platform.",
    capabilities: [
      "Multi-location business administration",
      "User and staff management",
      "Role-based access control",
      "Administrative oversight",
      "Mobile-money (MoMo) operations",
      "Susu collection workflows",
    ],
    users: "Organisations managing several branches with staff who need scoped access.",
  },
  tillproof: {
    detail:
      "TillProof is being developed for electrical retail businesses that need visibility over shops they do not stand in every day. It is not yet available.",
    capabilities: [
      "Inventory and stock tracking",
      "Multi-shop monitoring",
      "Branch-level stock visibility",
      "Product identification and search",
      "Audit trails for recorded actions",
      "Owner oversight across locations",
    ],
    users: "Owner-operators of electrical and electronics shops, including remote owners.",
  },
};

function Capabilities({ items, tone }: { items: string[]; tone: "dark" | "sand" }) {
  return (
    <ul className="mt-7 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
      {items.map((capability, i) => (
        <li key={capability} className="flex items-baseline gap-3">
          <span
            className={
              tone === "sand"
                ? "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-contrast/50"
                : "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold/60"
            }
            aria-hidden="true"
          />
          <span className={tone === "sand" ? "text-accent-contrast/80" : "text-foreground-subtle"}>
            <span className={tone === "sand" ? "text-accent-contrast/45" : "text-foreground-faint"}>
              {String(i + 1).padStart(2, "0")} ·{" "}
            </span>
            {capability}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function ProductsPage() {
  return (
    <>
      {/* ═══ Directory masthead — oversized type over a product shelf ═══ */}
      <section data-spotlight className="relative overflow-hidden bg-background pt-[128px] pb-12 lg:pt-[176px] lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(1000px_520px_at_26%_-10%,rgba(183,139,69,0.2),transparent_70%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 grain" />
        <Container width="wide">
          <div className="flex items-center gap-4">
            <p className="label text-gold">{"// Products"}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <p className="label text-foreground-faint">Three products · two available</p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <h1 className="max-w-[15ch] font-display text-[clamp(2.9rem,7vw,6.2rem)] leading-[0.94] font-medium tracking-[-0.032em] lg:col-span-7">
              Software built and <em className="display-accent">operated here.</em>
            </h1>
            <div className="lg:col-span-5">
              <p className="text-[clamp(1.15rem,1.8vw,1.5rem)] leading-[1.5] text-foreground-subtle">
                Each product answers one operating problem. Two are available today; one is in
                active development.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink href={ROUTES.contact}>Ask about a product</ButtonLink>
                <ArrowLink href={ROUTES.work}>See the work</ArrowLink>
              </div>
            </div>
          </div>

          {/* product index shelf — the discovery rail */}
          <ul className="mt-12 grid gap-px border-t border-line sm:grid-cols-3">
            {PRODUCTS.map((product, i) => (
              <li key={product.slug} className="border-b border-line sm:border-b-0">
                <Link
                  href={hrefs[product.slug]}
                  className="group flex h-full flex-col justify-between gap-6 px-1 py-7 transition-colors hover:bg-surface/40 sm:px-5"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-[1.35rem] leading-none text-gold/50">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="label text-foreground-faint">{product.category}</p>
                      <p className="mt-2 font-display text-[clamp(1.75rem,3vw,2.45rem)] leading-none tracking-[-0.022em]">
                        {product.name}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <StatusBadge
                      label={product.statusLabel}
                      tone={product.status === "live" ? "default" : "muted"}
                    />
                    <span
                      aria-hidden="true"
                      className="text-gold transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ═══ 01 SchemeKnit — full-bleed plate: stage right, spec rail left ═══ */}
      <section id="schemeknit" className="border-y border-line/70 bg-surface/25 py-14 lg:py-20">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4">
                <span className="font-display text-[3.2rem] leading-none text-gold/35">01</span>
                <div>
                  <p className="label text-foreground-faint">Education technology</p>
                  <div className="mt-2">
                    <StatusBadge label="Available" />
                  </div>
                </div>
              </div>
              <h2 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.96] font-medium tracking-[-0.03em]">
                SchemeKnit
              </h2>
              <p className="mt-5 max-w-[52ch] text-[1.08rem] leading-[1.7] text-foreground-subtle">
                {summaries.schemeknit.detail}
              </p>
              <p className="mt-5 text-[0.95rem] leading-6 text-foreground-faint">
                <span className="label text-gold">Built for:</span> {summaries.schemeknit.users}
              </p>
              <Capabilities items={summaries.schemeknit.capabilities} tone="dark" />
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <ButtonLink href={hrefs.schemeknit}>Product details</ButtonLink>
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Enquiry about SchemeKnit")}`}
                  className="link-quiet text-[0.95rem] font-semibold text-foreground"
                >
                  Enquire
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ProductStage product="schemeknit" />
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ 02 MaaCash — sand plate: stage left, capability matrix right ═══ */}
      <section id="maacash" className="gold-seam bg-accent py-14 text-accent-contrast lg:py-20">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <ProductStage product="maacash" />
            </div>
            <div className="order-1 lg:order-2 lg:col-span-5">
              <div className="flex items-center gap-4">
                <span className="font-display text-[3.2rem] leading-none text-accent-contrast/25">
                  02
                </span>
                <div>
                  <p className="label text-accent-contrast/60">Business operations</p>
                  <div className="mt-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-contrast px-3 py-1 text-[0.72rem] font-semibold text-accent">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent/70" />
                      Available
                    </span>
                  </div>
                </div>
              </div>
              <h2 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.96] font-medium tracking-[-0.03em]">
                MaaCash
              </h2>
              <p className="mt-5 max-w-[52ch] text-[1.08rem] leading-[1.7] text-accent-contrast/80">
                {summaries.maacash.detail}
              </p>
              <p className="mt-5 text-[0.95rem] leading-6 text-accent-contrast/70">
                <span className="label text-accent-contrast/60">Built for:</span>{" "}
                {summaries.maacash.users}
              </p>
              <Capabilities items={summaries.maacash.capabilities} tone="sand" />
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <ButtonLink href={hrefs.maacash} variant="inverse">
                  Product details
                </ButtonLink>
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Enquiry about MaaCash")}`}
                  className="text-[0.95rem] font-semibold text-accent-contrast underline decoration-1 underline-offset-4"
                >
                  Enquire
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ 03 TillProof — blueprint plate: wide stage above a spec bar ═══ */}
      <section id="tillproof" className="border-b border-line/70 bg-background py-14 lg:py-20">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ProductStage product="tillproof" />
            </div>
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4">
                <span className="font-display text-[3.2rem] leading-none text-gold/35">03</span>
                <div>
                  <p className="label text-foreground-faint">Retail technology</p>
                  <div className="mt-2">
                    <StatusBadge label="In development" tone="muted" />
                  </div>
                </div>
              </div>
              <h2 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.96] font-medium tracking-[-0.03em]">
                TillProof
              </h2>
              <p className="mt-5 max-w-[52ch] text-[1.08rem] leading-[1.7] text-foreground-subtle">
                {summaries.tillproof.detail}
              </p>
              <p className="mt-5 text-[0.95rem] leading-6 text-foreground-faint">
                <span className="label text-gold">Intended for:</span> {summaries.tillproof.users}
              </p>
              <Capabilities items={summaries.tillproof.capabilities} tone="dark" />
              <p className="mt-6 text-[0.85rem] leading-6 text-foreground-faint">
                Intended capability, not a released feature set.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <ButtonLink href={hrefs.tillproof} variant="outline">
                  Product details
                </ButtonLink>
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Enquiry about TillProof")}`}
                  className="link-quiet text-[0.95rem] font-semibold text-foreground"
                >
                  Enquire
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ Status legend — what the labels mean ═══ */}
      <section className="bg-surface/25 section-pad-sm">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="section-index">{"// Status"}</p>
              <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                What the labels mean.
              </h2>
              <p className="mt-5 max-w-[40ch] text-[1.02rem] leading-[1.7] text-foreground-subtle">
                A status label is a promise about evidence, not a marketing position.
              </p>
            </div>
            <dl className="lg:col-span-7">
              <div className="grid gap-3 border-t border-line py-6 sm:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)] sm:gap-10">
                <dt>
                  <StatusBadge label="Available" />
                </dt>
                <dd className="body-copy text-foreground-subtle">
                  The product is built and in use. Descriptions on this site reflect capabilities
                  present in the application.
                </dd>
              </div>
              <div className="grid gap-3 border-t border-line py-6 sm:grid-cols-[minmax(0,0.4fr)_minmax(0,1fr)] sm:gap-10">
                <dt>
                  <StatusBadge label="In development" tone="muted" />
                </dt>
                <dd className="body-copy text-foreground-subtle">
                  The product is being built. Capabilities described are the intended direction, not
                  verified production behaviour. We do not claim live deployments.
                </dd>
              </div>
              <p className="mt-4 text-[0.85rem] leading-6 text-foreground-faint">
                We do not publish customer names, revenue figures or usage statistics for any
                product.
              </p>
            </dl>
          </div>
        </Container>
      </section>

      {/* ═══ Closing — sand CTA ═══ */}
      <section className="gold-seam bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
            <h2 className="max-w-[16ch] font-display text-[clamp(2.15rem,4.4vw,3.6rem)] leading-[1.0] font-medium tracking-[-0.025em] lg:col-span-7">
              Need something outside the catalogue?
            </h2>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-[1.05rem] leading-[1.7] text-accent-contrast/80">
                We also build software to order. Tell us what the workflow needs to do and we will
                tell you whether it is a good fit.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink href={ROUTES.services} variant="inverse" size="lg">
                  View services
                </ButtonLink>
                <ButtonLink
                  href={ROUTES.contact}
                  variant="outline"
                  className="border-accent-contrast/35 text-accent-contrast hover:bg-accent-contrast/10"
                  size="lg"
                >
                  Contact us
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}