import type { Metadata } from "next";
import {
  FaqList,
  LimitNote,
  MetaStrip,
  ProductBreadcrumbs,
  ProductClose,
  ProductHead,
  RelatedProducts,
  type ProductDetail,
} from "@/components/products/ProductBlocks";
import { SchemeKnitDemo } from "@/components/SchemeKnitDemo";
import { SchemeKnitStage } from "@/components/products/ProductStages";
import { Container } from "@/components/Page";
import { BRAND, PRODUCT_LINKS, ROUTES } from "@/lib/brand";

export const metadata: Metadata = {
  title: { absolute: "SchemeKnit — Lesson Planning Software for Teachers" },
  description:
    "SchemeKnit turns a Ghanaian scheme of learning into structured, indicator-focused lesson plans that teachers can review, edit and export.",
  alternates: { canonical: "/products/schemeknit" },
  openGraph: {
    title: `SchemeKnit — ${BRAND.name}`,
    url: "/products/schemeknit",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
    description:
      "A lesson-planning platform for teachers: curriculum extraction, structured review, generation around indicators, editing and export.",
  },
  twitter: {
    card: "summary_large_image",
    title: `SchemeKnit — ${BRAND.name}`,
    description:
      "Turn a scheme of learning into structured, indicator-focused lesson plans you can review, edit and export.",
    images: ["/og-image.png"],
  },
};

const detail: ProductDetail = {
  slug: "schemeknit",
  category: "Education Technology",
  statusLabel: "Available",
  statusTone: "default",
  launch: {
    label: "Visit SchemeKnit",
    url: PRODUCT_LINKS.schemeknit,
  },
  lead: "Teachers already know what to teach. SchemeKnit removes the repetition between the curriculum scheme and the lesson plan, so the planning time goes into teaching instead.",
  overview: [
    "A scheme of learning sets out what a class should cover across a term. Turning that scheme into individual lesson plans is careful, repetitive work. Done under time pressure, the plan drifts away from the indicators it is supposed to serve.",
    "SchemeKnit takes the scheme a teacher already works from, extracts its structure, and generates lesson plans organised around the stated indicators. Teachers review the result, edit any part of it, and export what they need for the week.",
    "The product is available and in use. The description on this page is limited to capabilities present in the application; it is not a roadmap.",
  ],
  capabilities: [
    {
      title: "Curriculum document upload",
      detail:
        "Upload a scheme of learning as a document. The platform extracts the weeks, strands, content standards and indicators it contains.",
    },
    {
      title: "Structured curriculum review",
      detail:
        "Extracted content is shown for review before it is used, so a misread line is corrected once rather than repeated across a term of plans.",
    },
    {
      title: "Indicator-focused generation",
      detail:
        "Lesson plans are generated around each learning indicator, keeping the connection between what is taught and what is assessed visible.",
    },
    {
      title: "Lesson-level editing",
      detail:
        "Any generated lesson can be opened and changed. Saved edits persist, so the plan reflects the teacher's judgement rather than a template.",
    },
    {
      title: "Document export",
      detail:
        "Export lessons and plans for printing, offline use or submission in the format a school expects.",
    },
    {
      title: "Credit and package management",
      detail:
        "Plans are produced against a credit balance, with packages available for teachers who need more than an initial allowance.",
    },
  ],
  limits: [
    "We do not claim that generated plans replace a teacher's professional judgement. Every plan is editable and is intended to be reviewed.",
    "We do not publish customer names, school names, subscription figures or usage statistics.",
    "We do not claim curriculum approval, accreditation or endorsement by any education authority.",
    "SchemeKnit is a planning tool. It does not record attendance, assessment results or school administration records.",
  ],
  audience: [
    {
      role: "Classroom teachers",
      detail:
        "Teachers who plan from a national or school scheme of learning and need lesson plans that follow the stated indicators.",
    },
    {
      role: "Subject leads",
      detail:
        "Staff who check that planning across a subject is consistent, complete and aligned to the scheme before it is used.",
    },
    {
      role: "School administrators",
      detail:
        "Heads and administrators who need evidence that planning has been done, without asking teachers to duplicate paperwork.",
    },
  ],
  meta: [
    { term: "Status", detail: "Available" },
    { term: "Category", detail: "Education technology" },
    { term: "Primary users", detail: "Teachers and subject leads" },
    { term: "Platform", detail: "Web application" },
  ],
  faqs: [
    {
      question: "Which curriculum does SchemeKnit work from?",
      answer:
        "SchemeKnit starts from a scheme of learning that you upload. It is built around the structure used in Ghana's standards-based curriculum: strands, sub-strands, content standards and indicators. It does not claim approval, accreditation or endorsement by NaCCA or the Ghana Education Service.",
    },
    {
      question: "Can I edit a generated lesson plan?",
      answer:
        "Yes. Any generated lesson can be opened and changed, and saved edits persist. The plan is a starting point for your professional judgement, not a fixed script.",
    },
    {
      question: "What happens if the uploaded scheme is read incorrectly?",
      answer:
        "The extracted structure is shown for review before plans are generated. Correct a misread week, strand or indicator once, and the correction applies to the plans built from it.",
    },
    {
      question: "Can I export plans for printing or submission?",
      answer:
        "Yes. Lessons and plans can be exported for printing, offline use or submission in the format your school expects.",
    },
    {
      question: "How is SchemeKnit priced?",
      answer:
        "Plans are produced against a credit balance, with packages available for teachers who need more than the initial allowance. Current package details are shown inside the application. This page does not publish a price because packages can change.",
    },
  ],
};

const pipeline = [
  { step: "Upload", note: "The scheme of learning, as the teacher already has it." },
  { step: "Extract", note: "Weeks, strands, content standards and indicators." },
  { step: "Review", note: "The extracted structure, corrected once where needed." },
  { step: "Generate", note: "Lesson plans built around each indicator." },
  { step: "Edit & export", note: "The teacher's judgement, then the document a school expects." },
];

export default function SchemeKnitPage() {
  return (
    <>
      <ProductHead detail={detail} />

      {/* ═══ Hero — curriculum paper: warm sheet, title above a layered workspace ═══ */}
      <section className="relative overflow-hidden bg-accent pt-[128px] text-accent-contrast lg:pt-[168px]">
        <div aria-hidden="true" className="absolute inset-0 grain" />
        <Container width="wide">
          <ProductBreadcrumbs detail={detail} />
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
            <div className="lg:col-span-7">
              <p className="label text-accent-contrast/60">{detail.category}</p>
              <h1 className="mt-5 font-display text-[clamp(3.2rem,8vw,6.6rem)] leading-[0.9] font-medium tracking-[-0.035em]">
                SchemeKnit
              </h1>
              <p className="mt-6 max-w-[52ch] text-[clamp(1.12rem,1.8vw,1.45rem)] leading-[1.5] text-accent-contrast/85">
                {detail.lead}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href={detail.launch?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics="product_outbound_click"
                  data-product="SchemeKnit"
                  data-location="product_launch"
                  data-destination="product_application"
                  className="inline-flex h-12 items-center rounded-[10px] bg-accent-contrast px-6 text-[0.95rem] font-semibold text-accent transition-opacity hover:opacity-90"
                >
                  {detail.launch?.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <a
                  href="#how-it-works"
                  className="text-[0.95rem] font-semibold text-accent-contrast underline decoration-1 underline-offset-4"
                >
                  How it works
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <MetaStrip items={detail.meta} tone="sand" />
            </div>
          </div>
        </Container>

        {/* the layered workspace, hanging over the edge of the paper band */}
        <Container width="wide" className="relative z-10 mt-14 translate-y-14">
          <SchemeKnitStage />
        </Container>
      </section>

      {/* spacer for the overhanging stage */}
      <div aria-hidden="true" className="h-16 bg-background lg:h-20" />

      {/* ═══ Pipeline — the path from scheme to lesson plan ═══ */}
      <section id="how-it-works" className="border-y border-line/70 bg-background section-pad-sm">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-[18ch] font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
              From scheme to lesson plan.
            </h2>
            <p className="max-w-[46ch] text-[1.02rem] leading-[1.65] text-foreground-subtle">
              The sequence below is what the product does with a teacher&rsquo;s own document. Every
              step stays editable.
            </p>
          </div>
          <ol className="mt-12 grid gap-px sm:grid-cols-2 lg:grid-cols-5">
            {pipeline.map((item, i) => (
              <li key={item.step} className="relative border-t-2 border-line px-1 pt-6 pb-2 lg:px-4">
                <span
                  aria-hidden="true"
                  className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-gold lg:left-4"
                />
                <p className="mono text-[0.72rem] tracking-[0.2em] text-gold">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-[1.15rem] leading-tight font-semibold text-foreground">
                  {item.step}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-[1.7] text-foreground-subtle">
                  {item.note}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ═══ Overview — reading column + live example ═══ */}
      <section className="bg-surface/25 section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="section-index">{"// Overview"}</p>
              <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.1rem,4.2vw,3.35rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                The scheme stays the source of truth.
              </h2>
              <div className="mt-8 flex flex-col gap-5 text-[1.06rem] leading-[1.8] text-foreground-subtle">
                {detail.overview.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="elev-3d rounded-[20px] p-5 sm:p-7">
                <p className="label text-gold">Live example</p>
                <p className="mt-2 text-[0.95rem] leading-6 text-foreground-subtle">
                  A scheme of learning becomes a week&rsquo;s plan, in the product&rsquo;s own
                  words.
                </p>
                <div className="mt-5">
                  <SchemeKnitDemo />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ Capabilities — numbered editorial rows ═══ */}
      <section className="border-y border-line/70 bg-background section-pad">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-[16ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
              What the application does today.
            </h2>
            <p className="max-w-[42ch] text-[1.02rem] leading-[1.65] text-foreground-subtle">
              Capabilities present in the application, not a roadmap.
            </p>
          </div>
          <ol className="mt-12 grid gap-x-14 sm:grid-cols-2">
            {detail.capabilities.map((capability, i) => (
              <li key={capability.title} className="grid grid-cols-[3.2rem_1fr] gap-5 border-t border-line py-7">
                <span className="font-display text-[2.1rem] leading-[0.8] text-gold/45">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[1.18rem] leading-snug font-semibold text-foreground">
                    {capability.title}
                  </h3>
                  <p className="mt-2.5 text-[0.98rem] leading-[1.7] text-foreground-subtle">
                    {capability.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ═══ Audience — who it is built for ═══ */}
      <section className="bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-[14ch] font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
              Who it is built for.
            </h2>
            <p className="max-w-[42ch] text-[1.02rem] leading-[1.65] text-accent-contrast/80">
              {detail.audience.length} roles in a school planning from one scheme.
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {detail.audience.map((item) => (
              <div
                key={item.role}
                className="rounded-[16px] border border-accent-contrast/15 bg-accent-contrast/[0.06] p-6"
              >
                <h3 className="text-[1.12rem] font-semibold text-accent-contrast">{item.role}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-[1.7] text-accent-contrast/80">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ═══ Limits ═══ */}
      <section className="bg-background section-pad-sm">
        <Container width="wide">
          <LimitNote items={detail.limits} />
        </Container>
      </section>

      {/* ═══ FAQs — two-column numbered ═══ */}
      <section className="bg-surface/25 section-pad">
        <Container width="wide">
          <h2 className="max-w-[16ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
            Questions teachers ask.
          </h2>
          <div className="mt-10">
            <FaqList items={detail.faqs} variant="split" />
          </div>
        </Container>
      </section>

      <ProductClose
        title="Plan the term, then teach it."
        body="Open SchemeKnit and start from the scheme you already use. If you would rather talk first, send a message and you will get a direct answer."
        actionLabel={detail.launch?.label ?? "Visit SchemeKnit"}
        actionHref={detail.launch?.url ?? PRODUCT_LINKS.schemeknit}
        secondaryLabel="Ask a question"
        secondaryHref={`${ROUTES.contact}?subject=${encodeURIComponent("Enquiry about SchemeKnit")}`}
      />

      <RelatedProducts slug="schemeknit" />
    </>
  );
}