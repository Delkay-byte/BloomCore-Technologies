import { cn } from "@/lib/utils";
import { WordReveal } from "@/components/WordReveal";

/**
 * Editorial composition primitives — "Forest Signal".
 *
 * These are structural building blocks (not a single template) so each page
 * can be composed with its own rhythm: oversized section headers, cinematic
 * statements, product interface frames, alternating showcase rows, bento
 * capability grids and process rails. Content is passed in; nothing here
 * invents copy.
 */

/* Oversized numbered section header — editorial masthead for a section. */
export function SectionHeader({
  index,
  title,
  lead,
  align = "left",
  tone = "dark",
  className,
}: {
  index?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "right" | "wide";
  tone?: "dark" | "light" | "sand";
  className?: string;
}) {
  const titleTone =
    tone === "sand" ? "text-accent-contrast" : tone === "light" ? "text-foreground" : "text-foreground";
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "right" && "items-end text-right",
        align === "wide" ? "lg:flex-row lg:items-end lg:justify-between" : "max-w-3xl",
        className,
      )}
    >
      <div className={align === "wide" ? "max-w-2xl" : ""}>
        {index && (
          <p
            className={cn(
              "section-index",
              tone === "sand" ? "text-accent-contrast/70" : "text-gold",
            )}
          >
            {index}
          </p>
        )}
        <h2
          className={cn(
            "mt-5 font-display text-[clamp(2.15rem,5vw,4.25rem)] leading-[0.98] font-medium tracking-[-0.025em] text-balance",
            titleTone,
          )}
        >
          {title}
        </h2>
      </div>
      {lead && (
        <p
          className={cn(
            "max-w-[46ch] text-[clamp(1.02rem,1.5vw,1.28rem)] leading-[1.55] tracking-[-0.01em]",
            align === "right" && "ml-auto",
            tone === "sand" ? "text-accent-contrast/80" : "text-foreground-subtle",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

/* Cinematic statement — an oversized sentence the reader scrolls through. */
export function Statement({
  text,
  tone = "dark",
  className,
}: {
  text: string;
  tone?: "dark" | "sand";
  className?: string;
}) {
  return (
    <WordReveal
      text={text}
      className={cn(
        "font-display max-w-[20ch] text-[clamp(2rem,5.2vw,4.6rem)] leading-[1.02] font-medium tracking-[-0.028em]",
        tone === "sand" ? "text-accent-contrast" : "text-foreground",
        className,
      )}
    />
  );
}

/*
 * Product interface frame — a presentation chassis for a representative
 * product UI (a window bar + a body). Children render the actual interface.
 * Never implies real customer data.
 */
export function InterfaceFrame({
  title,
  meta,
  children,
  tone = "dark",
  className,
}: {
  title: string;
  meta?: React.ReactNode;
  children: React.ReactNode;
  tone?: "dark" | "sand" | "light";
  className?: string;
}) {
  const shell =
    tone === "sand"
      ? "border-accent-contrast/15 bg-accent-contrast/5"
      : tone === "light"
        ? "border-line bg-surface"
        : "border-line-strong/60 bg-surface-2";
  const bar =
    tone === "sand"
      ? "border-accent-contrast/12 bg-accent-contrast/5"
      : tone === "light"
        ? "border-line bg-surface-2"
        : "border-line-strong/50 bg-surface-3/50";
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[18px] border shadow-[0_40px_80px_-40px_rgba(2,12,9,0.8)]",
        shell,
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 border-b px-4 py-2.5",
          bar,
        )}
      >
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-current opacity-25" />
          <span className="h-2.5 w-2.5 rounded-full bg-current opacity-25" />
          <span className="h-2.5 w-2.5 rounded-full bg-current opacity-25" />
        </span>
        <span className="label truncate opacity-70">{title}</span>
        {meta && <span className="ml-auto shrink-0 text-[0.72rem] opacity-60">{meta}</span>}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

/*
 * Alternating showcase row — a large product/service feature with a
 * numbered identifier, copy on one side and a media/interface slot on the
 * other. `reverse` flips the composition; `tone` switches the environment.
 */
export function ShowcaseRow({
  index,
  eyebrow,
  title,
  body,
  points,
  actions,
  media,
  reverse = false,
  tone = "dark",
  id,
}: {
  index: string;
  eyebrow?: string;
  title: React.ReactNode;
  body: React.ReactNode;
  points?: ReadonlyArray<{ label: string; detail: string }>;
  actions?: React.ReactNode;
  media: React.ReactNode;
  reverse?: boolean;
  tone?: "dark" | "sand" | "light";
  id?: string;
}) {
  const isSand = tone === "sand";
  return (
    <div
      id={id}
      className={cn(
        "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
        reverse && "lg:[&>*:first-child]:order-2",
      )}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-4">
          <span
            className={cn(
              "font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-none font-medium",
              isSand ? "text-accent-contrast/25" : "text-gold/35",
            )}
          >
            {index}
          </span>
          {eyebrow && (
            <span className={cn("label", isSand ? "text-accent-contrast/60" : "text-foreground-faint")}>
              {eyebrow}
            </span>
          )}
        </div>
        <h3
          className={cn(
            "mt-4 font-display text-[clamp(1.9rem,3.6vw,3.15rem)] leading-[1.02] font-medium tracking-[-0.024em]",
            isSand ? "text-accent-contrast" : "text-foreground",
          )}
        >
          {title}
        </h3>
        <div
          className={cn(
            "mt-5 max-w-[52ch] text-[1.0325rem] leading-[1.7]",
            isSand ? "text-accent-contrast/80" : "text-foreground-subtle",
          )}
        >
          {body}
        </div>
        {points && points.length > 0 && (
          <dl className="mt-7 flex flex-col gap-px overflow-hidden rounded-[14px] border border-line/60">
            {points.map((p) => (
              <div
                key={p.label}
                className={cn(
                  "grid gap-1 border-t border-line/50 px-4 py-3 first:border-t-0 sm:grid-cols-[minmax(0,0.5fr)_minmax(0,1fr)] sm:gap-6",
                  isSand ? "bg-accent-contrast/[0.04]" : "bg-surface-2/40",
                )}
              >
                <dt className={cn("text-[0.95rem] font-semibold", isSand ? "text-accent-contrast" : "text-foreground")}>
                  {p.label}
                </dt>
                <dd className={cn("text-[0.9rem] leading-6", isSand ? "text-accent-contrast/75" : "text-foreground-subtle")}>
                  {p.detail}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {actions && <div className="mt-7 flex flex-wrap items-center gap-5">{actions}</div>}
      </div>
      <div className="min-w-0">{media}</div>
    </div>
  );
}

/* Process rail — numbered stages on a hairline, editorial not carded. */
export function ProcessRail({
  steps,
  tone = "dark",
}: {
  steps: ReadonlyArray<{ name: string; detail: string }>;
  tone?: "dark" | "sand";
}) {
  return (
    <ol className="relative flex flex-col gap-px">
      <span
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-[19px] w-px bg-gradient-to-b from-gold/50 via-line to-transparent sm:left-[27px]"
      />
      {steps.map((step, i) => (
        <li key={step.name} className="relative flex gap-5 py-6 sm:gap-8">
          <span
            className={cn(
              "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-[0.82rem] font-bold sm:h-14 sm:w-14 sm:text-[1rem]",
              tone === "sand"
                ? "border-accent-contrast/20 bg-accent text-accent-contrast"
                : "border-line-strong bg-surface-2 text-gold",
            )}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="pt-1">
            <h3
              className={cn(
                "font-display text-[clamp(1.35rem,2.3vw,1.95rem)] leading-tight font-medium tracking-[-0.02em]",
                tone === "sand" ? "text-accent-contrast" : "text-foreground",
              )}
            >
              {step.name}
            </h3>
            <p
              className={cn(
                "mt-2 max-w-[62ch] text-[1rem] leading-[1.7]",
                tone === "sand" ? "text-accent-contrast/80" : "text-foreground-subtle",
              )}
            >
              {step.detail}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/* A quiet stat / fact chip used in editorial fact bars. */
export function FactChip({
  label,
  value,
  tone = "dark",
}: {
  label: string;
  value: React.ReactNode;
  tone?: "dark" | "sand";
}) {
  return (
    <div
      className={cn(
        "rounded-[14px] border px-5 py-4",
        tone === "sand"
          ? "border-accent-contrast/15 bg-accent-contrast/[0.06]"
          : "border-line-strong/50 bg-surface-2/50",
      )}
    >
      <p className={cn("label", tone === "sand" ? "text-accent-contrast/60" : "text-foreground-faint")}>
        {label}
      </p>
      <p
        className={cn(
          "mt-2 font-display text-[clamp(1.55rem,2.6vw,2.15rem)] leading-none font-medium",
          tone === "sand" ? "text-accent-contrast" : "text-foreground",
        )}
      >
        {value}
      </p>
    </div>
  );
}