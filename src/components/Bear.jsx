import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Check } from 'lucide-react';
import useMediaQuery from '../hooks/useMediaQuery';
import Mascot from '../brand/Mascot';
import Seal from './ui/Seal';
import SectionHeading from './SectionHeading';
import { Rise } from './ui/Reveal';
import { BRAND, INGREDIENTS, POUCH } from '../config';

const promises = [
  `All ${INGREDIENTS.length} ingredients listed and explained, here and on the pouch`,
  `One ${POUCH.size} serve per pouch, nothing to portion`,
  'Reserve now, nothing to pay until launch',
];

export default function Bear() {
  // Phones: the bear drifts a little against the scroll and the seal turns with it, for depth.
  const section = useRef(null);
  const phone = useMediaQuery('(max-width: 767px)');
  const still = useReducedMotion();
  const drift = phone && !still;
  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'end start'] });
  const bearY = useTransform(scrollYProgress, [0, 1], drift ? [36, -36] : [0, 0]);
  const sealY = useTransform(scrollYProgress, [0, 1], drift ? [-20, 28] : [0, 0]);

  return (
    <section ref={section} id="bear" className="relative z-10 scroll-mt-28 overflow-hidden bg-cocoa py-20 text-gold-soft sm:py-24 md:py-36">
      {/* Fine paper grain over the chocolate */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#fff_0.6px,transparent_0.6px)] [background-size:4px_4px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Rise className="relative mx-auto grid place-items-center">
          {/* Phones: the note sits above the bear; from sm up it hangs off the top-left corner */}
          <p className="mb-5 -rotate-3 text-center font-mono text-[13px] leading-snug text-[#e8735f] sm:absolute sm:-top-2 sm:-left-16 sm:mb-0 sm:max-w-[9rem] sm:-rotate-6 sm:text-left">
            one bar. not the whole box.
          </p>
          <motion.div style={{ y: bearY }} className="text-gold">
            <Mascot height={340} className="h-[260px] w-auto sm:h-[340px]" />
          </motion.div>
          <motion.div style={{ y: sealY }} className="absolute -right-[4.5rem] -bottom-2 sm:-right-14 sm:-bottom-6">
            <Seal size={phone ? 92 : 120} tone="gold" />
          </motion.div>
        </Rise>

        <div>
          <SectionHeading
            tone="gold"
            number="04"
            eyebrow="Meet the bear"
            title={['It takes one bar.', 'Never the', 'whole box.']}
          />
          <Rise as="p" i={1} className="mt-6 max-w-xl text-lg leading-relaxed text-gold-soft/85">
            Our bear is the whole idea in one drawing: take the good thing, enjoy it properly, leave the rest for
            tomorrow. That's what {BRAND} means to us. Proper ice cream, in a portion that leaves you happy, not heavy.
          </Rise>
          <ul className="mt-10 border-t border-gold/25">
            {promises.map((p, i) => (
              <Rise as="li" i={i + 2} key={p} className="flex items-start gap-4 border-b border-gold/25 py-4 text-[15px]">
                <Check size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <span>{p}</span>
              </Rise>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
