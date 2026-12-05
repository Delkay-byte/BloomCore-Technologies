import type { Metadata } from "next";
import {
  AudienceList,
  FaqList,
  LimitNote,
  MetaStrip,
  ProductBreadcrumbs,
  ProductClose,
  ProductHead,
  RelatedProducts,
  type ProductDetail,
} from "@/components/products/ProductBlocks";
import { MaaCashStage } from "@/components/products/ProductStages";
import { Container } from "@/components/Page";
import { BRAND, PRODUCT_LINKS, ROUTES } from "@/lib/brand";

export const metadata: Metadata = {
  title: { absolute: "MaaCash — Business Operations Software" },
  description:
    "MaaCash supports multi-location organisations with staff administration, role-based access, mobile-money operations and susu collection workflows.",
  alternates: { canonical: "/products/maacash" },
  openGraph: {
    title: `MaaCash — ${BRAND.name}`,
    url: "/products/maacash",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
    description:
      "Multi-location administration, staff and role management, mobile-money operations and susu collection workflows in one platform.",
  },
  twitter: {
    card: "summary_large_image",
    title: `MaaCash — ${BRAND.name}`,
    description:
      "Multi-location administration, staff and role management, mobile-money operations and susu collection workflows in one platform.",
    images: ["/og-image.png"],
  },
};

const detail: ProductDetail = {
  slug: "maacash",
  category: "Business Operations and Management Software",
  statusLabel: "Available",
  statusTone: "default",
  launch: {
    label: "Visit MaaCash",
    url: PRODUCT_LINKS.maacash,
  },
  lead: "One administration platform for organisations that run across more than one location and need staff, access and money records to agree with each other.",
  overview: [
    "A business with several locations accumulates separate records. Staff are managed in one place, collections in another, and oversight depends on someone compiling a report by hand at the end of the month.",
    "MaaCash brings those records into one platform with scoped access. Administrators configure the organisation and its locations; managers see their own branch; collectors see the customers assigned to them.",
    "The platform is available and in use. Mobile-money operations and susu collection workflows are part of the supported capability set, described here at the level of process rather than customer detail.",
  ],
  capabilities: [
    {
      title: "Multi-location administration",
      detail:
        "Locations are configured as distinct operational units under one organisation, each with its own staff and records.",
    },
    {
      title: "Staff and user management",
      detail:
        "Staff accounts are created, assigned to a location and kept current, so access matches who still works where.",
    },
    {
      title: "Role-based access control",
      detail:
        "Access follows the role rather than the individual request. Administrative, manager, collector and staff roles each see a defined scope.",
    },
    {
      title: "Administrative oversight",
      detail:
        "Head office retains a view across locations without relying on exported files or verbal reports.",
    },
    {
      title: "Mobile-money operations",
      detail:
        "Mobile-money transactions are recorded against the customer, the collector and the location that handled them.",
    },
    {
      title: "Susu collection workflows",
      detail:
        "Collection rounds, customer balances and payment records are tracked so that a collector's day can be reconciled.",
    },
  ],
  limits: [
    "We do not publish customer names, transaction volumes, collection totals or branch counts.",
    "MaaCash is not a bank or a licensed deposit-taking institution. It records and administers operations; it does not hold customer funds.",
    "We do not claim integration with a specific mobile-money provider beyond what is implemented and configured for a deployment.",
    "Feature availability depends on the deployment. This page describes the platform, not the configuration of any particular customer.",
  ],
  audience: [
    {
      role: "Owners and administrators",
      detail:
        "People responsible for the whole organisation who need a consistent view across locations and control over who can see what.",
    },
    {
      role: "Location managers",
      detail:
        "Managers accountable for one branch, its staff and its daily records, without access to unrelated locations.",
    },
    {
      role: "Collectors",
      detail:
        "Field staff who need their assigned customers and collection records in a form they can act on during the day.",
    },
    {
      role: "Operations staff",
      detail:
        "Staff who record mobile-money and collection activity and need those records to reconcile without duplicate entry.",
    },
  ],
  meta: [
    { term: "Status", detail: "Available" },
    { term: "Category", detail: "Business operations" },
    { term: "Primary users", detail: "Owners, managers, collectors" },
    { term: "Platform", detail: "Web application" },
  ],
  faqs: [
    {
      question: "Is MaaCash a bank or a mobile money provider?",
      answer:
        "No. MaaCash is an operations platform. It records and administers business activity; it is not a bank or a licensed deposit-taking institution and does not hold customer funds.",
    },
    {
      question: "Can MaaCash manage more than one location?",
      answer:
        "Yes. Locations are configured as distinct operational units under one organisation, each with its own staff and records. Managers see their own location rather than every branch.",
    },
    {
      question: "Does MaaCash connect to a specific mobile money provider?",
      answer:
        "Integration depends on the deployment. We do not claim a connection to a specific provider beyond what is implemented and configured for a particular organisation.",
    },
    {
      question: "Who can see which records?",
      answer:
        "Access follows the role. Administrative, manager, collector and operations roles each have a defined scope, so a collector does not see organisation-wide administration.",
    },
    {
      question: "Does MaaCash support susu collection?",
      answer:
        "Yes. Collection rounds, customer balances and payment records are part of the supported workflow set, so a collector's day can be reconciled against the customers assigned to them.",
    },
    {
      question: "How does an organisation get started?",
      answer:
        "Send a short description of your locations, roles and current process. We will tell you whether the platform fits, and what a deployment would involve.",
    },
  ],
};

export default function MaaCashPage() {
  return (
    <>
      <ProductHead detail={detail} />

      {/* ═══ Hero — operations console: title band over a full-width board ═══ */}
      <section className="relative overflow-hidden bg-background pt-[128px] lg:pt-[168px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(1000px_520px_at_50%_-10%,rgba(183,139,69,0.18),transparent_70%)]"
        />
        <Container width="wide">
          <ProductBreadcrumbs detail={detail} />
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
            <div className="lg:col-span-8">
              <p className="label text-gold">{detail.category}</p>
              <h1 className="mt-5 font-display text-[clamp(3.2rem,8vw,6.6rem)] leading-[0.9] font-medium tracking-[-0.035em]">
                MaaCash
              </h1>
              <p className="mt-6 max-w-[54ch] text-[clamp(1.12rem,1.8vw,1.45rem)] leading-[1.5] text-foreground-subtle">
                {detail.lead}
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:col-span-4">
              <a
                href={detail.launch?.url}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics="product_outbound_click"
                data-product="MaaCash"
                data-location="product_launch"
                data-destination="product_application"
                className="inline-flex h-12 items-center justify-center rounded-[10px] bg-accent px-6 text-[0.95rem] font-semibold text-accent-contrast transition-colors hover:bg-accent-strong"
              >
                {detail.launch?.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={`${ROUTES.contact}?subject=${encodeURIComponent("Enquiry about MaaCash")}`}
                className="inline-flex h-12 items-center justify-center rounded-[10px] border border-line-strong px-6 text-[0.95rem] font-semibold text-foreground transition-colors hover:bg-surface-2"
              >
                Talk to us first
              </a>
            </div>
          </div>

          <div className="mt-12">
            <MetaStrip items={detail.meta} />
          </div>
        </Container>

        {/* the operations board — the product's own environment */}
        <Container width="wide" className="mt-12 pb-14">
          <MaaCashStage />
        </Container>
      </section>

      {/* ═══ Overview — ledger rows ═══ */}
      <section className="border-y border-line/70 bg-surface/25 section-pad">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="max-w-[14ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
              One record set, scoped to the role reading it.
            </h2>
            <p className="max-w-[30ch] text-[1.02rem] leading-[1.65] text-foreground-faint lg:pt-2">
              Available and in use. Described here at the level of process rather than customer
              detail.
            </p>
          </div>
          <dl className="mt-12">
            {[
              { term: "The situation", body: detail.overview[0] },
              { term: "The platform", body: detail.overview[1] },
              { term: "The status", body: detail.overview[2] },
            ].map((row) => (
              <div
                key={row.term}
                className="grid gap-4 border-t border-line py-7 lg:grid-cols-[minmax(0,0.35fr)_minmax(0,1fr)] lg:gap-14"
              >
                <dt className="label text-gold">{row.term}</dt>
                <dd className="max-w-[68ch] text-[1.05rem] leading-[1.8] text-foreground-subtle">
                  {row.body}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ═══ Capabilities — console module grid ═══ */}
      <section className="gold-seam bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-[15ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
              What the platform does today.
            </h2>
            <p className="max-w-[40ch] text-[1.02rem] leading-[1.65] text-accent-contrast/80">
              Six capability areas, each scoped to a role inside the organisation.
            </p>
          </div>
          <div className="mt-12 grid gap-px border border-accent-contrast/15 bg-accent-contrast/10 sm:grid-cols-2 lg:grid-cols-3">
            {detail.capabilities.map((capability, i) => (
              <div key={capability.title} className="bg-accent p-6 lg:p-8">
                <p className="mono text-[0.72rem] tracking-[0.22em] text-accent-contrast/55">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-[1.18rem] leading-snug font-semibold text-accent-contrast">
                  {capability.title}
                </h3>
                <p className="mt-3 text-[0.96rem] leading-[1.7] text-accent-contrast/80">
                  {capability.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══ Audience — role rows ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <h2 className="max-w-[16ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
            Who uses it, and what they see.
          </h2>
          <div className="mt-10">
            <AudienceList items={detail.audience} variant="rows" />
          </div>
        </Container>
      </section>

      {/* ═══ Limits ═══ */}
      <section className="bg-surface/25 section-pad-sm">
        <Container width="wide">
          <LimitNote items={detail.limits} tone="sand" />
        </Container>
      </section>

      {/* ═══ FAQs — stacked, wide measure ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <h2 className="max-w-[12ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em] lg:col-span-4">
              Straight answers.
            </h2>
            <div className="lg:col-span-8">
              <FaqList items={detail.faqs} variant="stack" />
            </div>
          </div>
        </Container>
      </section>

      <ProductClose
        title="Put the records in one place."
        body="Send a short description of your locations, roles and current process, and we will tell you plainly whether MaaCash fits."
        actionLabel={detail.launch?.label ?? "Visit MaaCash"}
        actionHref={detail.launch?.url ?? PRODUCT_LINKS.maacash}
        secondaryLabel="Ask a question"
        secondaryHref={`${ROUTES.contact}?subject=${encodeURIComponent("Enquiry about MaaCash")}`}
      />

      <RelatedProducts slug="maacash" />
    </>
  );
}