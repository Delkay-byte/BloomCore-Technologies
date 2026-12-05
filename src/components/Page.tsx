import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { Crumb } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  width = "default",
}: {
  children: React.ReactNode;
  className?: string;
  width?: "default" | "narrow" | "wide";
}) {
  const widths = {
    narrow: "max-w-[820px]",
    default: "max-w-[1280px]",
    wide: "max-w-[1480px]",
  };

  return (
    <div className={cn("mx-auto w-full px-5 sm:px-6", widths[width], className)}>
      {children}
    </div>
  );
}

/** Section context — a mono micro-label with a burnished gold dot. */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="label flex items-center gap-2.5 text-foreground-faint">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
      {children}
    </p>
  );
}

/** Editorial section index — `// 02` style marker with a leading rule. */
export function SectionIndex({ children }: { children: React.ReactNode }) {
  return <p className="section-index">{children}</p>;
}

export function SectionHeading({
  title,
  lead,
  align = "left",
  className,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "right";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "right" && "ml-auto text-right", className)}>
      <h2 className="h2">{title}</h2>
      {lead && (
        <p className={cn("lead mt-5 max-w-2xl text-foreground-subtle", align === "right" && "ml-auto")}>
          {lead}
        </p>
      )}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
  breadcrumbs,
  headingClassName,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
  breadcrumbs?: ReadonlyArray<Crumb>;
  headingClassName?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-background pt-4 pb-4">
      {/* cinematic gold horizon + signal grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-[radial-gradient(820px_420px_at_50%_-10%,rgba(183,139,69,0.2),transparent_70%)]"
      />
      <div className="page-frame relative">
        <div className="elev-3d grain relative overflow-hidden rounded-[26px] px-5 py-12 sm:px-9 sm:py-14 lg:px-14 lg:py-20">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-8">
              {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
              <h1 className={cn("h1 max-w-[18ch]", eyebrow && "mt-5", headingClassName)}>{title}</h1>
            </div>
            {lead && (
              <div className="lg:col-span-4 lg:pb-2">
                <p className="lead max-w-xl text-foreground-subtle">{lead}</p>
              </div>
            )}
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}

export function Prose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5 text-[1.0625rem] leading-[1.75] text-foreground-subtle",
        "[&_h2]:mt-4 [&_h2]:font-display [&_h2]:text-[1.7rem] [&_h2]:leading-tight [&_h2]:font-medium [&_h2]:tracking-[-0.02em] [&_h2]:text-foreground",
        "[&_h3]:mt-2 [&_h3]:text-[1.2rem] [&_h3]:font-semibold [&_h3]:text-foreground",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_a]:text-foreground [&_a]:underline [&_a]:decoration-1 [&_a]:decoration-gold/60 [&_a]:underline-offset-4 [&_a]:hover:decoration-gold",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function DefinitionList({
  items,
}: {
  items: ReadonlyArray<{ term: string; detail: string }>;
}) {
  return (
    <dl className="flex flex-col gap-2">
      {items.map((item) => (
        <div
          key={item.term}
          className="grid gap-2 rounded-[var(--radius)] border border-line/60 bg-surface px-5 py-5 transition-colors hover:border-line-strong sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] sm:gap-8 sm:px-6"
        >
          <dt className="text-[1.05rem] font-semibold text-foreground">{item.term}</dt>
          <dd className="body-copy text-foreground-subtle">{item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 text-[1rem] font-semibold text-foreground underline-offset-4 hover:underline",
        className,
      )}
    >
      {children}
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
    </Link>
  );
}

export function StatusBadge({
  label,
  tone = "default",
}: {
  label: string;
  tone?: "default" | "invert" | "muted";
}) {
  const tones = {
    default: "bg-foreground text-background",
    invert: "bg-surface text-foreground",
    muted: "bg-transparent text-foreground-subtle ring-1 ring-inset ring-line-strong",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.72rem] leading-none font-semibold",
        tones[tone],
      )}
    >
      {tone === "default" && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />}
      {label}
    </span>
  );
}
