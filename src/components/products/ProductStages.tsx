import { cn } from "@/lib/utils";

/**
 * Product stages — three deliberately different visual presentations.
 *
 * Each stage is built from the product's own function, not from one shared
 * card with a different title:
 *
 *   SchemeKnit — a curriculum workspace: a scheme of learning sheet feeding
 *     structured, indicator-focused lesson plans. Layered document planes in
 *     perspective, warm-paper surfaces.
 *   MaaCash — a financial operations board: locations, roles, mobile-money
 *     and susu modules with a recorded approval flow and a role/permission
 *     matrix. No amounts, transactions or results are drawn.
 *   TillProof — an in-development retail blueprint: wireframe panels on a
 *     technical grid, dashed construction frames and status stamps. Nothing
 *     here implies the product is released.
 */

/* ───────────────────────── SchemeKnit ───────────────────────── */

function Sheet({
  className,
  children,
  delay,
}: {
  className?: string;
  children: React.ReactNode;
  delay?: string;
}) {
  return (
    <div
      className={cn(
        "absolute rounded-[10px] border border-[#c8b591]/70 bg-[#f7f0df] text-[#2b3a2f] shadow-[0_34px_70px_-30px_rgba(20,14,2,0.55)]",
        className,
      )}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}

export function SchemeKnitStage({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative h-[420px] overflow-hidden rounded-[20px] border border-line-strong/50 bg-[radial-gradient(120%_120%_at_20%_0%,rgba(216,193,154,0.16),transparent_60%)] sm:h-[520px]",
        className,
      )}
    >
      {/* technical grid ground */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(rgba(216,193,154,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(216,193,154,0.16)_1px,transparent_1px)] [background-size:38px_38px]"
      />
      <div aria-hidden="true" className="absolute inset-0 grain" />

      <div
        className="absolute inset-0"
        style={{ perspective: "1400px", perspectiveOrigin: "60% 40%" }}
      >
        {/* Sheet 1 — the scheme of learning (source document) */}
        <Sheet className="top-[8%] left-[4%] w-[62%] rotate-[-4deg]" delay="0ms">
          <div className="flex items-center justify-between border-b border-[#c8b591]/70 px-3.5 py-2">
            <p className="mono text-[9px] tracking-[0.18em] text-[#6b5c3c] uppercase">
              Scheme of learning
            </p>
            <p className="mono text-[9px] tracking-[0.14em] text-[#6b5c3c] uppercase">Term 2</p>
          </div>
          <div className="flex flex-col gap-1.5 p-3.5">
            {[
              ["Week 1", "Input and processing"],
              ["Week 2", "Spreadsheet models"],
              ["Week 3", "Data representation"],
              ["Week 4", "Algorithms in context"],
            ].map(([week, strand]) => (
              <div
                key={week}
                className="flex items-center gap-3 rounded-[6px] border border-[#c8b591]/60 bg-[#efe5cd]/70 px-2.5 py-1.5"
              >
                <span className="mono text-[8.5px] tracking-[0.12em] text-[#8a7546] uppercase">
                  {week}
                </span>
                <span className="truncate text-[10.5px] font-medium text-[#2b3a2f]">{strand}</span>
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#b78b45]" />
              </div>
            ))}
          </div>
        </Sheet>

        {/* Sheet 2 — generated lesson plan (front, slightly turned) */}
        <Sheet
          className="right-[3%] bottom-[7%] w-[66%] rotate-[3.5deg] bg-[#fffaef]"
          delay="120ms"
        >
          <div className="flex items-center justify-between border-b border-[#c8b591]/70 px-3.5 py-2">
            <p className="mono text-[9px] tracking-[0.18em] text-[#6b5c3c] uppercase">
              Lesson plan · Week 4
            </p>
            <span className="rounded-full bg-[#1c4433] px-2 py-0.5 text-[8.5px] font-semibold tracking-[0.12em] text-[#f7f0df] uppercase">
              Reviewed
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 p-3.5">
            <div className="col-span-2 rounded-[6px] border border-[#c8b591]/60 bg-[#f2e9d3]/60 p-2">
              <p className="mono text-[8px] tracking-[0.16em] text-[#8a7546] uppercase">
                Learning indicators
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {["Indicator 1.2", "Indicator 1.4", "Indicator 2.1"].map((i) => (
                  <span
                    key={i}
                    className="rounded-full border border-[#b78b45]/50 bg-[#b78b45]/12 px-2 py-0.5 text-[8.5px] font-semibold text-[#6b5c3c]"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
            {[
              ["Starter", "5 min"],
              ["Activity", "20 min"],
              ["Practice", "15 min"],
              ["Review", "5 min"],
            ].map(([label, time]) => (
              <div
                key={label}
                className="rounded-[6px] border border-[#c8b591]/60 bg-[#efe5cd]/50 px-2 py-1.5"
              >
                <p className="text-[9.5px] font-semibold text-[#2b3a2f]">{label}</p>
                <p className="mono text-[8px] tracking-[0.12em] text-[#8a7546]">{time}</p>
              </div>
            ))}
          </div>
        </Sheet>

        {/* Sheet 3 — export strip */}
        <Sheet className="bottom-[16%] left-[8%] w-[34%] rotate-[-8deg]" delay="240ms">
          <div className="flex items-center gap-2.5 px-3 py-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[#1c4433] text-[10px] font-bold text-[#f7f0df]">
              PDF
            </span>
            <div>
              <p className="text-[10px] font-semibold text-[#2b3a2f]">Export ready</p>
              <p className="mono text-[8px] tracking-[0.12em] text-[#8a7546] uppercase">
                Print · submit
              </p>
            </div>
          </div>
        </Sheet>
      </div>

      <p className="absolute bottom-3.5 left-4 z-10 mono text-[9px] tracking-[0.22em] text-[#e6d8b6]/70 uppercase">
        Scheme → structured plans → export
      </p>
    </div>
  );
}

/* ───────────────────────── MaaCash ───────────────────────── */

const MODULES = [
  { name: "Locations", note: "Multi-location workspace" },
  { name: "Staff & roles", note: "Administration and permissions" },
  { name: "Mobile money", note: "Recorded operations" },
  { name: "Susu collection", note: "Savings workflows" },
];

const FLOW = ["Record", "Review", "Approve", "Report"];

const ROLE_MATRIX: Array<[string, boolean[]]> = [
  ["Owner", [true, true, true, true]],
  ["Manager", [true, true, true, false]],
  ["Staff", [true, false, false, false]],
];

export function MaaCashStage({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative h-[420px] overflow-hidden rounded-[20px] border border-[#c9b98f]/35 bg-[linear-gradient(160deg,#f6efdd,#e9ddbf)] text-[#22342a] sm:h-[520px]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(34,52,42,0.10)_1px,transparent_1px),linear-gradient(90deg,rgba(34,52,42,0.10)_1px,transparent_1px)] [background-size:34px_34px]"
      />
      <div aria-hidden="true" className="absolute inset-0 grain" />

      <div className="relative flex h-full flex-col gap-3 p-4 sm:p-5">
        {/* Console header */}
        <div className="flex items-center gap-3 rounded-[12px] border border-[#22342a]/12 bg-[#fffaf0]/80 px-3.5 py-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#22342a]/25" />
            <span className="h-2 w-2 rounded-full bg-[#22342a]/25" />
            <span className="h-2 w-2 rounded-full bg-[#22342a]/25" />
          </span>
          <p className="mono text-[9px] tracking-[0.2em] text-[#5c6b5f] uppercase">
            MaaCash · Operations workspace
          </p>
          <span className="ml-auto rounded-full bg-[#1c4433] px-2.5 py-1 text-[8.5px] font-semibold tracking-[0.14em] text-[#f7f0df] uppercase">
            Representative
          </span>
        </div>

        {/* Module tiles — a dimensional row with staggered depth */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {MODULES.map((m, i) => (
            <div
              key={m.name}
              className={cn(
                "rounded-[11px] border border-[#22342a]/12 bg-[#fffaf0]/85 px-3 py-2.5 shadow-[0_18px_36px_-24px_rgba(34,52,42,0.5)]",
                i % 2 === 1 ? "translate-y-1.5" : "",
              )}
            >
              <p className="mono text-[8px] tracking-[0.18em] text-[#8a7546] uppercase">
                0{i + 1}
              </p>
              <p className="mt-1 text-[11px] leading-tight font-semibold text-[#22342a]">
                {m.name}
              </p>
              <p className="mt-0.5 text-[9px] leading-snug text-[#5c6b5f]">{m.note}</p>
            </div>
          ))}
        </div>

        {/* Approval flow — the recorded path each operation takes */}
        <div className="rounded-[12px] border border-[#22342a]/12 bg-[#fffaf0]/70 p-3">
          <p className="mono text-[8.5px] tracking-[0.2em] text-[#5c6b5f] uppercase">
            Recorded workflow
          </p>
          <div className="mt-2.5 flex items-center gap-1.5">
            {FLOW.map((step, i) => (
              <div key={step} className="flex flex-1 items-center gap-1.5">
                <div className="flex-1 rounded-[8px] border border-[#1c4433]/25 bg-[#1c4433]/8 px-2 py-1.5 text-center">
                  <p className="text-[9.5px] font-semibold text-[#22342a]">{step}</p>
                </div>
                {i < FLOW.length - 1 && (
                  <span aria-hidden="true" className="text-[10px] text-[#b78b45]">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Role / permission matrix */}
        <div className="flex-1 overflow-hidden rounded-[12px] border border-[#22342a]/12 bg-[#fffaf0]/85">
          <div className="grid grid-cols-[1.2fr_repeat(4,0.7fr)] border-b border-[#22342a]/10 px-3 py-1.5">
            <p className="mono text-[8px] tracking-[0.16em] text-[#5c6b5f] uppercase">Role</p>
            {["Record", "Review", "Approve", "Report"].map((h) => (
              <p
                key={h}
                className="mono text-center text-[8px] tracking-[0.12em] text-[#5c6b5f] uppercase"
              >
                {h}
              </p>
            ))}
          </div>
          {ROLE_MATRIX.map(([role, flags]) => (
            <div
              key={role}
              className="grid grid-cols-[1.2fr_repeat(4,0.7fr)] items-center border-b border-[#22342a]/8 px-3 py-1.5 last:border-0"
            >
              <p className="text-[10px] font-semibold text-[#22342a]">{role}</p>
              {flags.map((on, i) => (
                <span key={i} className="flex justify-center">
                  <span
                    className={cn(
                      "flex h-3.5 w-3.5 items-center justify-center rounded-full text-[8px]",
                      on ? "bg-[#1c4433] text-[#f7f0df]" : "border border-[#22342a]/25 text-transparent",
                    )}
                  >
                    ✓
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── TillProof ───────────────────────── */

const TILL_MODULES = [
  { name: "Owner visibility", note: "Remote view across shops and tills" },
  { name: "Controlled pricing", note: "Price authority held outside the shop floor" },
  { name: "Cash accountability", note: "Every shift attributable" },
  { name: "Traceable stock", note: "Movement recorded from shelf to sale" },
];

export function TillProofStage({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative h-[420px] overflow-hidden rounded-[20px] border border-dashed border-gold/45 bg-[linear-gradient(180deg,rgba(27,77,59,0.28),rgba(8,37,29,0.55))] sm:h-[520px]",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(216,193,154,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(216,193,154,0.12)_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <div aria-hidden="true" className="absolute inset-0 grain" />

      {/* construction frame */}
      <div
        aria-hidden="true"
        className="absolute inset-5 rounded-[12px] border border-dashed border-gold/30"
      />
      <div
        aria-hidden="true"
        className="absolute top-5 left-5 h-3 w-3 border-t border-l border-gold/60"
      />
      <div
        aria-hidden="true"
        className="absolute right-5 bottom-5 h-3 w-3 border-r border-b border-gold/60"
      />

      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mono text-[9px] tracking-[0.24em] text-gold/80 uppercase">
              Retail operations · blueprint
            </p>
            <p className="mt-2 font-display text-[clamp(1.4rem,2.6vw,2.1rem)] leading-none text-foreground">
              Electrical shop oversight
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gold/50 px-3 py-1.5 mono text-[9px] tracking-[0.18em] text-gold uppercase">
            <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
            In development
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {TILL_MODULES.map((m, i) => (
            <div
              key={m.name}
              className="rounded-[10px] border border-dashed border-foreground/25 bg-background/35 px-3.5 py-3"
            >
              <div className="flex items-center gap-2">
                <span className="mono text-[8px] tracking-[0.18em] text-gold/80">
                  TP-0{i + 1}
                </span>
                <span className="h-px flex-1 bg-foreground/15" />
              </div>
              <p className="mt-1.5 text-[11px] leading-tight font-semibold text-foreground">
                {m.name}
              </p>
              <p className="mt-1 text-[9px] leading-snug text-foreground-subtle">{m.note}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-foreground/10">
            <div className="h-full w-[35%] rounded-full bg-gold/70" />
          </div>
          <p className="mono text-[8.5px] tracking-[0.18em] text-foreground-subtle uppercase">
            Build in progress
          </p>
        </div>
      </div>
    </div>
  );
}

export function ProductStage({
  product,
  className,
}: {
  product: "schemeknit" | "maacash" | "tillproof";
  className?: string;
}) {
  if (product === "schemeknit") return <SchemeKnitStage className={className} />;
  if (product === "maacash") return <MaaCashStage className={className} />;
  return <TillProofStage className={className} />;
}