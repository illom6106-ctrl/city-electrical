import { Lightbulb, Plug, Cable, ToggleRight, Zap, Lamp, PlugZap, Power } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
const icons: Record<string, LucideIcon> = { bulb: Lightbulb, plug: Plug, cable: Cable, toggle: ToggleRight, zap: Zap, lamp: Lamp, plugzap: PlugZap, power: Power };
// Real image if configured, else a placeholder tile with a product icon.
export default function Art({ src, icon, label }: { src?: string; icon: string; label: string }) {
  if (src) return <img src={src} alt={label} loading="lazy" decoding="async" className="h-full w-full object-cover" />;
  const I = icons[icon] ?? Zap;
  return (
    <div role="img" aria-label={`${label} (placeholder)`} className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-graphite to-midnight">
      <div className="glow absolute h-2/3 w-2/3 rounded-full bg-electric/25 blur-2xl" aria-hidden />
      <I className="relative text-cyan" size={56} strokeWidth={1.4} aria-hidden />
      <span className="absolute bottom-2 left-3 text-xs text-snow/50">Placeholder image</span>
    </div>
  );
}
