import { site } from '../config/site';
import ProductCard from './ProductCard';
import Reveal from './Reveal';
export default function Collection({ id, title, note, group, tinted }: { id: string; title: string; note: string; group: string; tinted?: boolean }) {
  return (
    <section id={id} className={`py-24 ${tinted ? 'bg-graphite/50' : ''}`}>
      <div className="mx-auto max-w-6xl px-5">
        <Reveal><h2 className="font-display text-3xl font-bold sm:text-5xl">{title}</h2><p className="mt-3 max-w-lg text-snow/70">{note}</p></Reveal>
        <div className="mt-10 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {site.products.filter((p) => p.group === group).map((p) => <ProductCard key={p.name} p={p} />)}
        </div>
      </div>
    </section>
  );
}
