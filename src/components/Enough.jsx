import SectionHeading from './SectionHeading';
import { Rise } from './ui/Reveal';
import { BRAND, POUCH } from '../config';

const points = [
  {
    title: 'Made to be finished',
    text: `${POUCH.size} is one proper serving. No half-tub sulking in the freezer, no lid to lose, no "just one more spoon".`,
  },
  {
    title: 'Dense, not airy',
    text: 'Milk, cream and milk solids carry the chocolate, so every spoon tastes of something.',
  },
  {
    title: 'Pocket-sized',
    text: 'A slim pouch for the freezer door, a cooler bag, or your hand on the walk home.',
  },
];

export default function Enough() {
  return (
    <section id="enough" data-story="1" className="relative scroll-mt-28 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Phones/tablets: an open stage where the pouch turns, before the copy arrives */}
        <div aria-hidden="true" data-stage className="h-[46svh] lg:hidden" />
        {/* Desktop: copy on the left ~58%; the pouch turns edge-on in the space to the right */}
        <div className="lg:w-[58%]">
          <SectionHeading
            number="02"
            eyebrow="Why “enough”"
            title={['A treat should', 'end before', 'you want it to.']}
            subtitle={`Tubs turn dessert into a negotiation. ${BRAND} comes as one ${POUCH.size} pouch: rich enough that you finish it happy, small enough that you finish it.`}
          />

          <ol className="mt-14 grid gap-5 sm:grid-cols-3">
            {points.map((p, i) => (
              <Rise as="li" i={i} key={p.title} className="stamp px-6 pt-7 pb-8 transition-transform duration-300 hover:-translate-y-1">
                <span className="font-mono text-2xl text-stamp">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-wide mt-4 text-[15px] font-semibold tracking-[0.08em] uppercase">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </Rise>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
