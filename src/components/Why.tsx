import { BadgeCheck } from 'lucide-react';
import { site } from '../config/site';
import Reveal from './Reveal';
export default function Why() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal><h2 className="font-display text-3xl font-bold sm:text-5xl">Why choose us</h2><p className="mt-3 max-w-lg text-snow/70">Editable sample points. Replace with owner-confirmed facts only.</p></Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {site.why.map((w, i) => (<Reveal key={w.title} delay={i * 0.08}><div className="h-full rounded-2xl border border-white/10 bg-graphite/60 p-6"><BadgeCheck className="text-cyan" aria-hidden /><h3 className="mt-4 font-display text-lg font-semibold">{w.title}</h3><p className="mt-2 text-snow/70">{w.text}</p></div></Reveal>))}
      </div>
    </section>
  );
}
