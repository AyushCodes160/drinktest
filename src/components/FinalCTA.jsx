import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Loader2, ShieldCheck, Truck } from 'lucide-react';
import { PREORDER } from '../config';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: PREORDER.currency });

// Saves the reservation via api/preorder.js (no payment is taken).
async function submitPreorder(order) {
  const res = await fetch('/api/preorder', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(order),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}

export default function FinalCTA() {
  const [pack, setPack] = useState(PREORDER.packs[0].id);
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState(''); // honeypot, left empty by real visitors
  const [updated, setUpdated] = useState(false);
  const [state, setState] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');

  const selected = PREORDER.packs.find((p) => p.id === pack);
  const total = selected.price * (1 - PREORDER.discount);

  async function onSubmit(e) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setState('error');
      setError('Please enter a valid email address.');
      return;
    }
    setState('loading');
    try {
      const result = await submitPreorder({ email: email.trim(), pack, company });
      setUpdated(result.status === 'updated');
      setState('success');
    } catch (err) {
      setState('error');
      setError(err.message);
    }
  }

  return (
    <section id="waitlist" data-story="3" className="relative scroll-mt-20 overflow-hidden px-5 py-24 md:px-8 md:py-32">
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="panel relative rounded-[20px] p-6 sm:p-8 md:p-10"
        >
          <p className="text-sm font-medium text-muted">First batch, limited run</p>
          <h2 className="font-wide text-legible mt-3 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">Reserve the first batch</h2>
          <p className="mt-4 max-w-md text-muted">
            The first batch ships at launch. Reserve a case today and get 20% off your first order.
          </p>

          <AnimatePresence mode="wait">
            {state === 'success' ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 flex items-start gap-3 rounded-xl border border-line bg-oat p-5"
                role="status"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-paper"><Check size={15} strokeWidth={3} /></span>
                <span>
                  <span className="block font-semibold">{updated ? 'Reservation updated.' : "You're on the list."}</span>
                  <span className="mt-1 block text-sm text-muted">
                    {updated ? "We've switched" : "We've reserved"} a {selected.label} for {email.trim()}. Nothing is charged now;
                    your 20% code arrives before launch.
                  </span>
                </span>
              </motion.div>
            ) : (
              <motion.form key="form" exit={{ opacity: 0, scale: 0.98 }} onSubmit={onSubmit} noValidate className="mt-8">
                <fieldset>
                  <legend className="mb-3 text-sm font-medium">Choose your pack</legend>
                  <div className="grid grid-cols-2 gap-3">
                    {PREORDER.packs.map((p) => (
                      <label
                        key={p.id}
                        className={`relative cursor-pointer rounded-xl border p-4 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
                          pack === p.id ? 'border-ink bg-paper' : 'border-line bg-paper/60 hover:border-ink/30'
                        }`}
                      >
                        <input type="radio" name="pack" value={p.id} checked={pack === p.id} onChange={() => setPack(p.id)} className="sr-only" />
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="font-semibold">{p.label}</span>
                          {p.tag && <span className="text-xs font-medium text-accent">{p.tag}</span>}
                        </span>
                        <span className="block text-xs text-muted">{p.detail}</span>
                        <span className="mt-2 block text-sm">
                          <span className="font-semibold tabular-nums">{money.format(p.price * (1 - PREORDER.discount))}</span>{' '}
                          <span className="text-muted line-through tabular-nums">{money.format(p.price)}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="label-rule mt-6 flex items-center justify-between pt-4 text-sm">
                  <span className="text-muted">Early-bird total, 20% off</span>
                  <span className="font-wide text-xl font-semibold tabular-nums">{money.format(total)}</span>
                </div>

                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <label htmlFor="email" className="sr-only">Email address</label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@email.com"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (state === 'error') setState('idle'); }}
                    aria-invalid={state === 'error'}
                    aria-describedby={state === 'error' ? 'email-error' : undefined}
                    className="h-12 min-w-0 flex-1 rounded-[10px] border border-ink/15 bg-paper px-4 text-ink transition-colors placeholder:text-ink/40 focus:border-ink/40"
                  />
                  <button
                    type="submit"
                    disabled={state === 'loading'}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-accent px-5 text-sm font-semibold text-paper transition-[background-color,transform] duration-150 hover:bg-accent-strong active:scale-[0.98] disabled:opacity-70"
                  >
                    {state === 'loading' ? <Loader2 size={16} className="animate-spin" aria-label="Saving" /> : <>Pre-order <ArrowRight size={16} strokeWidth={2} /></>}
                  </button>
                </div>
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="company">Company</label>
                  <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
                </div>
                <p id="email-error" className="mt-3 min-h-5 text-sm font-medium text-danger" role="alert">
                  {state === 'error' ? error : ''}
                </p>
                <p className="-mt-1 text-xs text-ink/50">
                  No payment now. We only use your email for this pre-order and launch news.{' '}
                  <a href="/privacy" className="underline underline-offset-2 hover:text-ink">Privacy</a> ·{' '}
                  <a href="/terms" className="underline underline-offset-2 hover:text-ink">Terms</a>
                </p>
              </motion.form>
            )}
          </AnimatePresence>

          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
            <li className="flex items-center gap-1.5"><Truck size={14} /> Ships at launch</li>
            <li className="flex items-center gap-1.5"><ShieldCheck size={14} /> Cancel anytime before shipping</li>
          </ul>
        </motion.div>

        {/* Where the resealed bottle lands: beside the box on desktop, above it on phones/tablets
            (so the landing is in view while the box is, not pushed under the header by the footer). */}
        <div aria-hidden="true" data-stage className="order-first h-[40svh] lg:order-none lg:h-[520px]" />
      </div>
    </section>
  );
}
