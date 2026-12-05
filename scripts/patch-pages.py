"""Table-driven text patches for the Forest LUXE page transformation.

Each entry is (label, [(old, new), ...]). Missing `old` strings are reported so
nothing is silently skipped.
"""
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

PATCHES = {
    "src/app/(site)/about/page.tsx": [
        (
            '<section className="bg-accent py-16 text-accent-contrast sm:py-20 lg:py-24">',
            '<section className="gold-seam bg-accent section-pad text-accent-contrast">',
        ),
        (
            '<section className="bg-background py-16 sm:py-20 lg:py-24">',
            '<section className="bg-background section-pad">',
        ),
        (
            '<section className="bg-surface-2 py-16 sm:py-20 lg:py-24">',
            '<section className="bg-surface-2 section-pad">',
        ),
        (
            '<section className="bg-surface py-16 sm:py-20 lg:py-24">',
            '<section className="bg-surface section-pad">',
        ),
        (
            '<section className="bg-accent py-16 text-accent-contrast sm:py-20 lg:py-24">',
            '<section className="bg-accent section-pad text-accent-contrast">',
        ),
        (
            '<div key={value.name} className="py-5">',
            '<div key={value.name} className="border-t border-line py-5 transition-colors hover:border-gold/50">',
        ),
        (
            '<div key={item.sector} className="py-5">',
            '<div key={item.sector} className="border-t border-line py-5 transition-colors hover:border-gold/50">',
        ),
        (
            '<div key={item.step} className="grid gap-1 py-5 sm:grid-cols-12 sm:gap-6">',
            '<div key={item.step} className="grid gap-1 border-t border-line py-5 transition-colors hover:border-gold/50 sm:grid-cols-12 sm:gap-6">',
        ),
        (
            '<h2 className="h2 max-w-[20ch] text-accent-contrast">No history we cannot evidence</h2>',
            '<h2 className="h2 max-w-[20ch] text-accent-contrast">No history we cannot evidence</h2>',
        ),
    ],
    "src/app/(site)/services/page.tsx": [
        (
            'import { ArrowLink, Container, PageHero, Prose } from "@/components/Page";',
            'import { ArrowLink, Container, Eyebrow, PageHero, Prose } from "@/components/Page";\nimport { WordReveal } from "@/components/WordReveal";',
        ),
        (
            '<section className="bg-surface py-16 sm:py-20 lg:py-24">',
            '<section className="bg-surface section-pad">',
        ),
        (
            '<section className="bg-background py-16 sm:py-20 lg:py-24">',
            '<section className="bg-background section-pad">',
        ),
        (
            '<section className="bg-surface-2 py-16 sm:py-20 lg:py-24">',
            '<section className="bg-surface-2 section-pad">',
        ),
        (
            '<section className="bg-background py-20 sm:py-24">',
            '<section className="bg-background section-pad">',
        ),
        (
            '<section className="bg-accent py-16 text-accent-contrast sm:py-20 lg:py-24">',
            '<section className="gold-seam bg-accent section-pad text-accent-contrast">',
        ),
        (
            '<div key={service.title} className="py-6">',
            '<div key={service.title} className="border-t border-line py-6 transition-colors hover:border-gold/60">',
        ),
        (
            '<p className="text-[0.8125rem] font-semibold text-foreground-faint">\n                          The problem\n                        </p>',
            '<p className="label text-gold/80">The problem</p>',
        ),
        (
            '<p className="text-[0.8125rem] font-semibold text-foreground-faint">\n                          What we do\n                        </p>',
            '<p className="label text-gold/80">What we do</p>',
        ),
        (
            '<p className="text-[0.8125rem] font-semibold text-foreground-faint">\n                          What changes\n                        </p>',
            '<p className="label text-gold/80">What changes</p>',
        ),
        (
            '<div key={item.step} className="grid gap-1 py-5 sm:grid-cols-12 sm:gap-6">',
            '<div key={item.step} className="grid gap-1 border-t border-accent-contrast/15 py-5 sm:grid-cols-12 sm:gap-6">',
        ),
        (
            '<div key={item.term} className="grid gap-1 py-5 sm:grid-cols-12 sm:gap-6">',
            '<div key={item.term} className="grid gap-1 border-t border-line py-5 transition-colors hover:border-gold/50 sm:grid-cols-12 sm:gap-6">',
        ),
    ],
    "src/app/(site)/work/page.tsx": [
        (
            '<section className="bg-accent py-16 text-accent-contrast sm:py-20 lg:py-24">',
            '<section className="gold-seam bg-accent section-pad text-accent-contrast">',
        ),
        (
            '<section className="bg-background py-16 sm:py-20 lg:py-24">',
            '<section className="bg-background section-pad">',
        ),
        (
            '<section className="bg-accent py-16 text-accent-contrast sm:py-20">',
            '<section className="gold-seam bg-accent section-pad text-accent-contrast">',
        ),
        (
            '<section key={product.slug} className="py-12 sm:py-16">',
            '<section key={product.slug} className="border-t border-line/70 py-12 first:border-t-0 sm:py-16">',
        ),
        (
            '<div key={item.title} className="grid gap-1 py-5 sm:grid-cols-12 sm:gap-6">',
            '<div key={item.title} className="grid gap-1 border-t border-line py-5 transition-colors hover:border-gold/50 sm:grid-cols-12 sm:gap-6">',
        ),
        (
            'className="group flex min-h-[132px] flex-col justify-between rounded-[var(--radius)] bg-surface p-5"',
            'className="group flex min-h-[132px] flex-col justify-between rounded-[var(--radius)] bg-surface p-5"',
        ),
        (
            'className="rounded-[8px] bg-surface-2 px-4 py-3"',
            'className="rounded-[12px] border border-line/70 bg-surface-2 px-4 py-3"',
        ),
    ],
    "src/app/(site)/resources/page.tsx": [
        (
            '<article className="group rounded-[var(--radius)] bg-surface p-5 transition-colors hover:bg-surface-2 sm:p-7">',
            '<article className="group rounded-[var(--radius)] border border-line/60 bg-surface p-5 transition-[background-color,border-color] hover:border-line-strong hover:bg-surface-2 sm:p-7">',
        ),
        (
            '<div className="mt-8 grid gap-8 rounded-[var(--radius)] bg-accent p-6 text-accent-contrast sm:p-9 lg:grid-cols-12 lg:items-center">',
            '<div className="gold-seam mt-8 grid gap-8 rounded-[var(--radius)] bg-accent p-6 text-accent-contrast sm:p-9 lg:grid-cols-12 lg:items-center">',
        ),
        (
            '<p className="text-[0.8125rem] font-semibold text-foreground-faint">',
            '<p className="label text-foreground-faint">',
        ),
    ],
    "src/app/(site)/resources/[slug]/page.tsx": [
        (
            '<li key={item.title} className="rounded-[var(--radius)] bg-surface p-5">',
            '<li key={item.title} className="rounded-[var(--radius)] border border-line/60 bg-surface p-5 transition-colors hover:border-line-strong">',
        ),
        (
            '<aside className="rounded-[var(--radius)] border-l-4 border-foreground bg-muted p-5">',
            '<aside className="rounded-[var(--radius)] border-l-2 border-gold bg-muted p-5">',
        ),
        (
            '<div className="mt-12 rounded-[var(--radius)] bg-background p-6 sm:p-8">',
            '<div className="gold-seam mt-12 rounded-[var(--radius)] border border-line/70 bg-background p-6 sm:p-8">',
        ),
        (
            '<span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 bg-gold" />',
            '<span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />',
        ),
    ],
    "src/app/(site)/founder/page.tsx": [
        (
            '<section className="bg-surface py-16 sm:py-20 lg:py-24">',
            '<section className="bg-surface section-pad">',
        ),
        (
            '<section className="bg-background py-16 sm:py-20 lg:py-24">',
            '<section className="bg-background section-pad">',
        ),
        (
            '<section className="bg-surface-2 py-16 sm:py-20 lg:py-24">',
            '<section className="bg-surface-2 section-pad">',
        ),
        (
            '<section className="bg-accent py-16 text-accent-contrast sm:py-20">',
            '<section className="gold-seam bg-accent section-pad text-accent-contrast">',
        ),
        (
            '<section className="bg-background py-20 sm:py-24">',
            '<section className="bg-background section-pad">',
        ),
        (
            '<div key={item.term} className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-6">',
            '<div key={item.term} className="grid gap-1 border-t border-line py-4 sm:grid-cols-12 sm:gap-6">',
        ),
        (
            '<div key={item.title} className="py-5">',
            '<div key={item.title} className="border-t border-line py-5 transition-colors hover:border-gold/50">',
        ),
        (
            '<div key={project.name} className="py-5">',
            '<div key={project.name} className="border-t border-line py-5 transition-colors hover:border-gold/50">',
        ),
        (
            '<li key={item.href} className="flex items-center justify-between gap-4 py-4">',
            '<li key={item.href} className="flex items-center justify-between gap-4 border-t border-accent-contrast/15 py-4">',
        ),
        (
            '<div className="relative aspect-[4/5] w-full bg-muted">',
            '<div className="elev relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius)] bg-muted">',
        ),
    ],
    "src/app/(site)/contact/page.tsx": [
        (
            '<section className="bg-surface py-16 sm:py-20 lg:py-24">',
            '<section className="bg-surface section-pad">',
        ),
        (
            '<section className="bg-accent py-16 text-accent-contrast sm:py-20 lg:py-24">',
            '<section className="gold-seam bg-accent section-pad text-accent-contrast">',
        ),
        (
            '<section className="bg-background py-20 sm:py-24">',
            '<section className="bg-background section-pad">',
        ),
        (
            '<div key={item.label} className="py-5">',
            '<div key={item.label} className="border-t border-line py-5">',
        ),
        (
            '<div className="mt-8 bg-muted p-5">',
            '<div className="mt-8 rounded-[var(--radius)] border border-line/70 bg-muted p-5">',
        ),
        (
            '<div className="mt-6 bg-background p-5">',
            '<div className="mt-6 rounded-[var(--radius)] border border-line/70 bg-background p-5">',
        ),
        (
            '<span className="text-[0.8125rem] font-semibold text-foreground-faint">',
            '<span className="label text-foreground-faint">',
        ),
        (
            '<p className="text-[0.8125rem] font-semibold text-foreground-faint">',
            '<p className="label text-foreground-faint">',
        ),
        (
            '<span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 bg-gold" />',
            '<span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />',
        ),
    ],
    "src/app/(site)/privacy/page.tsx": [
        (
            '<section className="bg-surface pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pb-24">',
            '<section className="bg-surface pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pb-24">',
        ),
        (
            '<div className="border-l-4 border-foreground bg-muted p-5 sm:p-6">',
            '<div className="rounded-[var(--radius)] border-l-2 border-gold bg-muted p-5 sm:p-6">',
        ),
        (
            '<div className="mt-12 bg-background p-6">',
            '<div className="gold-seam mt-12 rounded-[var(--radius)] border border-line/70 bg-background p-6">',
        ),
        (
            '<details className="group rounded-[var(--radius)] bg-surface p-4 lg:hidden">',
            '<details className="group rounded-[var(--radius)] border border-line/70 bg-surface p-4 lg:hidden">',
        ),
        (
            '<p className="text-[0.8125rem] font-semibold text-foreground-faint">',
            '<p className="label text-foreground-faint">',
        ),
    ],
    "src/app/(site)/products/page.tsx": [
        (
            '<section className="bg-background pt-2.5">',
            '<section className="bg-background pt-2.5">',
        ),
    ],
}


def main() -> int:
    missing = 0
    for rel, pairs in PATCHES.items():
        path = ROOT / rel
        text = path.read_text(encoding="utf-8")
        changed = 0
        for old, new in pairs:
            if old == new:
                continue
            if old not in text:
                print(f"MISS {rel}: {old[:70]!r}")
                missing += 1
                continue
            text = text.replace(old, new)
            changed += 1
        if changed:
            path.write_text(text, encoding="utf-8", newline="\n")
        print(f"OK   {rel}: {changed} replacements")
    return 1 if missing else 0


if __name__ == "__main__":
    sys.exit(main())
