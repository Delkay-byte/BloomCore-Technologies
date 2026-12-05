import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Page";
import { ButtonLink } from "@/components/ui/Button";
import { BRAND, CONTACT, ROUTES, SOCIAL } from "@/lib/brand";

export const metadata: Metadata = {
  title: { absolute: "Contact BloomCore Technologies" },
  description:
    "Contact BloomCore Technologies by email, telephone or WhatsApp. Registered business name BN428031125, based in Akatsi, Volta Region, Ghana.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact — ${BRAND.name}`,
    url: "/contact",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
    description:
      "Email, telephone and WhatsApp contact details for BloomCore Technologies in Akatsi, Volta Region, Ghana.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact — ${BRAND.name}`,
    description:
      "Email, telephone and WhatsApp contact details for BloomCore Technologies in Akatsi, Volta Region, Ghana.",
    images: ["/og-image.png"],
  },
};

const details = [
  {
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    note: "The most reliable way to reach the company. Replies come from this address only.",
    glyph: "M3 6.5h14v11H3zM3 6.5l7 6 7-6",
  },
  {
    label: "Telephone and WhatsApp",
    value: CONTACT.phoneCallsWhatsapp,
    href: `tel:${CONTACT.phoneCallsWhatsapp}`,
    note: "Calls and WhatsApp messages. If WhatsApp is easier for you, use this number.",
    glyph: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z",
  },
  {
    label: "Telephone (calls only)",
    value: CONTACT.phoneCallsOnly,
    href: `tel:${CONTACT.phoneCallsOnly}`,
    note: "Voice calls only. This line is not used for WhatsApp.",
    glyph: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z",
  },
];

const nextSteps = [
  "We read the message and check whether the work fits what the company does.",
  "If it does, we reply with questions or a short scope note.",
  "If it does not, we say so and, where possible, point to what would fit better.",
];

function SocialIcon({ label }: { label: string }) {
  if (label === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M12 1.6a10.4 10.4 0 0 0-3.29 20.27c.52.1.71-.23.71-.5v-1.94c-2.9.63-3.51-1.24-3.51-1.24-.47-1.21-1.16-1.53-1.16-1.53-.95-.65.07-.64.07-.64 1.05.08 1.6 1.08 1.6 1.08.93 1.6 2.45 1.14 3.05.87.09-.68.36-1.14.66-1.4-2.32-.27-4.76-1.16-4.76-5.16 0-1.14.41-2.07 1.07-2.8-.11-.27-.47-1.33.1-2.77 0 0 .88-.28 2.87 1.07a9.9 9.9 0 0 1 5.2 0c1.99-1.35 2.87-1.07 2.87-1.07.57 1.44.21 2.5.1 2.77.67.73 1.07 1.66 1.07 2.8 0 4.01-2.44 4.89-4.77 5.15.37.33.71.96.71 1.94v2.88c0 .28.19.61.72.5A10.4 10.4 0 0 0 12 1.6Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v10.75H3zM9.5 9.75h3.83v1.47h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76v5.47h-4v-4.85c0-1.16-.02-2.65-1.69-2.65-1.7 0-1.96 1.27-1.96 2.57v4.93h-4z" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* ═══ Masthead — statement left, live channels right ═══ */}
      <section className="relative overflow-hidden bg-background pt-[128px] pb-14 lg:pt-[176px] lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(1000px_520px_at_22%_-10%,rgba(183,139,69,0.2),transparent_70%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 grain" />
        <Container width="wide">
          <div className="flex items-center gap-4">
            <p className="label text-gold">{"// Contact"}</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <p className="label text-foreground-faint">Akatsi, Volta Region</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:col-span-7">
              <h1 className="max-w-[13ch] font-display text-[clamp(2.9rem,7vw,6.2rem)] leading-[0.94] font-medium tracking-[-0.032em] [overflow-wrap:break-word]">
                Tell us what the work <em className="display-accent">needs to do</em>
              </h1>
              <p className="mt-8 max-w-[50ch] text-[clamp(1.12rem,1.8vw,1.42rem)] leading-[1.5] text-foreground-subtle">
                Send the enquiry from this page, or contact the company directly. The enquiry is
                recorded so the team can respond, and a confirmation is sent to the email address you
                provide.
              </p>
            </div>

            {/* channels as live rows */}
            <div className="min-w-0 lg:col-span-5">
              <p className="label text-gold">Reach the company</p>
              <ul className="mt-4">
              {details.map((item) => (
                <li key={item.label} className="border-t border-line">
                  <a
                    href={item.href}
                    className="group flex items-start gap-4 py-5 transition-colors hover:bg-surface/40"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-line-strong/60 bg-surface/50 text-gold">
                      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path
                          d={item.glyph}
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="min-w-0">
                      <span className="label block text-foreground-faint">{item.label}</span>
                      <span className="mt-1.5 block truncate text-[1.12rem] font-semibold text-foreground">
                        {item.value}
                      </span>
                      <span className="mt-1 block text-[0.9rem] leading-6 text-foreground-subtle">
                        {item.note}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ Enquiry desk + registered details ═══ */}
      <section className="border-y border-line/70 bg-surface/25 section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* the desk */}
            <div className="lg:col-span-7">
              <div data-cursor-zone="white" className="elev-3d grain rounded-[22px] p-6 sm:p-10">
                <p className="label text-gold">Send a message</p>
                <h2 className="mt-4 font-display text-[clamp(1.95rem,3.4vw,2.75rem)] leading-[1.05] font-medium tracking-[-0.022em]">
                  Start with the problem.
                </h2>
                <p className="mt-4 max-w-[52ch] text-[1.02rem] leading-[1.7] text-foreground-subtle">
                  Include what the workflow does today, who it affects and any deadline you are
                  working to. A short, specific message gets a more useful reply.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </div>

            {/* registered details + profiles */}
            <div className="flex flex-col gap-10 lg:col-span-5">
              <div>
                <h2 className="font-display text-[clamp(1.75rem,3vw,2.35rem)] leading-[1.05] font-medium tracking-[-0.02em]">
                  Registered details
                </h2>
                <dl className="mt-6">
                  <div className="border-t border-line py-4">
                    <dt className="label text-foreground-faint">Business name</dt>
                    <dd className="mt-2 text-[1.05rem] font-semibold text-foreground">
                      {BRAND.name}
                    </dd>
                  </div>
                  <div className="border-t border-line py-4">
                    <dt className="label text-foreground-faint">Registration</dt>
                    <dd className="mt-2 text-[1.05rem] font-semibold text-foreground">
                      {CONTACT.registration}
                    </dd>
                    <dd className="mt-1.5 text-[0.92rem] leading-6 text-foreground-subtle">
                      {CONTACT.registrationNote}
                    </dd>
                  </div>
                  <div className="border-t border-line py-4">
                    <dt className="label text-foreground-faint">Address</dt>
                    <dd className="mt-2 text-[1.05rem] leading-6 text-foreground">
                      {CONTACT.address}
                    </dd>
                    <dd className="mt-1.5 text-[0.92rem] leading-6 text-foreground-faint">
                      The address is the registered business location. Contact the company before
                      travelling there.
                    </dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="font-display text-[1.65rem] leading-tight tracking-[-0.02em]">
                  Public profiles
                </h3>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {SOCIAL.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${item.label} (opens in a new tab)`}
                        title={item.label}
                        className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-line-strong/60 bg-surface/50 text-foreground transition-colors hover:border-gold/60 hover:text-gold"
                      >
                        <SocialIcon label={item.label} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ A real reply — numbered steps on sand ═══ */}
      <section data-cursor-zone="accent-band" className="gold-seam bg-accent section-pad text-accent-contrast">
        <Container width="wide">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="section-index text-accent-contrast/70">{"// What happens next"}</p>
              <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2.15rem,4.4vw,3.5rem)] leading-[1.0] font-medium tracking-[-0.025em]">
                A real reply, not an auto-response.
              </h2>
            </div>
            <p className="max-w-[42ch] text-[1.02rem] leading-[1.65] text-accent-contrast/80">
              Your enquiry is stored securely and the team is notified straight away. You receive a
              confirmation email with a reference you can quote. A reply comes from a person, not a
              queue.
            </p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-3">
            {nextSteps.map((item, i) => (
              <li key={item} className="border-t border-accent-contrast/25 pt-6">
                <p className="mono text-[0.72rem] tracking-[0.2em] text-accent-contrast/60">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 text-[1.05rem] leading-[1.7] text-accent-contrast/85">{item}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ═══ Closing ═══ */}
      <section className="bg-background section-pad-sm">
        <Container width="wide">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="max-w-[14ch] font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                Prefer to look around first?
              </h2>
              <p className="mt-5 max-w-[52ch] text-[1.02rem] leading-[1.7] text-foreground-subtle">
                The product pages describe what each product does and its current status. The
                services page explains how an engagement runs.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <ButtonLink href={ROUTES.products} variant="outline">
                View products
              </ButtonLink>
              <ButtonLink href={ROUTES.services} variant="outline">
                View services
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}