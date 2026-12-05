import Link from "next/link";
import { Container } from "@/components/Page";
import { ParticleSculpt } from "@/components/ParticleSculpt";
import { SiteChrome } from "@/components/SiteChrome";
import { ButtonLink } from "@/components/ui/Button";
import { ROUTES } from "@/lib/brand";

const links = [
  { label: "Home", href: ROUTES.home, glyph: "01" },
  { label: "Products", href: ROUTES.products, glyph: "02" },
  { label: "Services", href: ROUTES.services, glyph: "03" },
  { label: "Work", href: ROUTES.work, glyph: "04" },
  { label: "Contact", href: ROUTES.contact, glyph: "05" },
];

export default function NotFound() {
  return (
    <SiteChrome>
      {/* ═══ Lost signal — a branded full-viewport stage ═══ */}
      <section
        data-spotlight
        className="relative flex min-h-[100svh] flex-col overflow-hidden bg-background pt-[92px]"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <ParticleSculpt className="h-full w-full" density={0.8} />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,rgba(8,37,29,0)_35%,rgba(8,37,29,0.6)_100%)]" />
          <div className="absolute inset-x-0 bottom-0 h-[58%] bg-[linear-gradient(180deg,rgba(8,37,29,0)_0%,rgba(8,37,29,0.78)_55%,rgba(8,37,29,0.94)_100%)]" />
          <div className="absolute inset-0 grain" />
        </div>

        {/* the numeral as architecture */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[8%] flex justify-center">
          <span className="font-display text-[clamp(11rem,30vw,26rem)] leading-[0.8] font-medium tracking-[-0.05em] text-foreground/[0.09] select-none">
            404
          </span>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-end">
          <Container width="wide">
            <div className="flex items-center gap-4">
              <p className="label text-gold">{"// Lost signal"}</p>
              <span aria-hidden="true" className="h-px w-16 bg-line" />
              <p className="label text-foreground-faint">Error 404</p>
            </div>

            <h1 className="mt-8 max-w-[14ch] font-display text-[clamp(2.9rem,7vw,6.2rem)] leading-[0.94] font-medium tracking-[-0.032em]">
              This page does not <em className="display-accent">exist.</em>
            </h1>

            <p className="mt-7 max-w-[52ch] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-[1.6] text-foreground-subtle">
              The address may be mistyped, or the page may have moved. Nothing was lost — the links
              below lead to what the site actually contains.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href={ROUTES.home} size="lg" className="btn-shine">
                Go to the homepage
              </ButtonLink>
              <ButtonLink href={ROUTES.contact} variant="ghost" size="lg" className="glass">
                Contact BloomCore
              </ButtonLink>
            </div>
          </Container>

          {/* site sections rail */}
          <div className="relative mt-12 border-t border-white/10 bg-background/35 backdrop-blur-md">
            <Container width="wide">
              <div className="flex items-center gap-4 py-4">
                <p className="label text-foreground-faint">Site sections</p>
                <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
              </div>
              <ul className="grid grid-cols-2 gap-px pb-8 sm:grid-cols-3 lg:grid-cols-5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex h-full items-baseline gap-3 border-t border-white/10 py-4 transition-colors hover:bg-white/[0.06] lg:px-3"
                    >
                      <span className="mono text-[0.72rem] tracking-[0.18em] text-gold">
                        {link.glyph}
                      </span>
                      <span className="font-display text-[1.35rem] leading-none text-foreground">
                        {link.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="ml-auto text-gold opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}