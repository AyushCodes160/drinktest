import { motion } from 'framer-motion';
import Button from './ui/Button';
import Seal from './ui/Seal';
import { RevealLines } from './ui/Reveal';
import { BATCH, INGREDIENTS, POUCH } from '../config';

const EASE = [0.22, 1, 0.36, 1];
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.35 + i * 0.08, ease: EASE } }),
};

const facts = [
  { value: POUCH.size.replace(' ', '\u00a0'), label: 'One pouch, one serve' },
  { value: String(INGREDIENTS.length), label: 'Ingredients, all explained' },
  { value: POUCH.storage.replace(' ', '\u00a0'), label: 'Freezer cold' },
];

export default function Hero() {
  return (
    <section data-story="0" className="relative flex min-h-[100svh] items-start overflow-hidden pt-32 pb-10 lg:items-center lg:pt-28 lg:pb-16">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-5 md:px-8 lg:grid-cols-[1.08fr_1fr]">
        <div className="text-legible relative z-10 text-center lg:text-left">
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0} className="flex items-baseline justify-center gap-3 text-xs lg:justify-start">
            <span className="font-mono text-base whitespace-nowrap text-stamp">No. {BATCH}</span>
            <span className="caps whitespace-nowrap text-muted">Premium <span className="hidden sm:inline">chocolate </span>ice cream</span>
          </motion.p>

          <RevealLines
            as="h1"
            inView={false}
            delay={0.15}
            lines={['Ice cream,', 'simply', 'enough.']}
            className="font-wide mt-5 text-[2.9rem] leading-[0.95] font-medium uppercase sm:text-[4.4rem] lg:text-[4.3rem] xl:text-[4.9rem]"
          />

          {/* Phones/tablets: the pouch floats here, between the headline and the copy */}
          <div aria-hidden="true" data-stage className="h-[34svh] md:h-[38svh] lg:hidden" />

          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2} className="mx-auto mt-2 max-w-[31rem] lg:mt-7 text-lg leading-relaxed text-muted lg:mx-0">
            Rich chocolate ice cream made with milk, cream and real cocoa, in one {POUCH.size} pouch. Enough to be a
            proper treat. Never so much that it stops being one.
          </motion.p>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button href="#reserve" arrow>Reserve the first batch</Button>
            <Button href="#ingredients" variant="outline">What's inside</Button>
          </motion.div>

          <motion.dl variants={fadeUp} initial="hidden" animate="show" custom={4} className="mx-auto mt-12 grid max-w-lg grid-cols-3 border-y border-ink/70 lg:mx-0">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end border-r border-line px-3 py-4 text-left last:border-r-0 first:pl-0">
                <dt className="mt-1 text-[11px] leading-snug text-muted">{f.label}</dt>
                <dd className="font-wide text-2xl font-medium uppercase tabular-nums sm:text-[1.7rem]">{f.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Stage for the 3D pouch (rendered in the fixed layer behind): beside the copy on
            desktop, an open gap under the buttons on phones/tablets so it never sits behind text. */}
        <div aria-hidden="true" data-stage className="relative hidden lg:block lg:h-[660px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.9, ease: EASE }}
            className="absolute top-[6%] right-[2%] hidden lg:block"
          >
            <Seal size={128} />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="absolute bottom-[4%] left-[6%] hidden max-w-[13rem] font-mono text-[13px] leading-snug text-stamp lg:block"
          >
            fig. 1 — the pouch. Slim enough for a pocket, cold enough to need gloves.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
