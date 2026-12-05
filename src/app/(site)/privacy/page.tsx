import type { Metadata } from "next";
import { ArrowLink, Container } from "@/components/Page";
import { ButtonLink } from "@/components/ui/Button";
import { BRAND, CONTACT, ROUTES } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How BloomCore handles personal data.: what this website collects, optional analytics, how email enquiries are used, retention and your rights.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy — ${BRAND.name}`,
    url: "/privacy",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: BRAND.name }],
    description:
      "What this website collects, optional analytics, how enquiries are used, retention and your rights under Ghana's Data Protection Act.",
  },
};

const sections = [
  {
    id: "who-we-are",
    title: "Who is responsible",
    body: [
      `${BRAND.name} is a business name registered in Ghana under ${CONTACT.registration}. The company is the controller for personal data it collects through this website and through direct enquiries.`,
      `Contact for any privacy question or request: ${CONTACT.email}. Postal address: ${CONTACT.address}.`,
    ],
  },
  {
    id: "what-this-site-collects",
    title: "What this website collects",
    body: [
      "This website has no user accounts, no advertising tracker and no profiling cookie. Reading a page does not require you to provide any personal data.",
      "When you send the enquiry form, the details you enter — your name, email address and anything else you choose to provide — are transmitted to BloomCore Technologies over HTTPS and stored in the company's own enquiry records so the team can respond. An automated acknowledgement is sent to your email address, and the company is notified of the new enquiry. You can also contact the company by email, telephone or WhatsApp instead.",
      "Optional analytics. The site uses Google Tag Manager with Google Analytics 4. A small panel asks whether analytics may load, and nothing is requested from Google until you choose Allow analytics. When allowed, it records page views and aggregate interactions such as product link clicks. The site does not send your name, email address, telephone number, message content or other form field values to analytics. You can keep it off and still use every page.",
      "The site is served over HTTPS. The hosting provider processes standard technical request data, such as the requested page, the time of the request and the network address it came from, in order to deliver the page and keep the service secure. That processing is carried out by the hosting provider under its own terms.",
      "The site stores two preferences in your browser: your light or dark theme choice, and your analytics choice. Neither is sent to BloomCore Technologies. Analytics cookies are set only after you allow analytics; choosing Keep off leaves them unset. You can change or withdraw your choice at any time through Analytics settings in the footer. Withdrawing consent stops further measurement and clears the analytics cookies this site can remove. If this changes, this notice will be updated before the change takes effect.",
    ],
  },
  {
    id: "enquiries",
    title: "When you contact us",
    body: [
      "If you send the website enquiry form, an email or a WhatsApp message, we receive what you choose to send: your name, contact details, the content of the message and any attachments. For the website form, we also record the page you sent it from and standard campaign labels if you arrived through a link that carries them. We do not record browser fingerprints.",
      "We use that information to answer your enquiry, to assess whether the work is something the company can take on, and to keep a record of the conversation. We do not add you to a marketing list, and we do not sell or rent contact details.",
      "Where an enquiry leads to a contract, the information needed to deliver and invoice the work is kept for as long as the engagement and any statutory record-keeping obligation require.",
    ],
  },
  {
    id: "lawful-basis",
    title: "Basis for processing",
    body: [
      "Ghana's Data Protection Act, 2012 (Act 843) sets out the conditions under which personal data may be processed. In practice, the company relies on your consent when you choose to make contact, on the steps needed to prepare or perform a contract, and on the company's legitimate interest in responding to enquiries and keeping business records.",
      "Where processing depends on consent, you can withdraw it at any time by writing to the address above. Withdrawing consent does not affect processing that already took place.",
    ],
  },
  {
    id: "sharing",
    title: "Who else sees it",
    body: [
      "Enquiry correspondence is held in the company's email account and, where relevant, in the company's own project records. Access is limited to the people who need it to respond or to deliver the work.",
      "Service providers used to run the business — email hosting, website hosting and, where applicable, accounting — process data on the company's instructions. We do not share personal data with third parties for their own marketing.",
      "When you allow analytics, Google processes measurement data as a service provider under its own terms. Google may process that data outside Ghana. The site's own analytics code sends page and product labels, not form contents or contact details.",
      "We may disclose information where the law requires it, or where it is necessary to establish or defend a legal claim.",
    ],
  },
  {
    id: "retention",
    title: "How long it is kept",
    body: [
      "Enquiries that do not lead to work are kept only as long as needed to deal with the enquiry and any follow-up, then deleted.",
      "Records relating to a contract, an invoice or a payment are kept for the period required by applicable Ghanaian law and for as long as a legal claim could reasonably be brought.",
      "You can ask for earlier deletion of correspondence that is not subject to a legal retention obligation.",
    ],
  },
  {
    id: "transfers",
    title: "Storage location and transfers",
    body: [
      "The company operates from Ghana. Some service providers used for email or hosting may store data outside Ghana. Where that happens, the company takes reasonable steps to ensure the provider applies appropriate safeguards, and will describe the arrangement on request.",
      "This notice does not claim that a specific transfer mechanism has been approved by any authority.",
    ],
  },
  {
    id: "rights",
    title: "Your rights",
    body: [
      "Under Act 843 you may ask what personal data the company holds about you, request a copy, ask for inaccurate data to be corrected, object to processing, or ask for data to be deleted where there is no overriding legal reason to keep it.",
      "Send the request to the email address above. We may ask for enough information to confirm your identity before acting, so that one person cannot obtain another person's data.",
      "If you are not satisfied with the response, you may complain to the Data Protection Commission of Ghana. This notice does not claim that the company is registered with the Commission, and it does not describe any approval by the Commission.",
    ],
  },
  {
    id: "children",
    title: "Children",
    body: [
      "This website is intended for organisations and adults making business enquiries. It is not directed at children, and the company does not knowingly collect personal data from children through this site.",
      "Where a product is used in a school, the school is responsible for the data it enters and for the consent it obtains. Product-specific arrangements are agreed with the institution, not described here.",
    ],
  },
  {
    id: "security",
    title: "Security",
    body: [
      "Access to company systems is restricted to the people who need it, protected by authentication, and reviewed when someone leaves a role. Correspondence and project records are kept in accounts controlled by the company.",
      "No system is perfectly secure. If a breach occurs that is likely to affect your rights, the company will notify affected people and the relevant authority as required by applicable law.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this notice",
    body: [
      "This notice is reviewed when the way the company handles data changes — for example, if the enquiry process changes or a client portal is added.",
      "The effective date below records when the current text was published. Material changes will be reflected here rather than in a separate document.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      {/* ═══ Document masthead — legal typography ═══ */}
      <section className="relative overflow-hidden border-b border-line/70 bg-background pt-[128px] pb-12 lg:pt-[176px] lg:pb-14">
        <div aria-hidden="true" className="absolute inset-0 grain" />
        <Container width="wide">
          <div className="flex items-center gap-4">
            <p className="label text-gold">Document</p>
            <span aria-hidden="true" className="h-px flex-1 bg-line" />
            <p className="label text-foreground-faint">Privacy</p>
          </div>

          <h1 className="mt-10 max-w-[18ch] font-display text-[clamp(2.75rem,6.2vw,5.4rem)] leading-[0.96] font-medium tracking-[-0.03em]">
            How BloomCore handles personal data.
          </h1>

          <p className="mt-8 max-w-[58ch] font-display text-[clamp(1.2rem,2vw,1.65rem)] leading-[1.35] text-foreground-subtle">
            This notice covers this website and direct enquiries to the company. It is written to be
            read, not to hide behind legal phrasing.
          </p>

          {/* document meta bar */}
          <dl className="mt-10 grid gap-px border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Effective date", "11 November 2026"],
              ["Scope", "Website & enquiries"],
              ["Controller", BRAND.name],
              ["Framework", "Act 843"],
            ].map(([term, value]) => (
              <div key={term} className="border-b border-line px-1 py-5 lg:px-6">
                <dt className="label text-foreground-faint">{term}</dt>
                <dd className="mt-2 text-[1.02rem] font-semibold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ═══ Document body — contents rail + reading column ═══ */}
      <section className="bg-background section-pad">
        <Container width="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* contents rail */}
            <aside className="lg:col-span-3">
              <div className="sticky top-28">
                <p className="label text-gold">Contents</p>
                <ol className="mt-5">
                  {sections.map((section, i) => (
                    <li key={section.id} className="border-t border-line">
                      <a
                        href={`#${section.id}`}
                        className="flex items-baseline gap-3 py-3 text-[0.95rem] text-foreground-subtle transition-colors hover:text-gold"
                      >
                        <span className="mono text-[0.72rem] tracking-[0.16em] text-gold">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
                <div className="mt-6 border-t border-line pt-4">
                  <p className="label text-foreground-faint">Effective date</p>
                  <p className="mt-2 text-[0.98rem] text-foreground">11 November 2026</p>
                </div>
              </div>
            </aside>

            {/* reading column */}
            <div className="lg:col-span-8">
              {/* status note */}
              <aside className="rounded-[14px] border border-gold/35 bg-gold/[0.07] px-6 py-5">
                <p className="label text-gold">Status of this notice</p>
                <p className="mt-2.5 text-[0.98rem] leading-[1.75] text-foreground-subtle">
                  This notice describes the company&apos;s current practice. It has not yet been
                  reviewed by a Ghanaian legal practitioner, and it should not be read as a
                  statement that every requirement of Act 843 has been formally satisfied. The
                  company intends to obtain that review and to update this page when it is complete.
                </p>
              </aside>

              <div className="mt-12 flex flex-col gap-12">
                {sections.map((section, i) => (
                  <section key={section.id} id={section.id} className="scroll-mt-28">
                    <div className="grid gap-4 border-t border-line pt-6 lg:grid-cols-[4.5rem_1fr] lg:gap-8">
                      <p className="font-display text-[2.4rem] leading-[0.8] text-gold/45">
                        {String(i + 1).padStart(2, "0")}
                      </p>
                      <div>
                        <h2 className="font-display text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.1] font-medium tracking-[-0.022em]">
                          {section.title}
                        </h2>
                        <div className="mt-5 flex max-w-[68ch] flex-col gap-4 text-[1.04rem] leading-[1.8] text-foreground-subtle">
                          {section.body.map((paragraph) => (
                            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ═══ Closing ═══ */}
      <section className="border-t border-line/70 bg-surface/25 section-pad">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="max-w-[15ch] font-display text-[clamp(2.05rem,4vw,3.25rem)] leading-[1.02] font-medium tracking-[-0.025em]">
                Ask before you assume
              </h2>
              <p className="mt-6 max-w-[54ch] text-[1.05rem] leading-[1.75] text-foreground-subtle">
                If something here is unclear, or you want to know what data the company holds about
                you, write to {CONTACT.email}. A specific question gets a specific answer.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("Privacy question")}`}>
                  Email a privacy question
                </ButtonLink>
                <ButtonLink href={ROUTES.contact} variant="outline">
                  All contact details
                </ButtonLink>
              </div>
              <p className="mt-6">
                <ArrowLink href={ROUTES.about}>About BloomCore Technologies</ArrowLink>
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}