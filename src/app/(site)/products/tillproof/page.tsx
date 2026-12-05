import type { Metadata } from "next";
import { Container, StatusBadge } from "@/components/Page";
import { JsonLd } from "@/components/JsonLd";
import { ViewTracker } from "@/components/ViewTracker";
import { TillProofStage } from "@/components/products/ProductStages";
import { RelatedProducts } from "@/components/products/ProductBlocks";
import { BRAND, CONTACT, ROUTES } from "@/lib/brand";
import { breadcrumbSchema, faqSchema, HOME_CRUMB } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "TillProof — Retail Software for Electrical Shops" },
  description:
    "TillProof is in development: retail management for electrical shops, covering stock traceability, controlled pricing and owner oversight across locations.",
  alternates: { canonical: "/products/tillproof" },
  openGraph: {
    title: `TillProof — ${BRAND.name}`,
    url: "/products/tillproof",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
    description:
      "In development. Remote owner visibility, controlled pricing, cash accountability and traceable stock for electrical retailers.",
  },
  twitter: {
    card: "summary_large_image",
    title: `TillProof — ${BRAND.name}`,
    description:
      "In development. Remote owner visibility, controlled pricing, cash accountability and traceable stock for electrical retailers.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

const faqs = [
  {
    question: "Is TillProof available now?",
    answer:
      "No. TillProof is in development and there is no public application to open. No release date has been announced.",
  },
  {
    question: "Which businesses is TillProof intended for?",
    answer:
      "Electrical retailers, electronics shops and wholesalers that need stock, pricing and cash records to agree across more than one location.",
  },
  {
    question: "Are the features on this page live?",
    answer:
      "No. They describe the intended capability of the product, not a released feature set. The page will change when the application is available.",
  },
  {
    question: "Can I register interest?",
    answer:
      "Yes. Send an enquiry describing your shop, the number of locations and the stock problems you need to solve. We will reply when there is something concrete to share.",
  },
];

const intentions = [
  {
    title: "See the stock that is actually there",
    detail:
      "Products recorded once and tracked through receiving, transfer and sale, with quantity changes attributed to a person and a time.",
  },
  {
    title: "Control prices from one place",
    detail:
      "Price changes recorded rather than improvised at the till, so an owner can see who changed what and when.",
  },
  {
    title: "Make cash accountable",
    detail:
      "Cash handling recorded against the person responsible, giving a reconcilable trail at the end of a shift.",
  },
];

const intendedCapabilities = [
  "Inventory and stock tracking",
  "Multi-shop monitoring",
  "Branch-level stock visibility",
  "Product identification and search",
  "Audit trails for recorded actions",
  "Owner oversight across locations",
];

const audiences = [
  {
    role: "Owner-operators",
    detail:
      "Owners who run more than one shop and cannot see every shelf, price change and cash movement in person.",
  },
  {
    role: "Shop staff",
    detail:
      "People recording sales, transfers and stock movements who need one clear process rather than a notebook and a message thread.",
  },
  {
    role: "Electrical wholesalers",
    detail:
      "Businesses carrying high-value, individually identifiable stock across a store room and a shop floor.",
  },
];

export default function TillProofPage() {
  const breadcrumbs = [
    HOME_CRUMB,
    { name: "Products", href: ROUTES.products },
    { name: "TillProof", href: ROUTES.productsTillProof },
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd data={faqSchema(faqs)} />
      <ViewTracker event="product_page_view" params={{ product_name: "TillProof" }} />

      {/* ═══ Hero — construction blueprint: status first, drawing below ═══ */}
      <section className="relative overflow-hidden bg-background pt-[128px] pb-14 lg:pt-[168px] lg:pb-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgba(216,193,154,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(216,193,154,0.07)_1px,transparent_1px)] [background-size:44px_44px]"
        />
        <div aria-hidden="true" className="absolute inset-0 grain" />
        <Container width="wide">
          <nav aria-label="Breadcrumb" className="relative z-10 flex flex-wrap items-center gap-2">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.href} className="flex items-center gap-2">
                {i > 0 && (
                  <span aria-hidden="true" className="text-foreground-faint">
                    /
                  </span>
                )}
                <a
                  href={crumb.href}
                  className="mono text-[0.72rem] tracking-[0.18em] text-foreground-faint uppercase transition-colors hover:text-gold"
                >
                  {crumb.name}
                </a>
              </span>
            ))}
          </nav>

          <div className="relative z-10 mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-4">
                <p className="label text-gold">Retail technology</p>
                <StatusBadge label="In development" tone="muted" />
                <span className="mono text-[0.72rem] tracking-[0.18em] text-foreground-faint uppercase">
                  No release date announced
                </span>
              </div>
              <h1 className="mt-6 font-display text-[clamp(3.2rem,8vw,6.6rem)] leading-[0.9] font-medium tracking-[-0.035em]">
                TillProof
              </h1>
              <p className="mt-6 max-w-[54ch] text-[clamp(1.12rem,1.8vw,1.45rem)] leading-[1.5] text-foreground-subtle">
                Retail management for electrical shops. TillProof is being built to give owners
                visibility of stock, prices and cash across locations they cannot stand in every day.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Register interest in TillProof")}`}
                  className="inline-flex h-12 items-center rounded-[10px] bg-accent px-6 text-[0.95rem] font-semibold text-accent-contrast transition-colors hover:bg-accent-strong"
                >
                  Register interest
                </a>
                <a
                  href={ROUTES.products}
                  className="inline-flex h-12 items-center rounded-[10px] border border-line-strong px-6 text-[0.95rem] font-semibold text-foreground transition-colors hover:bg-surface-2"
                >
                  All products
                </a>
              </div>
            </div>

            {/* drawing sheet legend */}
            <dl className="lg:col-span-5">
              {[
                ["Status", "In development"],
                ["Category", "Retail technology"],
                ["Primary users", "Electrical retailers"],
                ["Platform", "Web application"],
              ].map(([term, value], i) => (
                <div
                  key={term}
                  className="flex items-baseline justify-between gap-6 border-t border-dashed border-line py-4 first:border-t-0"
                >
                  <dt className="mono text-[0.72rem] tracking-[0.2em] text-foreground-faint uppercase">
                    {String(i + 1).padStart(2, "0")} · {term}
                  </dt>
                  <dd className="text-[1.02rem] font-semibold text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* the interface concept, framed as a drawing */}
          <div className="relative z-10 mt-12">
            <div className="flex items-center gap-4">
              <p className="label text-gold">TillProof · Owner dashboard</p>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
              <p className="label text-foreground-faint">Interface concept</p>
            </div>
            <div className="mt-4">
              <TillProofStage />
            </div>
            <p className="mt-4 text-[0.85rem] leading-6 text-foreground-faint">
              A product in development. No shop, staff or stock records are real.
            </p>
          </div>
        </Container>
      </section>

      {/* ═══ The three gaps — problem band ═══ */}
      <section className="border-y border-line/70 bg-surface/25 section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="label text-gold">Not released. No date announced.</p>
              <h2 className="mt-6 max-w-[15ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                Three gaps on the shop floor.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-[62ch] text-[1.08rem] leading-[1.8] text-foreground-subtle">
                Electrical retailers carry high-value, individually identifiable stock. When records
                live in a notebook, an owner cannot see what left the shelf, at what price, or who
                handled the cash. TillProof is being built around those three gaps.
              </p>
            </div>
          </div>

          <ol className="mt-12 grid gap-px sm:grid-cols-3">
            {intentions.map((item, i) => (
              <li
                key={item.title}
                className="relative border-t-2 border-line px-1 pt-6 pb-2 lg:px-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-gold lg:left-5"
                />
                <p className="mono text-[0.72rem] tracking-[0.2em] text-gold">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-[1.18rem] leading-snug font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[0.96rem] leading-[1.7] text-foreground-subtle">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-[72ch] text-[0.92rem] leading-6 text-foreground-faint">
            These are intended capabilities, not a released feature set. The page will change when
            the application is available.
          </p>
        </Container>
      </section>

      {/* ═══ Intended capability — spec table ═══ */}
      <section className="gold-seam bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="label text-accent-contrast/60">Intended capability.</p>
              <h2 className="mt-6 max-w-[13ch] font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                What TillProof is being built to do.
              </h2>
              <p className="mt-5 max-w-[36ch] text-[1.02rem] leading-[1.7] text-accent-contrast/80">
                These are not released features.
              </p>
            </div>
            <dl className="lg:col-span-8">
              {intendedCapabilities.map((item, i) => (
                <div
                  key={item}
                  className="flex items-baseline gap-6 border-t border-accent-contrast/20 py-4"
                >
                  <dt className="mono text-[0.72rem] tracking-[0.18em] text-accent-contrast/55">
                    TP-{String(i + 1).padStart(2, "0")}
                  </dt>
                  <dd className="text-[1.08rem] font-medium text-accent-contrast">{item}</dd>
                </div>
              ))}
              <p className="mt-6 max-w-[72ch] text-[0.92rem] leading-6 text-accent-contrast/70">
                Intended capability is described at the level of process. A feature is only claimed
                as available when it is present in a released application.
              </p>
            </dl>
          </div>
        </Container>
      </section>

      {/* ═══ Who it is for — role plates ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-[12ch] font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
              Who it is for.
            </h2>
            <p className="max-w-[42ch] text-[1.02rem] leading-[1.65] text-foreground-subtle">
              The roles the intended product is designed around.
            </p>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-3">
            {audiences.map((item) => (
              <div
                key={item.role}
                className="rounded-[16px] border border-dashed border-gold/40 bg-surface/40 p-6"
              >
                <h3 className="text-[1.12rem] font-semibold text-foreground">{item.role}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-[1.7] text-foreground-subtle">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══ Questions ═══ */}
      <section className="border-y border-line/70 bg-surface/25 section-pad">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                Questions.
              </h2>
              <p className="mt-5 max-w-[32ch] text-[1.02rem] leading-[1.7] text-foreground-subtle">
                TillProof, answered plainly while it is still being built.
              </p>
            </div>
            <dl className="lg:col-span-8">
              {faqs.map((faq, i) => (
                <div key={faq.question} className="border-t border-line py-6">
                  <dt className="flex items-baseline gap-4">
                    <span className="mono text-[0.72rem] tracking-[0.2em] text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[1.15rem] leading-snug font-semibold text-foreground">
                      {faq.question}
                    </span>
                  </dt>
                  <dd className="mt-3 max-w-[62ch] text-[0.98rem] leading-[1.75] text-foreground-subtle">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ═══ Closing ═══ */}
      <section className="relative overflow-hidden bg-background section-pad">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(820px_420px_at_50%_120%,rgba(183,139,69,0.16),transparent_70%)]"
        />
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <h2 className="max-w-[16ch] font-display text-[clamp(2.35rem,5vw,4.15rem)] leading-[0.99] font-medium tracking-[-0.028em] lg:col-span-7">
              Built carefully, released when it is <em className="display-accent">ready.</em>
            </h2>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-[1.05rem] leading-[1.7] text-foreground-subtle">
                TillProof is not available for public use. We will publish the application here when
                it is ready, and we are not announcing a date before the work is complete.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Register interest in TillProof")}`}
                  className="inline-flex h-12 items-center rounded-[10px] bg-accent px-6 text-[0.95rem] font-semibold text-accent-contrast transition-colors hover:bg-accent-strong"
                >
                  Register interest
                </a>
                <a
                  href={ROUTES.products}
                  className="inline-flex h-12 items-center rounded-[10px] border border-line-strong px-6 text-[0.95rem] font-semibold text-foreground transition-colors hover:bg-surface-2"
                >
                  Two other products are available today
                </a>
              </div>
              <p className="mt-5 text-[0.92rem] text-foreground-faint">
                <a href={ROUTES.products} className="link-quiet">
                  Back to products
                </a>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <RelatedProducts slug="tillproof" />
    </>
  );
}