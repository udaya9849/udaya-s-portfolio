import { Sparkles, Layers, Box, Cpu } from 'lucide-react';
import { SITE_META } from '@/data/site';

const FOUNDATION_PILLARS = [
  {
    icon: Box,
    title: '3D Canvas Architecture',
    detail: 'Three.js, React Three Fiber, and Drei ready under src/three/.',
  },
  {
    icon: Sparkles,
    title: 'Hybrid Visual Theme',
    detail: 'Dark navy & purple hero canvas paired with white & lavender content surfaces.',
  },
  {
    icon: Layers,
    title: 'Motion & Styling',
    detail: 'Tailwind CSS v4, GSAP, Framer Motion, and Lucide icons configured.',
  },
  {
    icon: Cpu,
    title: 'Strict Phase Scope',
    detail: 'Foundation shell verified before Phase 2 interactive sections begin.',
  },
] as const;

export function App() {
  return (
    <div className="min-h-screen bg-void text-slate-100">
      {/* Hero Foundation Preview (Dark Navy + Purple/Lavender Glow) */}
      <header className="relative overflow-hidden border-b border-lavender-300/15 bg-gradient-to-b from-void via-navy-950 to-navy-900">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(124,58,237,0.28),transparent_50%),radial-gradient(circle_at_80%_30%,rgba(196,181,253,0.18),transparent_45%)]"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-6 py-24 sm:px-10">
          <span className="glass-dark inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs tracking-wider text-lavender-200 uppercase">
            <span className="h-2 w-2 rounded-full bg-purple-bright" />
            {SITE_META.phase}
          </span>

          <div className="space-y-4">
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              {SITE_META.name}
            </h1>
            <p className="font-display text-xl font-medium text-lavender-300 sm:text-2xl">
              {SITE_META.role}
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {SITE_META.focus}
            </p>
          </div>
        </div>
      </header>

      {/* Light Lavender Content Surface Preview */}
      <main className="bg-gradient-to-b from-lavender-50 via-white to-lavender-100/70 text-slate-900">
        <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
          <div className="mb-10 space-y-2">
            <p className="font-mono text-xs font-medium tracking-widest text-purple-glow uppercase">
              Architecture Ready
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Portfolio Foundation Shell
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {FOUNDATION_PILLARS.map(({ icon: Icon, title, detail }) => (
              <article
                key={title}
                className="glass-light rounded-2xl p-6 shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lavender-100 text-purple-glow">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-950">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{detail}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
