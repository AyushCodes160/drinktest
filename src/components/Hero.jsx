import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from './ui/Button';
import { TAGLINE } from '../config';

const stats = [
  { value: '35 g', label: 'Protein' },
  { value: '26', label: 'Vitamins and minerals' },
  { value: '0 g', label: 'Refined sugar' },
];

// One entrance on load: a short fade and rise with a small stagger.
const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.1 + i * 0.05, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Hero() {
  return (
    <section
      data-story="0"
      className="relative flex min-h-[100svh] items-start overflow-hidden pt-24 pb-12 md:pt-32 md:pb-24 lg:items-center"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div className="text-legible relative z-10 text-center lg:text-left">
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0} className="text-sm font-medium text-muted">
            {TAGLINE.join(' ')} <span className="text-ink/30">·</span> Pre-orders open
          </motion.p>

          <motion.h1
            variants={fadeUp} initial="hidden" animate="show" custom={1}
            className="font-wide mt-5 text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]"
          >
            A complete meal in one bottle
          </motion.h1>

          <motion.p
            variants={fadeUp} initial="hidden" animate="show" custom={2}
            className="mx-auto mt-6 max-w-[34rem] text-lg leading-relaxed text-muted lg:mx-0"
          >
            35 g of microfiltered protein, 26 vitamins and minerals, slow carbs and zero refined sugar in
            500 mL. Four hours of steady energy, ready in the time it takes to unscrew the cap.
          </motion.p>

          <motion.div
            variants={fadeUp} initial="hidden" animate="show" custom={3}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Button href="#waitlist" variant="primary">
              Pre-order · 20% off <ArrowRight size={16} strokeWidth={2} />
            </Button>
            <Button href="#nutrition" variant="outline">See the formula</Button>
          </motion.div>

          <motion.dl
            variants={fadeUp} initial="hidden" animate="show" custom={4}
            className="label-rule mx-auto mt-12 grid max-w-lg grid-cols-3 lg:mx-0"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end border-r border-line pt-4 pr-4 last:border-r-0 [&:not(:first-child)]:pl-4">
                <dt className="mt-1 text-xs text-muted">{s.label}</dt>
                <dd className="font-wide text-2xl font-semibold tabular-nums sm:text-[1.75rem]">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Stage for the 3D bottle (rendered in the fixed story layer behind): beside the copy
            on desktop, an open gap under the buttons on phones/tablets so it never sits behind
            text. */}
        <div aria-hidden="true" data-stage className="h-[34svh] lg:h-[620px]" />
      </div>
    </section>
  );
}
