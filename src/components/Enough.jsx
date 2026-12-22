import { useRef, useState } from 'react';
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
  const rail = useRef(null);
  const [active, setActive] = useState(0);

  // Phones: which card is centred in the swipe rail, for the counter underneath.
  const onRailScroll = () => {
    const el = rail.current;
    if (!el) return;
    const cards = [...el.children];
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    cards.forEach((c, i) => {
      if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - mid)) best = i;
    });
    setActive(best);
  };

  const goTo = (i) => {
    const el = rail.current;
    const card = el?.children[i];
    if (card) el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' });
  };

  return (
    <section id="enough" data-story="1" className="relative scroll-mt-28 py-20 sm:py-24 md:py-36">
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

          {/* Phones: a swipe rail of stamps (the next one peeks in from the right).
              From sm up: three columns, as before. */}
          <ol
            ref={rail}
            onScroll={onRailScroll}
            aria-label="Why one pouch is enough"
            className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pt-2 pb-6 sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:p-0"
          >
            {points.map((p, i) => (
              <Rise
                as="li"
                i={i}
                key={p.title}
                className="stamp w-[80%] max-w-[20rem] shrink-0 snap-center px-6 pt-7 pb-8 transition-transform duration-300 hover:-translate-y-1 sm:w-auto sm:max-w-none"
              >
                <span className="font-mono text-2xl text-stamp">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-wide mt-4 text-[15px] font-semibold tracking-[0.08em] uppercase">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </Rise>
            ))}
          </ol>

          {/* Phones: where you are in the rail, and a tap target for each card */}
          <div className="mt-1 flex items-center justify-between sm:hidden">
            <p className="font-mono text-sm text-ink/60 tabular-nums" aria-live="polite">
              <span className="text-stamp">{String(active + 1).padStart(2, '0')}</span> / {String(points.length).padStart(2, '0')}
            </p>
            <div className="flex items-center">
              {points.map((p, i) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show card ${i + 1}: ${p.title}`}
                  aria-current={active === i}
                  className="grid h-11 w-9 place-items-center"
                >
                  <span className={`block h-[3px] rounded-full transition-all duration-300 ${active === i ? 'w-6 bg-ink' : 'w-3 bg-ink/25'}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
