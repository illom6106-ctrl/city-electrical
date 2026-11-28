import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '../config/site';
import Logo from './Logo';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    site.nav.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);
  const bar = 'block h-0.5 w-6 bg-snow';
  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-300 ${solid || open ? 'border-white/10 bg-midnight/90 backdrop-blur-xl' : 'border-transparent'}`}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" aria-label="City Electrical home"><Logo className="h-9 w-auto" /></a>
        <ul className="hidden gap-7 lg:flex">
          {site.nav.map((n) => (
            <li key={n.id} className="relative py-2">
              <a href={`#${n.id}`} className={`text-sm font-medium transition-colors ${active === n.id ? 'text-snow' : 'text-snow/60 hover:text-snow'}`}>{n.label}</a>
              {active === n.id && <motion.span layoutId="ind" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded bg-cyan" />}
            </li>
          ))}
        </ul>
        <button className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <motion.span className={bar} animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} />
          <motion.span className={bar} animate={{ opacity: open ? 0 : 1 }} />
          <motion.span className={bar} animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden border-t border-white/10 bg-midnight lg:hidden">
            {site.nav.map((n) => (<li key={n.id}><a onClick={() => setOpen(false)} href={`#${n.id}`} className="block px-6 py-4 font-display text-lg">{n.label}</a></li>))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
