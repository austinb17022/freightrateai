"use client";

import { useMemo, useState } from "react";

// tiny icon components (no extra libs)
const Truck = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M3 6h10v8H3V6Zm10 3h3l3 3v2h-6V9Z" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="17" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const Gauge = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M4 13a8 8 0 1116 0" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 13l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const Dollar = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path d="M12 3v18M16.5 7.5a3.5 3.5 0 00-3.5-3.5h-1a3.5 3.5 0 000 7h2a3.5 3.5 0 010 7h-1a3.5 3.5 0 01-3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

export default function Dashboard() {
  // Demo state
  const [miles, setMiles] = useState(750);
  const [weight, setWeight] = useState(28000);
  const [marginPct, setMarginPct] = useState(12);

  // Demo math (swap for real logic later)
  const base = useMemo(() => miles * 2.15, [miles]);
  const fuel = useMemo(() => miles * 0.42, [miles]);
  const accessorial = useMemo(() => (weight / 1000) * 1.35, [weight]);
  const subtotal = base + fuel + accessorial;
  const margin = useMemo(() => (subtotal * marginPct) / 100, [subtotal, marginPct]);
  const total = subtotal + margin;
  const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100">
      {/* top nav */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-slate-900/40 border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-white/10 ring-1 ring-white/20 grid place-items-center">
              <Truck className="h-5 w-5 text-teal-300" />
            </div>
            <span className="font-semibold tracking-tight">FreightRateAI</span>
            <span className="ml-3 rounded-full bg-teal-300/10 px-2.5 py-0.5 text-xs text-teal-300 ring-1 ring-inset ring-teal-300/30">
              Demo
            </span>
          </div>
          <a href="/" className="text-sm text-slate-300 hover:text-white">Back to Home</a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {/* headline */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold">
            Real-time quoting dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Lane-aware base, fuel surcharge, accessorials, and margin — previewed instantly.
          </p>
        </div>

        {/* stat tiles */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatTile label="Base" value={money(base)} icon={<Truck className="h-5 w-5" />} />
          <StatTile label="Fuel" value={money(fuel)} icon={<Gauge className="h-5 w-5" />} />
          <StatTile label="Accessorial" value={money(accessorial)} icon={<Dollar className="h-5 w-5" />} />
          <StatTile
            label="Total"
            value={money(total)}
            highlight
            icon={<Dollar className="h-5 w-5" />}
          />
        </div>

        {/* content */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* inputs card */}
          <section className="glass-card p-6">
            <h2 className="text-lg font-medium mb-4">Inputs</h2>
            <div className="space-y-6">
              <Field
                label={`Miles: ${miles.toLocaleString()}`}
                help="Estimated loaded miles for this shipment."
              >
                <input
                  type="range"
                  min={0}
                  max={2500}
                  value={miles}
                  onChange={(e) => setMiles(Number(e.target.value))}
                  className="range"
                />
              </Field>

              <Field
                label={`Weight (lbs): ${weight.toLocaleString()}`}
                help="Total weight of freight."
              >
                <input
                  type="range"
                  min={0}
                  max={45000}
                  step={100}
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="range"
                />
              </Field>

              <Field
                label={`Margin: ${marginPct}%`}
                help="Your markup on the subtotal."
              >
                <input
                  type="range"
                  min={0}
                  max={30}
                  step={1}
                  value={marginPct}
                  onChange={(e) => setMarginPct(Number(e.target.value))}
                  className="range"
                />
              </Field>
            </div>
          </section>

          {/* breakdown card */}
          <section className="glass-card p-6">
            <h2 className="text-lg font-medium mb-4">Breakdown</h2>

            <div className="divide-y divide-white/10">
              <Row label="Base" value={money(base)} />
              <Row label="Fuel" value={money(fuel)} />
              <Row label="Accessorial" value={money(accessorial)} />
              <Row label={`Margin (${marginPct}%)`} value={money(margin)} />
              <Row label="Total" value={money(total)} bold />
            </div>

            <div className="mt-6 flex gap-3">
              <button className="btn-primary">Save quote</button>
              <button className="btn-ghost">Export</button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

/* --- UI pieces --- */

function StatTile({
  label,
  value,
  icon,
  highlight = false,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <div
      className={`glass-card p-4 flex items-center justify-between ${
        highlight ? "ring-1 ring-teal-300/40 bg-teal-300/10" : ""
      }`}
    >
      <div>
        <div className="text-xs uppercase tracking-wide text-slate-300">{label}</div>
        <div className="mt-1 text-xl font-semibold">{value}</div>
      </div>
      <div className="h-9 w-9 rounded-lg bg-white/10 grid place-items-center text-teal-300">
        {icon}
      </div>
    </div>
  );
}

function Field({
  label,
  help,
  children,
}: {
  label: string;
  help?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-200">{label}</span>
        {help ? <span className="text-xs text-slate-400">{help}</span> : null}
      </div>
      {children}
    </div>
  );
}

function Row({ label, value, bold = false }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className={`text-sm ${bold ? "font-semibold" : "text-slate-300"}`}>{label}</span>
      <span className={`tabular-nums ${bold ? "text-lg font-semibold" : ""}`}>{value}</span>
    </div>
  );
}
