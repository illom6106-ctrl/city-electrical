import { site } from '../config/site';
import Reveal from './Reveal';
export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
        <h2 className="font-display text-3xl font-bold sm:text-5xl">About City Electrical</h2>
        <div><p className="text-lg leading-relaxed text-snow/75">{site.intro}</p><p className="mt-4 text-sm text-cyan">Demonstration content, not approved by the business.</p></div>
      </Reveal>
    </section>
  );
}
