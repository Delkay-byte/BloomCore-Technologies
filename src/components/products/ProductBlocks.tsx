import { JsonLd } from "@/components/JsonLd";
import { ViewTracker } from "@/components/ViewTracker";
import { Container } from "@/components/Page";
import { cn } from "@/lib/utils";
import {
  breadcrumbSchema,
  faqSchema,
  HOME_CRUMB,
  softwareApplicationSchema,
  type Crumb,
} from "@/lib/seo";
import { PRODUCTS, ROUTES } from "@/lib/brand";

/**
 * Product page blocks — shared content pieces arranged by each product's own
 * page composition. The blocks carry the protected copy; the pages decide the
 * grid, order and art direction.
 */

export type ProductDetail = {
  slug: "schemeknit" | "maacash" | "tillproof";
  category: string;
  statusLabel: string;
  statusTone: "default" | "muted";
  lead: string;
  overview: string[];
  capabilities: ReadonlyArray<{ title: string; detail: string }>;
  limits: string[];
  audience: ReadonlyArray<{ role: string; detail: string }>;
  meta: ReadonlyArray<{ term: string; detail: string }>;
  faqs: ReadonlyArray<{ question: string; answer: string }>;
  launch?: { label: string; url: string };
};

export const productHrefs: Record<string, string> = {
  schemeknit: ROUTES.productsSchemeKnit,
  maacash: ROUTES.productsMaacash,
  tillproof: ROUTES.productsTillProof,
};

/** Structured data + view tracking every product page must keep. */
export function ProductHead({ detail }: { detail: ProductDetail }) {
  const product = PRODUCTS.find((item) => item.slug === detail.slug)!;
  const breadcrumbs: Crumb[] = [
    HOME_CRUMB,
    { name: "Products", href: ROUTES.products },
    { name: product.name, href: `/products/${detail.slug}` },
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />
      <JsonLd data={faqSchema(detail.faqs)} />
      <JsonLd
        data={softwareApplicationSchema({
          slug: detail.slug,
          name: product.name,
          description: detail.lead,
        })}
      />
      <ViewTracker event="product_page_view" params={{ product_name: product.name }} />
    </>
  );
}

export function ProductBreadcrumbs({ detail }: { detail: ProductDetail }) {
  const product = PRODUCTS.find((item) => item.slug === detail.slug)!;
  const items: Crumb[] = [
    HOME_CRUMB,
    { name: "Products", href: ROUTES.products },
    { name: product.name, href: `/products/${detail.slug}` },
  ];
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2">
      {items.map((crumb, i) => (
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
  );
}

/** Spec strip — the product's factual metadata as a horizontal band. */
export function MetaStrip({
  items,
  tone = "dark",
}: {
  items: ReadonlyArray<{ term: string; detail: string }>;
  tone?: "dark" | "sand" | "light";
}) {
  return (
    <dl
      className={cn(
        "grid gap-px sm:grid-cols-2 lg:grid-cols-4",
        tone === "sand" ? "text-accent-contrast" : "text-foreground",
      )}
    >
      {items.map((item) => (
        <div
          key={item.term}
          className={cn(
            "border-t px-1 py-4 lg:px-5",
            tone === "sand" ? "border-accent-contrast/20" : "border-line",
          )}
        >
          <dt
            className={cn(
              "label",
              tone === "sand" ? "text-accent-contrast/60" : "text-foreground-faint",
            )}
          >
            {item.term}
          </dt>
          <dd className="mt-2 text-[1.02rem] font-semibold">{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LimitNote({
  items,
  tone = "dark",
}: {
  items: ReadonlyArray<string>;
  tone?: "dark" | "sand";
}) {
  return (
    <div
      className={cn(
        "rounded-[16px] border p-6 sm:p-8",
        tone === "sand"
          ? "border-accent-contrast/20 bg-accent-contrast/[0.05]"
          : "border-gold/35 bg-gold/[0.06]",
      )}
    >
      <p className={cn("label", tone === "sand" ? "text-accent-contrast/60" : "text-gold")}>
        What this product does not claim
      </p>
      <ul className="mt-5 flex flex-col gap-3">
        {items.map((item, i) => (
          <li key={item} className="flex items-start gap-4">
            <span
              className={cn(
                "mono mt-1 text-[0.72rem] tracking-[0.18em]",
                tone === "sand" ? "text-accent-contrast/50" : "text-gold/80",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              className={cn(
                "text-[0.98rem] leading-[1.7]",
                tone === "sand" ? "text-accent-contrast/85" : "text-foreground-subtle",
              )}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AudienceList({
  items,
  variant = "cards",
}: {
  items: ReadonlyArray<{ role: string; detail: string }>;
  variant?: "cards" | "rows";
}) {
  if (variant === "rows") {
    return (
      <dl className="flex flex-col">
        {items.map((item, i) => (
          <div
            key={item.role}
            className="grid gap-3 border-t border-line py-6 sm:grid-cols-[minmax(0,0.6fr)_minmax(0,1fr)] sm:gap-10"
          >
            <dt className="flex items-baseline gap-4">
              <span className="mono text-[0.72rem] tracking-[0.2em] text-gold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-[1.15rem] font-semibold text-foreground">{item.role}</span>
            </dt>
            <dd className="body-copy text-foreground-subtle">{item.detail}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.role} className="elev-3d rounded-[16px] p-6">
          <h3 className="text-[1.12rem] font-semibold text-foreground">{item.role}</h3>
          <p className="mt-2.5 text-[0.95rem] leading-[1.7] text-foreground-subtle">{item.detail}</p>
        </div>
      ))}
    </div>
  );
}

export function FaqList({
  items,
  variant = "split",
}: {
  items: ReadonlyArray<{ question: string; answer: string }>;
  variant?: "split" | "stack";
}) {
  return (
    <div className={cn("grid gap-x-14", variant === "split" ? "sm:grid-cols-2" : "grid-cols-1")}>
      {items.map((faq, i) => (
        <div key={faq.question} className="border-t border-line py-6">
          <div className="flex items-baseline gap-4">
            <span className="mono text-[0.72rem] tracking-[0.2em] text-gold">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-[1.15rem] leading-snug font-semibold text-foreground">
              {faq.question}
            </h3>
          </div>
          <p className="mt-3 max-w-[62ch] pl-[calc(0.72rem+2.1rem)] text-[0.98rem] leading-[1.75] text-foreground-subtle">
            {faq.answer}
          </p>
        </div>
      ))}
    </div>
  );
}

/** Closing band shared by the product pages, with the enquiry route. */
export function ProductClose({
  title,
  body,
  actionLabel,
  actionHref,
  secondaryLabel,
  secondaryHref,
  tone = "dark",
}: {
  title: string;
  body: string;
  actionLabel: string;
  actionHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  tone?: "dark" | "sand";
}) {
  return (
    <section
      className={cn(
        tone === "sand" ? "bg-accent text-accent-contrast" : "bg-background",
        "section-pad",
      )}
    >
      <Container width="wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className="max-w-[16ch] font-display text-[clamp(2.15rem,4.4vw,3.6rem)] leading-[1.0] font-medium tracking-[-0.025em] lg:col-span-7">
            {title}
          </h2>
          <div className="lg:col-span-5">
            <p
              className={cn(
                "max-w-[46ch] text-[1.05rem] leading-[1.7]",
                tone === "sand" ? "text-accent-contrast/80" : "text-foreground-subtle",
              )}
            >
              {body}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={actionHref}
                target={actionHref.startsWith("http") ? "_blank" : undefined}
                rel={actionHref.startsWith("http") ? "noopener noreferrer" : undefined}
                data-analytics={actionHref.startsWith("http") ? "product_outbound_click" : undefined}
                className={cn(
                  "inline-flex h-12 items-center rounded-[10px] px-6 text-[0.95rem] font-semibold transition-colors",
                  tone === "sand"
                    ? "bg-accent-contrast text-accent hover:opacity-90"
                    : "bg-accent text-accent-contrast hover:bg-accent-strong",
                )}
              >
                {actionLabel}
                {actionHref.startsWith("http") && (
                  <span className="sr-only"> (opens in a new tab)</span>
                )}
              </a>
              <a
                href={secondaryHref}
                className={cn(
                  "inline-flex h-12 items-center rounded-[10px] border px-6 text-[0.95rem] font-semibold transition-colors",
                  tone === "sand"
                    ? "border-accent-contrast/35 text-accent-contrast hover:bg-accent-contrast/10"
                    : "border-line-strong text-foreground hover:bg-surface-2",
                )}
              >
                {secondaryLabel}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Related products rail. */
export function RelatedProducts({ slug }: { slug: string }) {
  const others = PRODUCTS.filter((product) => product.slug !== slug);
  return (
    <section className="border-t border-line/70 bg-surface/25 section-pad-sm">
      <Container width="wide">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <h2 className="max-w-[14ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] font-medium tracking-[-0.022em] lg:col-span-4">
            The other products.
          </h2>
          <ul className="grid gap-px lg:col-span-8 sm:grid-cols-2">
            {others.map((product, i) => (
              <li key={product.slug} className="border-t border-line">
                <a
                  href={productHrefs[product.slug]}
                  className="group flex h-full flex-col gap-3 py-6 transition-colors hover:bg-surface/40 lg:px-5"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="mono text-[0.72rem] tracking-[0.2em] text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="label text-foreground-faint">{product.category}</span>
                  </div>
                  <span className="font-display text-[1.75rem] leading-none tracking-[-0.02em]">
                    {product.name}
                  </span>
                  <span className="text-[0.95rem] leading-6 text-foreground-subtle">
                    {product.short}
                  </span>
                  <span className="mt-auto flex items-center gap-3 pt-2">
                    <span className="label text-gold">{product.statusLabel}</span>
                    <span
                      aria-hidden="true"
                      className="text-gold transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}