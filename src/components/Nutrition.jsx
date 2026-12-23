import SectionHeading from './SectionHeading';
import { Rise } from './ui/Reveal';
import { NUTRITION, SERVING } from '../config';

// Everything here is derived from the founder's nutrition table (NUTRITION in config.js).
const row = (name) => NUTRITION.find((n) => n.name === name);
const grams = (name) => parseFloat(row(name).amount.replace('<', ''));

// Energy split by macronutrient, worked out from the grams at 4 / 4 / 9 kcal per gram.
// Colours validated with the dataviz palette checker on the panel surface (#f7f3ea): passes
// lightness, chroma, colour-blind and normal-vision separation. Gold is under 3:1 contrast, so
// every segment's share is also printed in the rows below (never colour alone).
const MACROS = [
  { key: 'Protein', label: 'Protein', kcal: grams('Protein') * 4, color: '#9a4f24' },
  { key: 'Total carbohydrate', label: 'Carbohydrate', kcal: grams('Total carbohydrate') * 4, color: '#d9a03a' },
  { key: 'Total fat', label: 'Fat', kcal: grams('Total fat') * 9, color: '#5b7a34' },
];
const totalKcal = MACROS.reduce((a, m) => a + m.kcal, 0);
const share = (m) => Math.round((m.kcal / totalKcal) * 100);

// Sub-rows shown under each macro, straight from the table.
const DETAIL = {
  'Total carbohydrate': [
    { label: 'Dietary fibre', amount: row('Dietary fibre').amount },
    { label: 'Sugars (none added)', amount: row('Total sugars').amount },
  ],
  'Total fat': [
    { label: 'Saturated, mainly MCT', amount: row('Saturated fat').amount },
    { label: 'Omega-3', amount: row('Omega-3').amount },
  ],
};

// % of daily needs, largest first. Sugars (0%) are left out of the bars.
const DAILY = NUTRITION.filter((n) => parseFloat(n.dv) > 0)
  .map((n) => ({ ...n, pct: parseFloat(n.dv) }))
  .sort((a, b) => b.pct - a.pct);

function Tip({ children }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 rounded-[4px] bg-ink px-2.5 py-1.5 text-xs whitespace-nowrap text-card opacity-0 transition-opacity duration-150 group-hover:opacity-100"
    >
      {children}
    </span>
  );
}

export default function Nutrition() {
  return (
    <section id="nutrition" className="relative z-10 scroll-mt-28 bg-paper pt-6 pb-20 sm:py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          number="04"
          eyebrow="Per serving"
          title={['Read the', 'back of', 'the pouch.']}
          subtitle="Every figure here is from our nutrition table, the same one printed on the back of every pouch."
        />

        <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-[1.08fr_0.92fr]">
          {/* Nutrition card: energy, how it splits, and the grams behind it */}
          <Rise className="panel rounded-[4px] px-5 py-7 sm:px-9 sm:py-9">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-wide text-2xl font-semibold sm:text-[1.7rem]">Nutrition</h3>
              <span className="text-sm text-muted">Per serving</span>
            </div>
            <div className="mt-5 h-[6px] bg-ink" />

            <div className="flex items-end justify-between gap-4 pt-5">
              <span className="text-[15px] font-medium">Energy</span>
              <span className="font-wide text-[2.6rem] leading-none font-semibold tabular-nums sm:text-5xl">
                {SERVING.kcal.split(' ')[0]} <span className="text-[0.6em]">kcal</span>
              </span>
            </div>

            {/* Energy split: one stacked bar, 2px gaps between segments */}
            <div className="mt-5 flex h-3 gap-[2px]" role="img" aria-label={MACROS.map((m) => `${m.label} ${share(m)}% of energy`).join(', ')}>
              {MACROS.map((m) => (
                <span key={m.key} className="group relative h-full first:rounded-l-[4px] last:rounded-r-[4px]" style={{ width: `${share(m)}%`, background: m.color }}>
                  <Tip>{m.label}: {share(m)}% of energy, {row(m.key).amount}</Tip>
                </span>
              ))}
            </div>
            <div className="mt-5 h-[3px] bg-ink" />

            <dl>
              {MACROS.map((m) => (
                <div key={m.key} className="border-b border-line">
                  <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-4 py-3.5">
                    <dt className="flex items-center gap-3 text-[17px]">
                      <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-[2px]" style={{ background: m.color }} />
                      <span>
                        {m.label}
                        {/* Phones: the share sits under the name so nothing wraps */}
                        <span className="block text-[13px] text-muted tabular-nums sm:hidden">{share(m)}% of energy</span>
                      </span>
                    </dt>
                    <dd className="hidden text-sm whitespace-nowrap text-muted tabular-nums sm:block">{share(m)}% of energy</dd>
                    <dd className="font-wide w-16 text-right text-lg font-semibold tabular-nums">{row(m.key).amount}</dd>
                  </div>
                  {DETAIL[m.key]?.map((d) => (
                    <div key={d.label} className="-mt-1 flex items-baseline justify-between gap-4 pb-3 pl-[1.4rem] text-[15px] text-muted">
                      <dt>{d.label}</dt>
                      <dd className="tabular-nums">{d.amount}</dd>
                    </div>
                  ))}
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-3.5">
                <dt className="text-[17px]">Vitamins and minerals</dt>
                <dd className="font-wide text-lg font-semibold tabular-nums">{SERVING.micros}</dd>
              </div>
            </dl>

            <p className="mt-5 text-[15px] leading-relaxed text-muted">
              Includes vitamin B12 as methylcobalamin, vitamin D3 from lichen, magnesium bisglycinate, zinc gluconate and
              iron as ferrous bisglycinate.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-ink/55">
              Energy split worked out from the grams: 4 kcal per gram of protein and carbohydrate, 9 per gram of fat.
            </p>
          </Rise>

          {/* One serving against a day's needs: one series, so one colour; a 100% track behind each bar */}
          <Rise i={1} className="panel self-start rounded-[4px] px-5 py-7 sm:px-9 sm:py-9">
            <h3 className="font-wide text-2xl font-semibold sm:text-[1.7rem]">One serving, against your day</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              How much of a day&rsquo;s recommended intake one serving covers.
            </p>

            <ul className="mt-6 space-y-2.5 sm:mt-7 sm:space-y-3.5">
              {DAILY.map((n) => (
                <li key={n.name}>
                  <div className="flex items-baseline justify-between gap-3 text-[13.5px] sm:text-[14px]">
                    <span>
                      {n.name} <span className="text-muted tabular-nums">· {n.amount}</span>
                    </span>
                    <span className="font-semibold tabular-nums">
                      {n.dv}
                      {n.basis && <span className="ml-1 font-mono text-[11px] font-normal text-ink/55">{n.basis}</span>}
                    </span>
                  </div>
                  <div className="group relative mt-1 h-2 rounded-[4px] bg-ink/8 sm:mt-1.5">
                    <span className="absolute inset-y-0 left-0 rounded-[4px] bg-cocoa" style={{ width: `${Math.min(n.pct, 100)}%` }} />
                    <Tip>{n.name}: {n.amount}, {n.dv} of daily {n.basis === 'AI' ? 'adequate intake' : n.micro ? 'RDA' : 'value'}</Tip>
                  </div>
                </li>
              ))}
            </ul>

            <p className="mt-7 text-xs leading-relaxed text-ink/55">
              As given in our nutrition table: energy against a 2,000 kcal day, vitamins and minerals against the ICMR
              recommended dietary allowance (RDA), omega-3 against the adequate intake (AI). Figures are for the launch
              formula; the label on the pouch is the final reference.
            </p>
          </Rise>
        </div>
      </div>
    </section>
  );
}
