import { motion } from 'framer-motion';
import { ToggleRight, Cable, Zap, Plug } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { site } from '../config/site';
import Reveal from './Reveal';
const icons: Record<string, LucideIcon> = { toggle: ToggleRight, cable: Cable, zap: Zap, plug: Plug };
export default function Categories({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  return (
    <section id="categories" className="bg-graphite/50 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal><h2 className="font-display text-3xl font-bold sm:text-5xl">Product categories</h2><p className="mt-3 max-w-lg text-snow/70">Sample categories. Select one to filter the featured sample products.</p></Reveal>
        <div className="mt-10 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {site.categories.map((c, i) => {
            const I = icons[c.icon] ?? Zap; const on = selected === c.id;
            return (
              <Reveal key={c.id} delay={i * 0.06}>
                <motion.button whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }} aria-pressed={on} onClick={() => onSelect(on ? 'all' : c.id)} className={`h-full w-full rounded-2xl border p-6 text-left transition-colors ${on ? 'border-cyan bg-cyan/10' : 'border-white/10 bg-midnight hover:border-electric'}`}>
                  <I className="text-cyan" size={32} aria-hidden /><h3 className="mt-4 font-display text-lg font-semibold">{c.title}</h3>
                </motion.button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
