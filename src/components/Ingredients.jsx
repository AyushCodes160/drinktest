import { useState } from 'react';
import { Plus } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { Rise } from './ui/Reveal';
import { INGREDIENTS } from '../config';
import useMediaQuery from '../hooks/useMediaQuery';

function Name({ ing }) {
  return (
    <span className="font-wide flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold tracking-[0.08em] uppercase">
      {ing.name}
      {ing.role && (
        <span className="rounded-[3px] border border-ink/25 px-1.5 py-0.5 font-mono text-[11px] font-normal tracking-normal normal-case text-ink/70">
          {ing.role}
        </span>
      )}
    </span>
  );
}

const num = (i) => String(i + 1).padStart(2, '0');

export default function Ingredients() {
  // Phones get an accordion (every note stacked open is a very long scroll); from sm up
  // every note is shown.
  const phone = useMediaQuery('(max-width: 639px)');
  const [open, setOpen] = useState(0);

  return (
    <section id="ingredients" data-story="2" className="relative scroll-mt-28 py-20 sm:py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:gap-12 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* The pouch turns to show its printed back here: this whole column on desktop, an
            open gap above the list on phones/tablets. */}
        <div aria-hidden="true" data-stage className="relative h-[50svh] sm:h-[56svh] lg:h-auto" />

        <div>
          <SectionHeading
            number="03"
            eyebrow="Nothing to hide"
            title={['What goes in.', 'Every word', 'explained.']}
            subtitle="Protein, oats, fibre, fats, two plant sweeteners, salt, and 27 vitamins and minerals. If a word looks like chemistry, we tell you what it is."
          />

          <Rise className="panel mt-10 rounded-[4px] px-4 py-1 sm:mt-12 sm:px-8 sm:py-2">
            <ol className="divide-y divide-line">
              {INGREDIENTS.map((ing, i) =>
                phone ? (
                  <li key={ing.name}>
                    <h3>
                      <button
                        type="button"
                        id={`ing-${i}`}
                        aria-expanded={open === i}
                        aria-controls={`ing-${i}-note`}
                        onClick={() => setOpen(open === i ? -1 : i)}
                        className="grid min-h-14 w-full grid-cols-[2.2rem_1fr_1.5rem] items-center gap-x-3 py-3 text-left"
                      >
                        <span className="font-mono text-lg text-stamp tabular-nums">{num(i)}</span>
                        <Name ing={ing} />
                        <Plus
                          size={18}
                          aria-hidden="true"
                          className={`justify-self-end text-ink/60 transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}
                        />
                      </button>
                    </h3>
                    <div
                      id={`ing-${i}-note`}
                      role="region"
                      aria-labelledby={`ing-${i}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out-soft)] ${open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                      <div className="overflow-hidden">
                        <p className="pr-2 pb-4 pl-[3.2rem] text-[15px] leading-relaxed text-muted">{ing.note}</p>
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={ing.name} className="grid grid-cols-[2.4rem_1fr] gap-x-4 py-5 sm:grid-cols-[3rem_1fr]">
                    <span className="pt-0.5 font-mono text-lg text-stamp tabular-nums">{num(i)}</span>
                    <div>
                      <h3><Name ing={ing} /></h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{ing.note}</p>
                    </div>
                  </li>
                ),
              )}
            </ol>
          </Rise>
          {phone && <p className="mt-3 text-xs text-ink/55">Tap any ingredient to read what it does.</p>}
          <p className="mt-4 max-w-xl text-xs leading-relaxed text-ink/55">
            Grouped by what each one does. The full declaration, in label order and with allergen information, is printed on
            the final pouch.
          </p>
        </div>
      </div>
    </section>
  );
}
