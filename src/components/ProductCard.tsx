import { motion } from 'framer-motion';
import Art from './Art';
export interface Product { name: string; group: string; cat: string; icon: string; image: string }
export default function ProductCard({ p }: { p: Product }) {
  return (
    <motion.article layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} whileHover={{ y: -5 }} className="group overflow-hidden rounded-2xl border border-white/10 bg-graphite/60">
      <div className="aspect-square overflow-hidden"><div className="h-full w-full transition-transform duration-500 group-hover:scale-105"><Art src={p.image} icon={p.icon} label={p.name} /></div></div>
      <div className="p-4"><p className="text-xs text-cyan">Sample product</p><h3 className="mt-1 font-semibold">{p.name}</h3><p className="mt-1 text-sm text-snow/60">Availability and price not confirmed</p></div>
    </motion.article>
  );
}
