import SectionHeading from './SectionHeading';
import { Rise } from './ui/Reveal';
import { INGREDIENTS } from '../config';

export default function Ingredients() {
  return (
    <section id="ingredients" data-story="2" className="relative scroll-mt-28 py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* The pouch turns to show its printed back here: this whole column on desktop, an
            open gap above the list on phones/tablets. */}
        <div aria-hidden="true" data-stage className="relative h-[56svh] lg:h-auto">
          <p className="absolute bottom-0 left-0 hidden max-w-[14rem] font-mono text-[13px] leading-snug text-stamp lg:block">
            fig. 2 — the back of the pouch. Same list, same order.
          </p>
        </div>

        <div>
          <SectionHeading
            number="03"
            eyebrow="Nothing to hide"
            title={['Nine ingredients.', 'Every one', 'explained.']}
            subtitle="This is the full list from the back of the pouch, in the same order. If a word looks like chemistry, we tell you what it is."
          />

          <Rise className="panel mt-12 rounded-[4px] px-5 py-2 sm:px-8">
            <ol className="divide-y divide-line">
              {INGREDIENTS.map((ing, i) => (
                <li key={ing.name} className="grid grid-cols-[2.4rem_1fr] gap-x-4 py-5 sm:grid-cols-[3rem_1fr]">
                  <span className="pt-0.5 font-mono text-lg text-stamp tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="font-wide flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold tracking-[0.08em] uppercase">
                      {ing.name}
                      {ing.code && (
                        <span className="rounded-[3px] border border-ink/25 px-1.5 py-0.5 font-mono text-[11px] tracking-normal normal-case">
                          {ing.code}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{ing.note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Rise>
        </div>
      </div>
    </section>
  );
}
