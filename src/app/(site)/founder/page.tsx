import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/founder-portrait.jpg";
import { Container, Eyebrow } from "@/components/Page";
import { ButtonLink } from "@/components/ui/Button";
import { BRAND, CONTACT, ROUTES, SOCIAL } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Saviour Amegayie — Founder",
  description:
    "Saviour Amegayie is the founder of BloomCore Technologies: data scientist, IT educator, software developer and applied AI practitioner.",
  alternates: { canonical: "/founder" },
  openGraph: {
    title: `Saviour Amegayie — Founder — ${BRAND.name}`,
    url: "/founder",
    description:
      "Founder profile: data science, software development, education and applied AI at BloomCore Technologies.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Saviour Amegayie — Founder — ${BRAND.name}`,
    description:
      "Data science, software development, education and applied AI at BloomCore Technologies.",
    images: ["/og-image.png"],
  },
};

const disciplines = ["Founder", "Data Scientist", "IT Educator", "Software Developer", "AI Enthusiast"];

const facts = [
  { term: "Role", detail: "Founder, BloomCore Technologies" },
  { term: "Teaching", detail: "Seven years with the Ghana Education Service" },
  { term: "Data science", detail: "Two years of applied practice" },
  { term: "Development", detail: "Three years of full-stack work" },
  {
    term: "Recognition",
    detail: "Overall Best Graduating Student, TechCrush Data Science Cohort 5 — 94.7%",
  },
];

const focusAreas = [
  {
    title: "Data science",
    detail:
      "Analysis, machine learning and reporting applied to operational questions in education and agriculture.",
  },
  {
    title: "Software development",
    detail:
      "Full-stack web applications across interface, server and data model, written to be maintained after handover.",
  },
  {
    title: "Education and teaching",
    detail:
      "Seven years of classroom practice in the Ghana Education Service, including digital learning support and staff mentoring.",
  },
  {
    title: "Applied AI",
    detail:
      "AI assistance used where it is reliable, with human review kept in place wherever a decision carries risk.",
  },
];

const tools = [
  "Python",
  "SQL",
  "TypeScript",
  "React",
  "Next.js",
  "FastAPI",
  "scikit-learn",
  "Power BI",
  "Git",
];

const products = [
  {
    name: "SchemeKnit",
    status: "Available",
    detail: "Lesson planning built from curriculum schemes of learning.",
    href: ROUTES.productsSchemeKnit,
  },
  {
    name: "MaaCash",
    status: "Available",
    detail: "Multi-location administration, roles, mobile money and susu workflows.",
    href: ROUTES.productsMaacash,
  },
  {
    name: "TillProof",
    status: "In development",
    detail: "Stock, pricing and cash accountability for electrical retailers.",
    href: ROUTES.productsTillProof,
  },
];

const projects = [
  {
    name: "Harvest Intelligence Engine",
    field: "Agricultural analytics",
    detail:
      "An end-to-end data workflow that combines rainfall, temperature and pesticide records to forecast crop yield.",
  },
  {
    name: "EduPulse BECE Results Analyser",
    field: "Educational analytics",
    detail:
      "Extracts and structures examination results, then reports subject-level performance to support targeted intervention.",
  },
  {
    name: "Ghana Education Resource Predictor",
    field: "Education planning",
    detail:
      "A data-fusion approach to regional teacher-staffing and resource gaps, presented for non-technical decision makers.",
  },
];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Saviour Amegayie",
  jobTitle: "Founder",
  worksFor: { "@type": "Organization", name: BRAND.name },
  email: CONTACT.email,
  sameAs: SOCIAL.map((item) => item.href),
  knowsAbout: ["Data Science", "Software Development", "IT Education", "Artificial Intelligence"],
};

/* Profile icons — the only public profiles linked from this site. */
function SocialIcon({ label }: { label: string }) {
  if (label === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M12 1.6a10.4 10.4 0 0 0-3.29 20.27c.52.1.71-.23.71-.5v-1.94c-2.9.63-3.51-1.24-3.51-1.24-.47-1.21-1.16-1.53-1.16-1.53-.95-.65.07-.64.07-.64 1.05.08 1.6 1.08 1.6 1.08.93 1.6 2.45 1.14 3.05.87.09-.68.36-1.14.66-1.4-2.32-.27-4.76-1.16-4.76-5.16 0-1.14.41-2.07 1.07-2.8-.11-.27-.47-1.33.1-2.77 0 0 .88-.28 2.87 1.07a9.9 9.9 0 0 1 5.2 0c1.99-1.35 2.87-1.07 2.87-1.07.57 1.44.21 2.5.1 2.77.67.73 1.07 1.66 1.07 2.8 0 4.01-2.44 4.89-4.77 5.15.37.33.71.96.71 1.94v2.88c0 .28.19.61.72.5A10.4 10.4 0 0 0 12 1.6Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v10.75H3zM9.5 9.75h3.83v1.47h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76v5.47h-4v-4.85c0-1.16-.02-2.65-1.69-2.65-1.7 0-1.96 1.27-1.96 2.57v4.93h-4z" />
    </svg>
  );
}

export default function FounderPage() {
  return (
    <>
      {/* ═══ Profile cover — portrait plate beside an oversized name ═══ */}
      <section className="relative overflow-hidden bg-background pt-[128px] lg:pt-[168px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(1000px_520px_at_76%_-10%,rgba(183,139,69,0.2),transparent_70%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 grain" />
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="relative z-10 lg:col-span-7">
              <Eyebrow>Founder</Eyebrow>
              <h1 className="mt-7 font-display text-[clamp(3rem,7.4vw,6.4rem)] leading-[0.92] font-medium tracking-[-0.034em]">
                Saviour
                <br />
                <em className="display-accent">Amegayie</em>
              </h1>
              <p className="mt-7 max-w-[46ch] text-[clamp(1.12rem,1.8vw,1.42rem)] leading-[1.5] text-foreground-subtle">
                Founder of BloomCore Technologies. Data scientist, IT educator, software developer
                and AI enthusiast.
              </p>

              {/* discipline chips */}
              <ul className="mt-8 flex flex-wrap gap-1.5">
                {disciplines.map((item, i) => (
                  <li key={item}>
                    <span
                      className={`inline-flex h-9 items-center rounded-[8px] px-3.5 text-[0.82rem] ${
                        i === 0
                          ? "bg-foreground font-semibold text-background"
                          : "bg-surface-2/80 text-foreground-subtle ring-1 ring-inset ring-line"
                      }`}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <ButtonLink href={`mailto:${CONTACT.email}`}>Email the founder</ButtonLink>
                <Link
                  href={ROUTES.work}
                  className="text-[0.98rem] font-semibold text-foreground underline decoration-1 decoration-gold/50 underline-offset-4 hover:decoration-gold"
                >
                  See the work
                </Link>
              </div>
            </div>

            {/* portrait plate */}
            <div className="relative lg:col-span-5">
              <div className="relative h-[420px] overflow-hidden rounded-[22px] border border-line-strong/50 sm:h-[560px]">
                <Image
                  src={portrait}
                  alt="Saviour Amegayie, founder of BloomCore Technologies"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  placeholder="blur"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(8,37,29,0.8))]"
                />
                <div className="absolute right-5 bottom-5 left-5">
                  <p className="label text-foreground-subtle">Saviour Amegayie</p>
                  <p className="mt-1 text-[0.92rem] text-foreground-subtle/80">
                    Founder · BloomCore Technologies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ Bio + the record ═══ */}
      <section className="border-y border-line/70 bg-surface/25 section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="max-w-[16ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                From the classroom to the codebase.
              </h2>
              <div className="mt-8 flex flex-col gap-6 text-[1.12rem] leading-[1.8] text-foreground-subtle">
                <p>
                  <span className="float-left mr-3 font-display text-[3.6rem] leading-[0.8] text-gold">
                    S
                  </span>
                  avior Amegayie founded BloomCore Technologies to build software for the way work
                  is actually done in Ghana. Seven years in the classroom, followed by project work
                  in data science and full-stack development, shaped that focus: tools that fit
                  limited time, intermittent connectivity and small operating teams.
                </p>
                <p>
                  His work spans the full problem: analysing the data behind a decision, building the
                  application that carries it, and teaching the people who will use it. He graduated
                  as the Overall Best Graduating Student of TechCrush Data Science Cohort 5 with a
                  score of 94.7%.
                </p>
              </div>
            </div>

            <dl className="lg:col-span-5">
              <p className="label text-gold">The record</p>
              <div className="mt-5">
                {facts.map((item) => (
                  <div key={item.term} className="border-t border-line py-4">
                    <dt className="label text-foreground-faint">{item.term}</dt>
                    <dd className="mt-2 text-[1.02rem] leading-[1.6] text-foreground">
                      {item.detail}
                    </dd>
                  </div>
                ))}
              </div>
            </dl>
          </div>
        </Container>
      </section>

      {/* ═══ Focus areas + tools ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-[16ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
              Four areas of work.
            </h2>
            <p className="max-w-[38ch] text-[1.02rem] leading-[1.65] text-foreground-subtle">
              The disciplines the company runs on, held by one practitioner and applied to each
              engagement.
            </p>
          </div>

          <ol className="mt-12 grid gap-px sm:grid-cols-2">
            {focusAreas.map((item, i) => (
              <li
                key={item.title}
                className={`border-t border-line px-1 py-8 lg:px-8 ${i % 2 === 0 ? "sm:border-r" : ""}`}
              >
                <div className="flex items-baseline gap-4">
                  <span className="mono text-[0.72rem] tracking-[0.2em] text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-[clamp(1.55rem,2.6vw,2.15rem)] leading-tight tracking-[-0.02em]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3.5 max-w-[46ch] text-[1.02rem] leading-[1.7] text-foreground-subtle">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-12 border-t border-line pt-8">
            <p className="label text-foreground-faint">Working tools</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-line-strong/60 bg-surface/50 px-3.5 py-1.5 text-[0.85rem] text-foreground-subtle"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ═══ Products built ═══ */}
      <section className="border-y border-line/70 bg-surface/25 section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="max-w-[14ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                Products built under BloomCore Technologies
              </h2>
              <div className="mt-7">
                <Link
                  href={ROUTES.products}
                  className="text-[0.98rem] font-semibold text-foreground underline decoration-1 decoration-gold/50 underline-offset-4 hover:decoration-gold"
                >
                  All products
                </Link>
              </div>
            </div>
            <ol className="lg:col-span-7">
              {products.map((product, i) => (
                <li key={product.name}>
                  <Link
                    href={product.href}
                    className="group grid items-baseline gap-x-8 gap-y-2 border-t border-line py-7 last:border-b lg:grid-cols-[3.2rem_1fr_auto]"
                  >
                    <span className="font-display text-[1.85rem] leading-none text-gold/45">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.65rem] leading-tight tracking-[-0.02em]">
                        {product.name}
                      </h3>
                      <p className="mt-2 max-w-[46ch] text-[0.98rem] leading-[1.65] text-foreground-subtle">
                        {product.detail}
                      </p>
                    </div>
                    <span className="label text-gold">{product.status}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ═══ Analytical work ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="max-w-[18ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                Analytical work outside the catalogue
              </h2>
              <p className="mt-5 max-w-[52ch] text-[1.02rem] leading-[1.7] text-foreground-subtle">
                Independent project work, not client engagements. No performance figures are claimed
                here.
              </p>
            </div>
            <a
              href="https://saviour-amegayie-portfolio.streamlit.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-[10px] border border-line-strong px-6 text-[0.95rem] font-semibold text-foreground transition-colors hover:bg-surface-2"
            >
              View projects
              <span className="sr-only"> (opens the Streamlit portfolio in a new tab)</span>
            </a>
          </div>

          <dl className="mt-12 grid gap-px sm:grid-cols-3">
            {projects.map((project, i) => (
              <div key={project.name} className="border-t-2 border-line px-1 pt-6 lg:px-5">
                <dt>
                  <p className="mono text-[0.72rem] tracking-[0.2em] text-gold">
                    {String(i + 1).padStart(2, "0")} · {project.field}
                  </p>
                  <p className="mt-3 text-[1.18rem] leading-snug font-semibold text-foreground">
                    {project.name}
                  </p>
                </dt>
                <dd className="mt-2.5 text-[0.96rem] leading-[1.7] text-foreground-subtle">
                  {project.detail}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ═══ Verify the record — public profiles as icons ═══ */}
      <section className="gold-seam bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="max-w-[15ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                Verify the record directly
              </h2>
              <p className="mt-6 max-w-[54ch] text-[1.05rem] leading-[1.75] text-accent-contrast/80">
                These are the only public profiles linked from this site. Any other account claiming
                to represent BloomCore Technologies should be treated as unverified.
              </p>
              <p className="mt-6 max-w-[54ch] text-[1.05rem] leading-[1.75] text-accent-contrast/80">
                No CV file is published for download. A full curriculum vitae can be requested from
                the address below.
              </p>
            </div>

            {/* clickable profile icons — no text URLs */}
            <div className="lg:col-span-5">
              <p className="label text-accent-contrast/60">Public profiles</p>
              <ul className="mt-5 flex flex-wrap gap-3">
                {SOCIAL.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.label} (opens in a new tab)`}
                      title={item.label}
                      className="inline-flex h-14 w-14 items-center justify-center rounded-[14px] border border-accent-contrast/25 bg-accent-contrast/[0.08] text-accent-contrast transition-colors hover:bg-accent-contrast/15"
                    >
                      <SocialIcon label={item.label} />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.92rem] leading-6 text-accent-contrast/70">
                Contact for anything else:{" "}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="font-semibold underline decoration-1 underline-offset-4"
                >
                  {CONTACT.email}
                </a>
              </p>
            </div>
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
            <h2 className="max-w-[15ch] font-display text-[clamp(2.35rem,5vw,4.15rem)] leading-[0.99] font-medium tracking-[-0.028em] lg:col-span-7">
              Work with BloomCore <em className="display-accent">Technologies</em>
            </h2>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-[1.05rem] leading-[1.7] text-foreground-subtle">
                Describe the problem your organisation is trying to solve. You will get a direct
                answer about whether it is a fit.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink href={ROUTES.contact} size="lg">
                  Start a conversation
                </ButtonLink>
                <ButtonLink href={ROUTES.about} variant="outline" size="lg">
                  About the company
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </>
  );
}