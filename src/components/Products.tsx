import { AnimatePresence, motion } from 'framer-motion';
import { site } from '../config/site';
import ProductCard from './ProductCard';
import Reveal from './Reveal';

export default function Products({ selected, onSelect }: { selected: string; onSelect: (id: string) => void }) {
  const list = site.products.filter((p) => p.group === 'featured' && (selected === 'all' || p.cat === selected));
  const chip = (on: boolean) => `min-h-11 rounded-full border px-4 text-sm ${on ? 'border-cyan bg-cyan text-midnight' : 'border-white/20 text-snow/75'}`;
  return (
    <section id="products" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal>
        <h2 className="font-display text-3xl font-bold sm:text-5xl">Featured electrical products</h2>
        <p className="mt-3 max-w-lg text-snow/70">Sample products for visual demonstration only. Not confirmed inventory.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <button className={chip(selected === 'all')} aria-pressed={selected === 'all'} onClick={() => onSelect('all')}>All</button>
          {site.categories.map((c) => (<button key={c.id} className={chip(selected === c.id)} aria-pressed={selected === c.id} onClick={() => onSelect(c.id)}>{c.title}</button>))}
        </div>
      </Reveal>
      <motion.div layout className="mt-10 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">{list.map((p) => <ProductCard key={p.name} p={p} />)}</AnimatePresence>
      </motion.div>
      {list.length === 0 && <p className="mt-8 text-snow/70">No sample products in this category.</p>}
    </section>
  );
}
