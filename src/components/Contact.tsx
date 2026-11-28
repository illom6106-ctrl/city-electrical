import { useState } from 'react';
import type { FormEvent } from 'react';
import { site } from '../config/site';
import Reveal from './Reveal';

type Key = 'phone' | 'whatsapp' | 'email' | 'address' | 'hours';
const rows: [string, Key][] = [['Phone', 'phone'], ['WhatsApp', 'whatsapp'], ['Email', 'email'], ['Address', 'address'], ['Opening hours', 'hours']];
const href = (k: Key, v: string): string | null => (k === 'phone' ? `tel:${v}` : k === 'email' ? `mailto:${v}` : k === 'whatsapp' ? `https://wa.me/${v.replace(/\D/g, '')}` : null);
const field = 'mt-2 w-full rounded-xl border border-white/20 bg-midnight px-4 py-3 text-snow';
type Errs = { name?: string; email?: string; message?: string };

export default function Contact() {
  const [errs, setErrs] = useState<Errs>({});
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle');
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') ?? '').trim(), email = String(f.get('email') ?? '').trim(), message = String(f.get('message') ?? '').trim();
    const er: Errs = {};
    if (name.length < 2) er.name = 'Enter your name (at least 2 characters).';
    if (email && !/^\S+@\S+\.\S+$/.test(email)) er.email = 'Enter a valid email address, or leave it blank.';
    if (message.length < 10) er.message = 'Enter a message of at least 10 characters.';
    setErrs(er);
    if (Object.keys(er).length) return;
    setState('loading');
    setTimeout(() => setState('done'), 700);
  };
  return (
    <section id="contact" className="bg-graphite/50 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-5xl">Contact and enquiry</h2>
          <p className="mt-3 max-w-md text-snow/70">Demo form only. Nothing is sent. A real destination will be connected after owner approval.</p>
          <dl className="mt-8 space-y-4">
            {rows.map(([l, k]) => { const v = site.contact[k]; const h = v ? href(k, v) : null; return (
              <div key={k}><dt className="text-sm text-snow/60">{l}</dt><dd className="break-words">{v ? (h ? <a className="text-cyan underline" href={h}>{v}</a> : v) : <span className="text-cyan">Placeholder: not yet verified</span>}</dd></div>
            ); })}
          </dl>
        </Reveal>
        <Reveal delay={0.1}>
          {state === 'done' ? (
            <div role="status" className="rounded-2xl border border-cyan p-8"><p className="font-display text-xl font-semibold">Demo confirmation</p><p className="mt-3 text-snow/70">This is a demonstration: your enquiry was not sent.</p><button onClick={() => setState('idle')} className="mt-5 min-h-11 text-cyan underline">Start again</button></div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <label className="block">Name<input name="name" autoComplete="name" aria-invalid={!!errs.name} className={field} />{errs.name && <span role="alert" className="mt-1 block text-sm text-red-300">{errs.name}</span>}</label>
              <label className="block">Email (optional)<input name="email" type="email" autoComplete="email" aria-invalid={!!errs.email} className={field} />{errs.email && <span role="alert" className="mt-1 block text-sm text-red-300">{errs.email}</span>}</label>
              <label className="block">Message<textarea name="message" rows={4} aria-invalid={!!errs.message} className={field} />{errs.message && <span role="alert" className="mt-1 block text-sm text-red-300">{errs.message}</span>}</label>
              <button type="submit" disabled={state === 'loading'} className="w-full rounded-xl bg-electric px-8 py-4 font-semibold text-white disabled:opacity-60 sm:w-auto">{state === 'loading' ? 'Preparing demo…' : 'Send demo enquiry'}</button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
