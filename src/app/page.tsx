// src/app/page.tsx
import Link from "next/link";
import { ArrowRight, Gauge, DollarSign, Boxes } from "lucide-react";

export default function Home() {
  // Demo numbers (we’ll wire these up later)
  const base = 823.45;
  const fuel = 45.87;
  const accessorial = 30.0;
  const margin = 99.3;
  const total = base + fuel + accessorial + margin;

  return (
    <main className="min-h-screen relative overflow-hidden bg-slate-900 text-white">
      {/* =================== Animated Glow =================== */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div
          className="
            absolute left-1/2 top-[-20%] h-[900px] w-[1600px]
            -translate-x-1/2 rounded-full
            bg-[radial-gradient(circle_at_center,_rgba(34,197,94,0.25),_transparent_70%)]
            blur-3xl animate-pulse
          "
        />
        <div
          className="
            absolute left-1/3 top-[10%] h-[600px] w-[600px]
            rounded-full mix-blend-overlay
            bg-[conic-gradient(from_180deg_at_50%_50%,_#22d3ee,_#6366f1,_#22d3ee)]
            blur-2xl animate-spin-slow
          "
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-white/5 backdrop-blur bg-slate-900/70">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <h1 className="font-bold tracking-tight text-xl">FreightRateAI</h1>
          <nav className="flex items-center gap-3">
            <Link href="/dashboard" className="rounded-full bg-white/10 px-4 py-2 text-sm hover:bg-white/15 transition">
              Open Demo Dashboard
            </Link>
            <Link href="#" className="rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/20 transition">
              Create Free Account
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto text-center py-24 px-4">
        <p className="text-sm text-gray-400">MVP in progress → see the live demo</p>
        <h2 className="mt-2 text-4xl font-bold tracking-tight">Quote smarter. <span className="text-emerald-400">Close faster.</span></h2>
        <p className="mt-4 text-lg text-gray-300">
          Instant freight quotes with lane-aware pricing, fuel surcharge, and margins—built for dispatchers and small carriers who need speed.
        </p>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        <div className="p-6 rounded-xl bg-white/5 shadow hover:bg-white/10 transition">
          <Gauge className="h-8 w-8 text-emerald-400" />
          <h3 className="mt-3 font-semibold">Instant Calculations</h3>
          <p className="mt-1 text-sm text-gray-400">Accurate totals including base, fuel, and accessorials in seconds.</p>
        </div>
        <div className="p-6 rounded-xl bg-white/5 shadow hover:bg-white/10 transition">
          <DollarSign className="h-8 w-8 text-emerald-400" />
          <h3 className="mt-3 font-semibold">Margin Insights</h3>
          <p className="mt-1 text-sm text-gray-400">See profits upfront with a smart margin breakdown.</p>
        </div>
        <div className="p-6 rounded-xl bg-white/5 shadow hover:bg-white/10 transition">
          <Boxes className="h-8 w-8 text-emerald-400" />
          <h3 className="mt-3 font-semibold">Lane-Aware Pricing</h3>
          <p className="mt-1 text-sm text-gray-400">Quote with realistic weights and miles without leaving the page.</p>
        </div>
      </section>

      {/* Quote Breakdown */}
      <section className="max-w-3xl mx-auto mt-16 px-6">
        <h3 className="text-lg font-semibold text-center mb-6">Sample Quote Breakdown</h3>
        <div className="grid grid-cols-5 text-center bg-white/5 rounded-lg overflow-hidden">
          <div className="p-4 border-r border-white/10">
            <p className="text-sm text-gray-400">Base</p>
            <p className="text-lg font-bold">${base.toFixed(2)}</p>
          </div>
          <div className="p-4 border-r border-white/10">
            <p className="text-sm text-gray-400">Fuel</p>
            <p className="text-lg font-bold">${fuel.toFixed(2)}</p>
          </div>
          <div className="p-4 border-r border-white/10">
            <p className="text-sm text-gray-400">Accessorial</p>
            <p className="text-lg font-bold">${accessorial.toFixed(2)}</p>
          </div>
          <div className="p-4 border-r border-white/10">
            <p className="text-sm text-gray-400">Margin</p>
            <p className="text-lg font-bold">${margin.toFixed(2)}</p>
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-400">Total</p>
            <p className="text-lg font-bold text-emerald-400">${total.toFixed(2)}</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-gray-500 text-center">Demo values. We'll connect inputs soon.</p>
      </section>

      {/* Footer */}
      <footer className="mt-16 py-6 border-t border-white/10 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} FreightRateAI. All rights reserved.
      </footer>
    </main>
  );
}
