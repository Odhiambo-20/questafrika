'use client';

import { useState } from 'react';
import { ArrowRight, Package, Play, RotateCw, Truck } from 'lucide-react';

export default function Logistics() {
  const [carrier, setCarrier] = useState(true);
  const [running, setRunning] = useState(true);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden px-6 pb-24 pt-32 sm:px-10 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">Logistics and Delivery</p>
            <h1 className="max-w-2xl text-5xl font-bold leading-tight sm:text-7xl">Orion, built for intelligent movement.</h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              A low-profile autonomous platform for moving goods through warehouses, facilities, and industrial environments.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button onClick={() => setCarrier(!carrier)} className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-300">
                <Package className="h-5 w-5" /> {carrier ? 'Show free Orion' : 'Show carrier Orion'}
              </button>
              <button onClick={() => setRunning(!running)} className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 font-semibold hover:bg-white/10">
                {running ? <RotateCw className="h-5 w-5" /> : <Play className="h-5 w-5" />} {running ? 'Pause demo' : 'Play demo'}
              </button>
            </div>
          </div>

          <div className="orion-showcase" aria-label="Animated Orion logistics robot demonstration">
            <div className={`orion-stage ${running ? 'orion-stage--running' : ''}`}>
              <div className="orion-shadow" />
              <div className="orion-robot">
                {carrier && <div className="orion-load">ORION CARGO</div>}
                <div className="orion-deck"><span className="orion-port" /></div>
                <div className="orion-shell"><span className="orion-panel"><b>●</b> ORION</span></div>
                <div className="orion-led orion-led--front" />
                <div className="orion-led orion-led--rear" />
                <div className="orion-wheel orion-wheel--left" />
                <div className="orion-wheel orion-wheel--right" />
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between text-sm text-slate-400">
              <span>{carrier ? 'Carrier configuration' : 'Free configuration'}</span>
              <span className="inline-flex items-center gap-2 text-emerald-300"><Truck className="h-4 w-4" /> Ready</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/70 px-6 py-20 sm:px-10 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          {[
            ['Autonomous navigation', 'Designed to map routes, avoid obstacles, and operate safely around people.'],
            ['Flexible payloads', 'Switch between an empty platform and a carrier configuration for different workflows.'],
            ['Fleet-ready platform', 'A modular foundation for charging, dispatch, telemetry, and warehouse integration.'],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-7"><h2 className="text-xl font-bold">{title}</h2><p className="mt-3 leading-7 text-slate-400">{text}</p></article>)}
        </div>
      </section>

      <section className="px-6 py-20 sm:px-10 lg:px-20"><div className="mx-auto flex max-w-7xl items-center justify-between gap-8"><div><p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Explore the platform</p><h2 className="mt-3 text-3xl font-bold">Ready for your logistics workflow?</h2></div><button className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-slate-950">Request a demo <ArrowRight className="h-5 w-5" /></button></div></section>
    </main>
  );
}
