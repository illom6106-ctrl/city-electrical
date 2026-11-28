import { site } from '../config/site';
import Logo from './Logo';
export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-12 text-center">
      <Logo className="mx-auto h-10 w-auto" />
      <p className="mt-3 text-snow/60">{site.location}</p>
      <ul className="mt-5 flex flex-wrap justify-center gap-x-6">{site.nav.map((n) => <li key={n.id}><a className="inline-block py-2 text-snow/70 hover:text-cyan" href={`#${n.id}`}>{n.label}</a></li>)}</ul>
      <p className="mt-6 text-sm text-snow/50">&copy; {new Date().getFullYear()} Independent demo concept. Not affiliated with or approved by {site.name}. The logo is a temporary sample, not the official logo.</p>
    </footer>
  );
}
