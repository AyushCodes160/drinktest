import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { Rise } from './ui/Reveal';
import { BATCH, PREORDER } from '../config';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const OFF = `${Math.round(PREORDER.discount * 100)}%`;
const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: PREORDER.currency, maximumFractionDigits: 0 });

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

function PackPrice({ price }) {
  if (price == null) return <span className="text-muted">Price announced before launch</span>;
  return (
    <>
      <span className="font-semibold tabular-nums">{money.format(price * (1 - PREORDER.discount))}</span>{' '}
      <span className="text-muted line-through tabular-nums">{money.format(price)}</span>
    </>
  );
}

export default function FinalCTA() {
  const [pack, setPack] = useState(PREORDER.packs[0].id);
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState(''); // honeypot, left empty by real visitors
  const [updated, setUpdated] = useState(false);
  const [state, setState] = useState('idle'); // idle | loading | success | error
  const [error, setError] = useState('');

  const selected = PREORDER.packs.find((p) => p.id === pack);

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
    <section data-story="3" className="relative overflow-hidden px-4 py-20 sm:px-5 sm:py-24 md:px-8 md:py-36">
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Pre-order links land on this card (not the section), so the whole stamp is in view.
            scroll-mt-32 = header height plus the 16px the card rises as it fades in. */}
        <Rise id="reserve" className="stamp relative scroll-mt-32 px-5 py-9 sm:px-10 sm:py-12 md:px-12" style={{ '--r': '7px' }}>
          <SectionHeading number={BATCH} eyebrow="First batch, limited run" title={['Reserve the', 'first batch']} />
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted sm:text-base">
            Batch No. {BATCH} ships at launch. Reserve a box today: nothing is charged now, and you get {OFF} off your first order.
          </p>

          <AnimatePresence mode="wait">
            {state === 'success' ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 flex items-start gap-4 border-y border-ink/70 py-5"
                role="status"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cocoa text-gold-soft"><Check size={16} strokeWidth={3} /></span>
                <span>
                  <span className="font-wide block font-semibold tracking-[0.06em] uppercase">{updated ? 'Reservation updated.' : "You're on the list."}</span>
                  <span className="mt-1 block text-sm text-muted">
                    {updated ? "We've switched" : "We've reserved"} a {selected.label.toLowerCase()} for {email.trim()}. Nothing is
                    charged now; your {OFF} code arrives before launch.
                  </span>
                </span>
              </motion.div>
            ) : (
              <motion.form key="form" exit={{ opacity: 0, y: -6 }} onSubmit={onSubmit} noValidate className="mt-8">
                <fieldset>
                  <legend className="caps mb-3 text-[11px] text-muted">Choose your box</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {PREORDER.packs.map((p) => (
                      <label
                        key={p.id}
                        className={`relative cursor-pointer rounded-[4px] border p-4 transition-[border-color,background-color,transform] active:scale-[0.99] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-stamp ${
                          pack === p.id ? 'border-ink bg-paper' : 'border-ink/15 hover:border-ink/40'
                        }`}
                      >
                        <input type="radio" name="pack" value={p.id} checked={pack === p.id} onChange={() => setPack(p.id)} className="sr-only" />
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="font-wide font-semibold tracking-[0.06em] uppercase">{p.label}</span>
                          {p.tag && <span className="font-mono text-xs text-stamp">{p.tag}</span>}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">{p.detail}</span>
                        <span className="mt-3 block text-sm"><PackPrice price={p.price} /></span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-6 flex items-center justify-between border-t border-ink/70 pt-4 text-sm">
                  <span className="text-muted">Early-bird discount</span>
                  <span className="font-wide text-xl font-semibold">{OFF} off</span>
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
                    className="h-14 w-full min-w-0 rounded-[6px] sm:h-12 sm:flex-1 border border-ink/20 bg-paper px-4 text-base text-ink transition-colors placeholder:text-ink/40 focus:border-ink/60"
                  />
                  <button
                    type="submit"
                    disabled={state === 'loading'}
                    className="group inline-flex h-14 items-center justify-center gap-2.5 rounded-[6px] bg-cocoa px-6 sm:h-12 text-[13px] font-semibold tracking-[0.14em] text-card uppercase transition-[background-color,transform] duration-200 hover:bg-cocoa-deep active:scale-[0.98] disabled:opacity-70"
                  >
                    {state === 'loading' ? (
                      <Loader2 size={16} className="animate-spin" aria-label="Saving" />
                    ) : (
                      <>Reserve <ArrowRight size={16} strokeWidth={2} className="transition-transform duration-200 group-hover:translate-x-1" /></>
                    )}
                  </button>
                </div>
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="company">Company</label>
                  <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} />
                </div>
                <p id="email-error" className="mt-3 min-h-5 text-sm font-medium text-danger" role="alert">
                  {state === 'error' ? error : ''}
                </p>
                <p className="-mt-1 text-xs leading-relaxed text-ink/55">
                  No payment now. We only use your email for this pre-order and launch news.{' '}
                  <a href="/privacy" className="underline underline-offset-2 hover:text-ink">Privacy</a> ·{' '}
                  <a href="/terms" className="underline underline-offset-2 hover:text-ink">Terms</a>
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </Rise>

        {/* Where the pouch lands: beside the card on desktop, above it on phones/tablets. */}
        <div aria-hidden="true" data-stage className="order-first h-[44svh] lg:order-none lg:h-[560px]" />
      </div>
    </section>
  );
}
