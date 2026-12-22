import { Check } from 'lucide-react';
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
  return (
    <section id="bear" className="relative z-10 scroll-mt-28 overflow-hidden bg-cocoa py-24 text-gold-soft md:py-36">
      {/* Fine paper grain over the chocolate */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#fff_0.6px,transparent_0.6px)] [background-size:4px_4px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <Rise className="relative mx-auto grid place-items-center">
          <div className="text-gold">
            <Mascot height={340} className="h-[240px] w-auto sm:h-[340px]" />
          </div>
          <Seal size={120} tone="gold" className="absolute -right-4 -bottom-6 sm:-right-14" />
          <p className="absolute -top-2 -left-4 max-w-[9rem] -rotate-6 font-mono text-[13px] leading-snug text-[#e8735f] sm:-left-16">
            one bar. not the whole box.
          </p>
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
