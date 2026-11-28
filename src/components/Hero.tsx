import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Art from './Art';

const words = ['POWERING', 'WHAT’S', 'NEXT.'];
const tiles = [['toggle', 'left-0 top-2'], ['bulb', 'right-0 top-14'], ['plug', 'left-8 bottom-4'], ['zap', 'right-6 bottom-0']];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '-12%']);
  return (
    <section id="home" ref={ref} className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
      <div className="glow absolute -left-32 top-10 h-96 w-96 rounded-full bg-electric/30 blur-3xl" aria-hidden />
      <div className="glow absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-cyan/20 blur-3xl [animation-delay:-4s]" aria-hidden />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="font-display text-[2.5rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl" aria-label="Powering what’s next.">
            {words.map((w, i) => (
              <span key={w} className="mr-[0.25em] inline-block overflow-hidden align-bottom" aria-hidden>
                <motion.span className={`inline-block ${i === 2 ? 'text-cyan' : ''}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 1.2 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="mt-6 max-w-lg text-lg text-snow/75">Explore a modern electrical product showcase designed around innovation, quality and convenience.</motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <motion.a whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }} href="#products" className="inline-flex items-center justify-center gap-2 rounded-xl bg-electric px-8 py-4 font-semibold text-white">Explore Products <ArrowRight size={18} aria-hidden /></motion.a>
            <motion.a whileTap={{ scale: 0.97 }} href="#contact" className="rounded-xl border border-white/25 px-8 py-4 text-center font-semibold">Contact Us</motion.a>
          </motion.div>
        </div>
        <motion.div style={{ y }} className="relative mx-auto hidden h-80 w-full max-w-sm sm:block lg:h-96">
          <div className="absolute inset-4 rounded-3xl border border-white/10 bg-white/5 backdrop-blur" />
          {tiles.map(([ic, pos], i) => (
            <motion.div key={ic} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.6 + i * 0.15 }} className={`absolute ${pos} h-32 w-32 overflow-hidden rounded-2xl border border-white/15 shadow-xl`}><Art icon={ic} label={`Sample ${ic}`} /></motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
