import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { BRAND } from '../config';

const reveal = {
  hidden: { opacity: 0, y: 12 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] } }),
};

// Per 500 mL bottle. Energy: protein 35 × 4 + carbs 34 × 4 + fat 16 × 9 = 420 kcal.
// Share of energy: protein 140 (33%), carbs 136 (32%), fat 144 (35%).
const macros = [
  { label: 'Protein', value: '35 g', share: 33, swatch: 'bg-accent', key: true },
  { label: 'Carbohydrate', value: '34 g', share: 32, swatch: 'bg-ink/45' },
  { label: 'Refined sugar', value: '0 g', indent: true },
  { label: 'Fat', value: '16 g', share: 35, swatch: 'bg-ink/15' },
  { label: 'Prebiotic fibre', value: '9 g' },
  { label: 'Vitamins and minerals', value: '26' },
];

const micronutrients = 'methyl-B12, L-5-MTHF folate, D3 + K2, magnesium bisglycinate, zinc picolinate, iron bisglycinate, iodine, selenium, vitamin C and choline';

function NutritionLabel() {
  return (
    <motion.article
      variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
      className="panel rounded-2xl p-6 md:col-span-3 md:p-7"
      aria-labelledby="label-title"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 id="label-title" className="font-wide text-2xl font-semibold">Nutrition</h3>
        <span className="text-sm text-muted">Per 500 mL bottle</span>
      </div>

      <div className="mt-3 border-t-8 border-ink" />
      <div className="flex items-baseline justify-between py-3">
        <span className="font-semibold">Energy</span>
        <span className="font-wide text-3xl font-semibold tabular-nums">420 kcal</span>
      </div>

      {/* Where the energy comes from: one stacked bar, protein carries the accent */}
      <div className="flex h-2 gap-0.5" role="img" aria-label="Energy split: protein 33%, carbohydrate 32%, fat 35%">
        {macros.filter((m) => m.share).map((m) => (
          <span key={m.label} className={`${m.swatch} rounded-[2px]`} style={{ width: `${m.share}%` }} />
        ))}
      </div>

      <dl className="label-rule mt-4">
        {macros.map((m) => (
          <div key={m.label} className={`flex items-baseline justify-between gap-4 border-b border-line py-2.5 ${m.indent ? 'pl-5' : ''}`}>
            <dt className="flex min-w-0 items-baseline gap-2">
              {m.swatch && <span aria-hidden="true" className={`h-2 w-2 shrink-0 translate-y-[-1px] rounded-[2px] ${m.swatch}`} />}
              <span className={m.indent ? 'text-muted' : 'font-medium'}>{m.label}</span>
            </dt>
            <dd className="flex shrink-0 items-baseline gap-3">
              {m.share && <span className="text-sm text-muted tabular-nums">{m.share}% of energy</span>}
              <span className={`font-wide font-semibold tabular-nums ${m.key ? 'text-accent' : ''}`}>{m.value}</span>
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-4 text-sm leading-relaxed text-muted">Includes {micronutrients}.</p>
    </motion.article>
  );
}

export default function Nutrition() {
  return (
    <section id="nutrition" data-story="1" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Phones/tablets: open stage where the cap twists off, before the copy arrives */}
        <div aria-hidden="true" data-stage className="h-[50svh] lg:hidden" />
        {/* Desktop: content takes the left ~60%; the bottle opens in the space to the right. */}
        <div className="lg:w-[60%]">
          <SectionHeading
            eyebrow="The formula"
            title="A complete meal, measured to the gram"
            subtitle="Protein, slow carbs and clean fats in an even split, with the vitamins, minerals and fibre of a full plate."
            align="left"
          />

          <div className="mt-12 grid gap-4 md:grid-cols-5">
            <NutritionLabel />

            <div className="grid gap-4 md:col-span-2">
              <motion.article
                variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} custom={1}
                className="panel rounded-2xl p-6"
              >
                <h3 className="font-wide text-lg font-semibold">Four hours, no crash</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">Low-glycemic carbs release slowly, so energy stays level instead of spiking.</p>
                <svg viewBox="0 0 220 68" className="mt-5 w-full" role="img" aria-label={`Illustration: blood sugar stays level over four hours with ${BRAND}, while a sugary breakfast spikes and crashes`}>
                  {[16, 36, 56].map((y) => <line key={y} x1="0" x2="220" y1={y} y2={y} stroke="rgb(43 35 29 / 0.08)" />)}
                  <path d="M0 54 C 18 8, 34 6, 52 46 S 86 60, 110 58" fill="none" stroke="rgb(43 35 29 / 0.35)" strokeWidth="1.5" strokeDasharray="3 3" />
                  <motion.path
                    d="M0 54 C 30 30, 50 26, 80 26 S 170 26, 220 28"
                    fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round"
                    initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {[0, 55, 110, 165, 220].map((x, i) => (
                    <text key={x} x={Math.min(x, 210)} y="67" fontSize="7" fill="rgb(43 35 29 / 0.5)">{i}h</text>
                  ))}
                </svg>
                <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-muted">
                  <span className="flex items-center gap-1.5"><span className="h-0.5 w-3 bg-accent" />{BRAND}</span>
                  <span className="flex items-center gap-1.5"><span className="w-3 border-t border-dashed border-ink/40" />Sugary breakfast</span>
                  <span className="w-full text-ink/40">Illustrative curve</span>
                </div>
              </motion.article>

              <motion.article
                variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }} custom={2}
                className="panel rounded-2xl p-6"
              >
                <h3 className="font-wide text-lg font-semibold">Easy to digest</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Protease, lactase and amylase break down protein, lactose and starch, and 9 g of prebiotic fibre feeds your gut.
                </p>
              </motion.article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
