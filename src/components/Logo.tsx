import { site } from '../config/site';
const base = import.meta.env.BASE_URL;
export default function Logo({ icon = false, className = '' }: { icon?: boolean; className?: string }) {
  return <img src={`${base}${icon ? site.logo.icon : site.logo.full}`} alt="City Electrical (sample logo concept)" className={className} />;
}
