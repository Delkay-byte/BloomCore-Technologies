import type { Metadata } from "next";
import { ArrowLink, Container, Eyebrow } from "@/components/Page";
import { SectionHeader, Statement } from "@/components/editorial";
import { ButtonLink } from "@/components/ui/Button";
import { BRAND, ROUTES } from "@/lib/brand";

export const metadata: Metadata = {
  title: { absolute: "About BloomCore Technologies" },
  description:
    "What BloomCore Technologies is, why it exists, and how it approaches software engineering, product development and problem solving in Ghana.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About — ${BRAND.name}`,
    url: "/about",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
    description:
      "A Ghanaian software company building its own products and delivering custom systems for organisations.",
  },
  twitter: {
    card: "summary_large_image",
    title: `About — ${BRAND.name}`,
    description:
      "A Ghanaian software company building its own products and delivering custom systems for organisations.",
    images: ["/og-image.png"],
  },
};

const values = [
  {
    name: "Honesty",
    detail:
      "We describe products by what they actually do. A missed date reported early is professional; a hidden one is not.",
  },
  {
    name: "Practicality",
    detail:
      "We favour the working solution over the elegant one, and build for mobile money, WhatsApp and intermittent connectivity rather than for other markets.",
  },
  {
    name: "Craft",
    detail:
      "Code another person can maintain, documents another person can act on, and support replies that resolve the problem.",
  },
  {
    name: "Stewardship",
    detail:
      "Money, data, equipment and time belong to the company and, through it, to the people it serves.",
  },
  {
    name: "Respect",
    detail:
      "We do not take advantage of anyone's lack of technical knowledge, in language, pricing or negotiation.",
  },
  {
    name: "Learning",
    detail:
      "We assume we are wrong about what we have not tested, and we change our minds when evidence asks us to.",
  },
];

const engineering = [
  {
    name: "Problem note",
    detail:
      "Work begins with a short written statement of the problem, who it affects, and why it matters now.",
  },
  {
    name: "Scoped specification",
    detail:
      "The note becomes a spec: what will change, what will not, and how we will know it worked.",
  },
  {
    name: "Build and review",
    detail:
      "Small changes on a feature branch, reviewed before merge, with commit messages that record what changed and why.",
  },
  {
    name: "Staged release",
    detail:
      "Changes reach a staging environment first, with particular attention to anything touching money, orders or personal data.",
  },
  {
    name: "Verification",
    detail:
      "After release, someone confirms the change behaves as intended and that nothing adjacent broke.",
  },
];

const industries = [
  {
    sector: "Education",
    body: "Curriculum-aligned planning tools for teachers, and reporting built from school performance data.",
  },
  {
    sector: "Business operations",
    body: "Multi-location administration, staff roles, mobile-money records and savings collection workflows.",
  },
  {
    sector: "Retail",
    body: "Stock visibility, controlled pricing and cash accountability for shops operating across locations.",
  },
  {
    sector: "Small enterprises",
    body: "Custom tools for workflows that do not fit general-purpose products, built to be maintained.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ═══ Masthead — editorial front page, not a hero card ═══ */}
      <section data-cursor-zone="paper" className="relative overflow-hidden border-b border-line/70 bg-background pt-[128px] pb-14 lg:pt-[176px] lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(1000px_520px_at_72%_-10%,rgba(183,139,69,0.2),transparent_70%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 grain" />
        <Container width="wide">
          <div className="flex items-center gap-4">
            <p className="label text-gold">{"// About"}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <p className="label text-foreground-faint">BloomCore Technologies · Ghana</p>
          </div>

          <h1 className="mt-10 max-w-[16ch] font-display text-[clamp(2.9rem,7vw,6.2rem)] leading-[0.94] font-medium tracking-[-0.032em]">
            Built in Ghana, for how work <em className="display-accent">happens here.</em>
          </h1>

          <div className="mt-12 grid gap-10 border-t border-line pt-8 lg:grid-cols-12 lg:gap-16">
            <p className="text-[clamp(1.15rem,1.9vw,1.6rem)] leading-[1.45] tracking-[-0.012em] lg:col-span-7">
              BloomCore Technologies develops its own software products and delivers digital
              technology solutions to businesses and institutions. The company is deliberately
              small, deliberately focused, and honest about what it has and has not built.
            </p>
            <div className="flex flex-col justify-end gap-3 lg:col-span-5">
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={ROUTES.products}>See the products</ButtonLink>
                <ButtonLink href={ROUTES.contact} variant="outline">
                  Contact the company
                </ButtonLink>
              </div>
              <p className="mono text-[0.72rem] tracking-[0.18em] text-foreground-faint uppercase">
                Registered 2025 · Akatsi, Volta Region
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ Manifesto — full-bleed statement with a margin note ═══ */}
      <section data-spotlight className="border-b border-line/70 bg-surface/30 section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <Eyebrow>The idea</Eyebrow>
              <Statement
                className="mt-8 max-w-[20ch]"
                text="Software should fit the way work already happens in Ghana, not the way a pitch deck says it should."
              />
            </div>
            <aside className="flex flex-col justify-end border-l border-line pl-6 lg:col-span-4">
              <p className="label text-gold">Margin note</p>
              <p className="mt-4 text-[1.05rem] leading-[1.7] text-foreground-subtle">
                Each product below began as one recurring operating problem: a merchant who cannot
                track an order, a school that cannot act on the data it holds, a shop whose stock
                records drift from the shelf.
              </p>
            </aside>
          </div>
        </Container>
      </section>

      {/* ═══ Why the company exists — narrative spread ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-display text-[clamp(2.15rem,4.6vw,3.8rem)] leading-[1.0] font-medium tracking-[-0.028em]">
                Why the company exists
              </h2>
              <div className="mt-8 h-px w-24 bg-gold/50" />
              <p className="mt-8 max-w-[34ch] text-[1.05rem] leading-[1.7] text-foreground-subtle">
                We are not a large company and we do not present ourselves as one. We are a small
                team with a small number of products and a strong preference for shipping working
                software over making announcements.
              </p>
            </div>
            {/* editorial body column with a lead-in letter and an inset principle */}
            <div className="lg:col-span-7">
              <div className="flex flex-col gap-6 text-[1.12rem] leading-[1.8] text-foreground-subtle">
                <p>
                  <span className="float-left mr-3 font-display text-[3.6rem] leading-[0.8] text-gold">
                    B
                  </span>
                  loomCore Technologies exists to build practical software for Ghanaian businesses
                  and institutions — software that solves a real operating problem rather than a
                  problem that only exists in a pitch deck.
                </p>
                <p>
                  The company grew out of work on problems that were already visible: merchants who
                  cannot track orders across a WhatsApp conversation, schools that hold performance
                  data but cannot act on it, shops whose stock records drift away from the goods on
                  the shelf. Each product in the portfolio began as one of those problems.
                </p>
              </div>
              <figure className="mt-10 border-l-2 border-gold/60 pl-6">
                <blockquote className="font-display text-[clamp(1.4rem,2.4vw,1.95rem)] leading-[1.25] text-foreground">
                  A small number of products, each held at full quality, is the whole strategy.
                </blockquote>
                <figcaption className="mt-3 label text-foreground-faint">Operating principle</figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ Mission and vision — two-page spread ═══ */}
      <section className="gold-seam bg-accent text-accent-contrast">
        <Container width="wide">
          <div className="grid lg:grid-cols-2">
            <div className="border-b border-accent-contrast/15 py-14 lg:border-r lg:border-b-0 lg:py-20 lg:pr-14">
              <p className="label text-accent-contrast/60">01 — Mission</p>
              <h2 className="mt-6 font-display text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                Mission
              </h2>
              <p className="mt-6 max-w-[46ch] text-[1.08rem] leading-[1.75] text-accent-contrast/85">
                To build and operate practical software products for African businesses and
                institutions, beginning in Ghana — pricing them so the customers who need them can
                afford them, and running the company so it can keep serving them.
              </p>
            </div>
            <div className="py-14 lg:py-20 lg:pl-14">
              <p className="label text-accent-contrast/60">02 — Vision</p>
              <h2 className="mt-6 font-display text-[clamp(2.1rem,4vw,3.3rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                Vision
              </h2>
              <p className="mt-6 max-w-[46ch] text-[1.08rem] leading-[1.75] text-accent-contrast/85">
                A Ghana where any business or school — whatever its size — can run on software that
                is reliable, affordable and made with its reality in mind. We build toward that
                picture one product at a time.
              </p>
            </div>
          </div>
        </Container>
        <div className="border-t border-accent-contrast/15">
          <Container width="wide">
            <div className="grid gap-6 py-12 lg:grid-cols-12 lg:gap-16">
              <h3 className="font-display text-[1.55rem] leading-tight lg:col-span-4">
                How we judge ourselves
              </h3>
              <p className="max-w-[72ch] text-[1.02rem] leading-[1.8] text-accent-contrast/80 lg:col-span-8">
                The company is succeeding when customers renew and recommend the products, when the
                products stay dependable, when the team stays intact and growing in skill, and when
                the finances remain solvent and understood. Those are commitments, not claims — we
                have no customer counts, revenue figures or testimonials to publish.
              </p>
            </div>
          </Container>
        </div>
      </section>

      {/* ═══ Values — numbered editorial spread ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <SectionHeader
            index="// Values"
            align="wide"
            title="Operating standards, not decoration."
            lead="When they conflict, the order is legality and safety first, honesty always, customer trust next, then commercial interest."
          />
          <ol className="mt-12 grid gap-x-14 sm:grid-cols-2">
            {values.map((value, i) => (
              <li
                key={value.name}
                className="grid grid-cols-[3.5rem_1fr] items-start gap-5 border-t border-line py-7"
              >
                <span className="font-display text-[2.4rem] leading-[0.8] text-gold/45">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-[clamp(1.45rem,2.4vw,1.95rem)] leading-tight tracking-[-0.02em]">
                    {value.name}
                  </h3>
                  <p className="mt-2.5 max-w-[46ch] text-[1rem] leading-[1.7] text-foreground-subtle">
                    {value.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ═══ Engineering — horizontal production rail ═══ */}
      <section className="border-y border-line/70 bg-surface/30 section-pad-sm">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-[18ch] font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
              How a change reaches production.
            </h2>
            <p className="max-w-[46ch] text-[1.02rem] leading-[1.65] text-foreground-subtle">
              The process stays light because the team is small. What it insists on is smallness of
              change, a second pair of eyes, and reversibility.
            </p>
          </div>

          <ol className="mt-12 grid gap-px sm:grid-cols-2 lg:grid-cols-5">
            {engineering.map((step, i) => (
              <li key={step.name} className="relative border-t-2 border-line px-1 pt-6 pb-2 lg:px-4">
                <span
                  aria-hidden="true"
                  className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-gold lg:left-4"
                />
                <p className="mono text-[0.72rem] tracking-[0.2em] text-gold">
                  Step {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-[1.15rem] leading-tight font-semibold text-foreground">
                  {step.name}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-[1.7] text-foreground-subtle">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ═══ We listen before we build — asymmetric editorial ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="font-display text-[clamp(2.05rem,3.8vw,3.05rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                We listen before we build
              </h2>
              <p className="mt-6 max-w-[36ch] text-[1.05rem] leading-[1.7] text-foreground-subtle">
                The people closest to a problem already understand it. Our work is to write it down
                clearly, then build the smallest thing that removes it.
              </p>
            </div>
            <dl className="lg:col-span-8">
              {[
                {
                  term: "Understand",
                  detail:
                    "Talk to the people doing the work. Record what actually happens today, including the workarounds, because the workarounds are usually the real requirement.",
                },
                {
                  term: "Scope",
                  detail:
                    "Agree what the first version will do and, just as importantly, what it will not do. A product that promises everything ships nothing usable.",
                },
                {
                  term: "Build and evidence",
                  detail:
                    "Write the smallest maintained system that removes the problem, with records that can be investigated later.",
                },
                {
                  term: "Sequence",
                  detail:
                    "One product at full quality before the next. Capacity is treated as part of the plan, not an assumption about the future.",
                },
              ].map((item, i) => (
                <div
                  key={item.term}
                  className="grid gap-3 border-t border-line py-6 sm:grid-cols-[minmax(0,0.55fr)_minmax(0,1fr)] sm:gap-10"
                >
                  <dt className="flex items-baseline gap-4">
                    <span className="mono text-[0.72rem] tracking-[0.2em] text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[1.15rem] font-semibold text-foreground">{item.term}</span>
                  </dt>
                  <dd className="body-copy text-foreground-subtle">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ═══ Sectors — full-width index rows ═══ */}
      <section className="border-y border-line/70 bg-surface/30 section-pad-sm">
        <Container width="wide">
          <p className="section-index">{"// Sectors"}</p>
          <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
            Where the work is applied.
          </h2>
          <ul className="mt-10">
            {industries.map((item, i) => (
              <li
                key={item.sector}
                className="grid gap-x-10 gap-y-2 border-t border-line py-7 last:border-b lg:grid-cols-12 lg:items-baseline"
              >
                <span className="mono text-[0.72rem] tracking-[0.2em] text-gold lg:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[clamp(1.75rem,3.2vw,2.65rem)] leading-none tracking-[-0.022em] lg:col-span-5">
                  {item.sector}
                </h3>
                <p className="max-w-[52ch] text-[1.02rem] leading-[1.7] text-foreground-subtle lg:col-span-6">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ═══ Honesty statement + close ═══ */}
      <section data-spotlight className="relative overflow-hidden bg-background section-pad">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(820px_420px_at_50%_120%,rgba(183,139,69,0.16),transparent_70%)]"
        />
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="max-w-[14ch] font-display text-[clamp(2.35rem,5vw,4.15rem)] leading-[0.99] font-medium tracking-[-0.028em]">
                No history we cannot <em className="display-accent">evidence.</em>
              </h2>
              <div className="mt-8 flex max-w-[62ch] flex-col gap-5 text-[1.05rem] leading-[1.8] text-foreground-subtle">
                <p>
                  BloomCore Technologies is an evolving software and technology business. We have
                  not published a founding date, an office network, staff numbers, awards,
                  certifications or a client list on this page, because doing so accurately would
                  require records we are not publishing here.
                </p>
                <p>
                  Where a product is in development, we say so. Where a capability is planned rather
                  than working, we say so. This is the same standard we apply to the software we
                  ship.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-end gap-5 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href={ROUTES.contact} variant="inverse" size="lg">
                  Talk to us
                </ButtonLink>
                <ButtonLink href={ROUTES.privacy} variant="ghost" size="lg">
                  Privacy notice
                </ButtonLink>
              </div>
              <p className="text-[1.02rem] text-foreground-subtle">
                Prefer to browse first? <ArrowLink href={ROUTES.work}>Open the portfolio</ArrowLink>
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}