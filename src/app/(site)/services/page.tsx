import type { Metadata } from "next";
import { ArrowLink, Container, Eyebrow } from "@/components/Page";
import { Statement } from "@/components/editorial";
import { ButtonLink } from "@/components/ui/Button";
import { BRAND, CONTACT, ROUTES, SERVICES } from "@/lib/brand";

export const metadata: Metadata = {
  title: { absolute: "Software Development Services in Ghana" },
  description:
    "Custom software, web applications, process digitisation, data science, AI integration and APIs for Ghanaian organisations.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: `Services — ${BRAND.name}`,
    url: "/services",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
    description:
      "Custom software development, web applications, process digitisation, data science, AI integration, APIs and technology consulting in Ghana.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Software Development Services in Ghana — ${BRAND.name}`,
    description:
      "Custom software development, web applications, process digitisation, data science, AI integration, APIs and technology consulting in Ghana.",
    images: ["/og-image.png"],
  },
};

const engagement = [
  {
    name: "Conversation",
    detail:
      "You describe the problem in your own terms. We ask questions until we understand what happens today, including the workarounds.",
  },
  {
    name: "Written scope",
    detail:
      "We write down what the first version will do, what it will not do, and what evidence will show it worked. You keep that document.",
  },
  {
    name: "Build in stages",
    detail:
      "Work proceeds in small, reviewable stages. You see progress before the end, so a wrong direction is corrected early.",
  },
  {
    name: "Release and hand over",
    detail:
      "The system is released, documented and demonstrated to the people who will use it. Maintenance terms are agreed in writing.",
  },
];

const notOffered = [
  "We do not sell software licences for products we have not built.",
  "We do not promise integration with a provider before testing it against that provider's live interface.",
  "We do not take on work where the deadline requires skipping verification of anything touching money or personal data.",
  "We do not publish client names or outcomes without written permission.",
];

const practicalities = [
  {
    term: "A named problem",
    detail:
      "A sentence describing what goes wrong today and who it affects. You do not need to prescribe a solution.",
  },
  {
    term: "Access to the people",
    detail:
      "A conversation with the staff who do the work. Their description of the workaround is usually the most valuable input.",
  },
  {
    term: "A decision maker",
    detail:
      "Someone able to approve scope and accept the completed work, so decisions do not stall mid-build.",
  },
  {
    term: "Honest constraints",
    detail:
      "Budget range, deadline and any existing systems that must be kept. Constraints make a plan; silence makes a surprise.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* ═══ Masthead — capability index on the left rail ═══ */}
      <section className="relative overflow-hidden bg-background pt-[128px] pb-14 lg:pt-[176px] lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(1000px_520px_at_78%_-10%,rgba(183,139,69,0.2),transparent_70%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 grain" />
        <Container width="wide">
          <div className="flex items-center gap-4">
            <p className="label text-gold">{"// Services"}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <p className="label text-foreground-faint">Seven areas of work</p>
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h1 className="max-w-[15ch] font-display text-[clamp(2.9rem,7vw,6.2rem)] leading-[0.94] font-medium tracking-[-0.032em]">
                Software, scoped to what we can <em className="display-accent">deliver.</em>
              </h1>
              <p className="mt-8 max-w-[52ch] text-[clamp(1.12rem,1.8vw,1.45rem)] leading-[1.5] text-foreground-subtle">
                BloomCore Technologies builds applications to order and advises on the systems a
                business already runs. The services below describe the work we take on, not a
                catalogue of everything technology can do.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href={ROUTES.contact} size="lg">
                  Describe your project
                </ButtonLink>
                <ButtonLink href={ROUTES.work} variant="outline" size="lg">
                  See what we have built
                </ButtonLink>
              </div>
            </div>

            {/* index rail */}
            <nav aria-label="Services" className="lg:col-span-5">
              <p className="label text-foreground-faint">Index</p>
              <ul className="mt-5">
                {SERVICES.map((service, i) => (
                  <li key={service.title}>
                    <a
                      href={`#service-${i + 1}`}
                      className="group flex items-baseline gap-4 border-t border-line py-3.5 transition-colors hover:bg-surface/40"
                    >
                      <span className="mono text-[0.72rem] tracking-[0.18em] text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[1.02rem] font-medium text-foreground">
                        {service.title}
                      </span>
                      <span
                        aria-hidden="true"
                        className="ml-auto text-gold opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </section>

      {/* ═══ Seven areas of work — specification chapters ═══ */}
      <section className="border-y border-line/70 bg-surface/25">
        <Container width="wide">
          {SERVICES.map((service, i) => {
            const featured = i === 0;
            return (
              <article
                key={service.title}
                id={`service-${i + 1}`}
                className={`scroll-mt-28 border-t border-line/70 py-12 lg:py-16 ${
                  featured ? "lg:py-20" : ""
                }`}
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
                  <div className="lg:col-span-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-display leading-none ${
                          featured
                            ? "text-[clamp(3.4rem,6vw,5.4rem)] text-gold/35"
                            : "text-[2.4rem] text-gold/30"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h2
                      className={`mt-4 max-w-[16ch] font-display font-medium tracking-[-0.025em] ${
                        featured
                          ? "text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0]"
                          : "text-[clamp(1.75rem,3vw,2.55rem)] leading-[1.05]"
                      }`}
                    >
                      {service.title}
                    </h2>
                  </div>

                  <dl className="grid gap-6 lg:col-span-8 lg:grid-cols-3 lg:gap-10">
                    {[
                      { term: "The problem", body: service.problem },
                      { term: "What we do", body: service.solution },
                      { term: "What changes", body: service.benefits },
                    ].map((item) => (
                      <div key={item.term} className="border-t border-line pt-4">
                        <dt className="label text-gold">{item.term}</dt>
                        <dd
                          className={`mt-3 leading-[1.7] text-foreground-subtle ${
                            featured ? "text-[1.02rem]" : "text-[0.96rem]"
                          }`}
                        >
                          {item.body}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      {/* ═══ How we work — statement ═══ */}
      <section data-spotlight className="bg-background section-pad">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <Eyebrow>How we work</Eyebrow>
              <Statement
                className="mt-8 max-w-[20ch]"
                text="A short written scope beats a long proposal, and a working release beats a demonstration."
              />
            </div>
            <div className="flex flex-col justify-end lg:col-span-4">
              <p className="text-[1.05rem] leading-[1.75] text-foreground-subtle">
                The process stays light because the team is small. What it insists on is smallness of
                change, a second pair of eyes, and reversibility.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ How an engagement runs — four-stage rail on sand ═══ */}
      <section className="gold-seam bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="section-index text-accent-contrast/70">{"// Engagement"}</p>
              <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                How an engagement runs.
              </h2>
            </div>
            <p className="max-w-[38ch] text-[1.02rem] leading-[1.65] text-accent-contrast/80">
              Four stages. Each one leaves you with something in writing.
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {engagement.map((step, i) => (
              <li key={step.name} className="relative border-t border-accent-contrast/25 pt-6">
                <div className="flex items-baseline gap-3">
                  <span className="mono text-[0.72rem] tracking-[0.2em] text-accent-contrast/60">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-[1.55rem] leading-none tracking-[-0.02em]">
                    {step.name}
                  </h3>
                </div>
                <p className="mt-3 text-[0.98rem] leading-[1.7] text-accent-contrast/80">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ═══ What we will not do — refusal panel ═══ */}
      <section className="relative overflow-hidden bg-surface-2 section-pad">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[620px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(183,139,69,0.14),transparent_70%)]"
        />
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="section-index">{"// Boundaries"}</p>
              <h2 className="mt-6 max-w-[14ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                What we will <em className="display-accent">not</em> do
              </h2>
              <p className="mt-6 max-w-[38ch] text-[1.05rem] leading-[1.7] text-foreground-subtle">
                A short list of refusals is more useful than a long list of promises. These are
                standing commitments, not terms to be negotiated per project.
              </p>
            </div>
            <ol className="lg:col-span-7">
              {notOffered.map((item, i) => (
                <li key={item} className="grid grid-cols-[3.2rem_1fr] gap-5 border-t border-line py-6">
                  <span className="font-display text-[1.9rem] leading-[0.9] text-gold/45">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="max-w-[58ch] text-[1.05rem] leading-[1.75] text-foreground-subtle">
                    {item}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* ═══ What we need to start ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="max-w-[12ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                What we need to start
              </h2>
              <p className="mt-6 max-w-[38ch] text-[1.05rem] leading-[1.7] text-foreground-subtle">
                Pricing depends on scope. We do not publish a rate card, because a figure quoted
                without knowing the work would be a guess.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <ButtonLink href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Project description")}`}>
                  Email a project description
                </ButtonLink>
                <ArrowLink href={ROUTES.contact}>All contact details</ArrowLink>
              </div>
            </div>
            <dl className="grid gap-x-12 lg:col-span-7 sm:grid-cols-2">
              {practicalities.map((item, i) => (
                <div key={item.term} className="border-t border-line py-6">
                  <dt className="flex items-baseline gap-4">
                    <span className="mono text-[0.72rem] tracking-[0.2em] text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[1.15rem] font-semibold text-foreground">
                      {item.term}
                    </span>
                  </dt>
                  <dd className="mt-3 text-[0.98rem] leading-[1.7] text-foreground-subtle">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ═══ Closing ═══ */}
      <section className="gold-seam bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <h2 className="max-w-[16ch] font-display text-[clamp(2.35rem,5vw,4.15rem)] leading-[0.99] font-medium tracking-[-0.028em] lg:col-span-7">
              Not sure whether you need custom software?
            </h2>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-[1.05rem] leading-[1.7] text-accent-contrast/80">
                That is a reasonable place to start. We will look at what you have before proposing
                anything new.
              </p>
              <div className="mt-7">
                <ArrowLink href={ROUTES.about} className="text-accent-contrast">
                  How BloomCore Technologies works
                </ArrowLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}