import SectionHeading from './SectionHeading';
import { Rise } from './ui/Reveal';
import { NUTRITION, SERVING } from '../config';

const headline = [
  { value: SERVING.kcal.split(' ')[0], unit: 'kcal', label: 'Energy' },
  { value: SERVING.protein.split(' ')[0], unit: 'g', label: 'Protein' },
  { value: SERVING.fibre.split(' ')[0], unit: 'g', label: 'Fibre' },
  { value: SERVING.sugar.replace(' g', ''), unit: 'g', label: 'Sugar, none added' },
];

// The founder's nutrition table, per serving. The section has its own paper background so the
// 3D pouch (in the fixed layer behind the page) never shows through the table on desktop.
export default function Nutrition() {
  const macros = NUTRITION.filter((n) => !n.micro);
  const micros = NUTRITION.filter((n) => n.micro);

  const row = (n) => (
    <tr key={n.name} className="border-b border-line last:border-b-0">
      <th scope="row" className={`py-3 pr-3 text-left font-normal ${n.sub ? 'pl-4 sm:pl-6' : ''}`}>
        <span className={n.sub ? 'text-[15px]' : 'font-wide text-[14px] font-semibold tracking-[0.06em] uppercase'}>{n.name}</span>
        {n.form && <span className="mt-0.5 block font-mono text-[12px] text-ink/60">{n.form}</span>}
      </th>
      <td className="py-3 pr-3 text-right text-[15px] whitespace-nowrap tabular-nums">{n.amount}</td>
      <td className="py-3 text-right text-[15px] whitespace-nowrap tabular-nums">
        {n.dv}
        {n.basis && <span className="ml-1 font-mono text-[11px] text-ink/55">{n.basis}</span>}
      </td>
    </tr>
  );

  return (
    <section id="nutrition" className="relative z-10 scroll-mt-28 bg-paper py-20 sm:py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            number="04"
            eyebrow="Per serving"
            title={['Read the', 'back of', 'the pouch.']}
            subtitle="Every figure here is from our nutrition table, the same one printed on the back of every pouch."
          />
          <dl className="mt-10 grid grid-cols-2 border-t border-ink/70 sm:mt-12">
            {headline.map((h, i) => (
              <Rise
                key={h.label}
                i={i}
                className={`flex flex-col-reverse justify-end border-b border-line py-5 ${i % 2 ? 'pl-5 sm:pl-6' : 'border-r pr-5 sm:pr-6'}`}
              >
                <dt className="mt-1 text-[13px] text-muted">{h.label}</dt>
                <dd className="font-wide text-[2.4rem] leading-none font-medium tabular-nums sm:text-5xl">
                  {h.value}
                  <span className="ml-1.5 text-lg font-normal text-ink/60 sm:text-xl">{h.unit}</span>
                </dd>
              </Rise>
            ))}
          </dl>
        </div>

        <Rise className="panel self-start rounded-[4px] px-4 py-2 sm:px-8 sm:py-4">
          <table className="w-full border-collapse">
            <caption className="sr-only">Nutrition per serving</caption>
            <thead>
              <tr className="border-b border-ink/70">
                <th scope="col" className="caps py-3 text-left text-[11px] font-normal text-muted">Nutrient</th>
                <th scope="col" className="caps py-3 pr-3 text-right text-[11px] font-normal text-muted">Per serving</th>
                <th scope="col" className="caps py-3 text-right text-[11px] font-normal text-muted">
                  <abbr title="Daily value" className="no-underline">% DV</abbr>
                </th>
              </tr>
            </thead>
            <tbody>
              {macros.map(row)}
              <tr className="border-b border-ink/70">
                <th colSpan={3} scope="rowgroup" className="caps pt-6 pb-2 text-left text-[11px] font-normal text-muted">
                  Vitamins &amp; minerals <span className="normal-case tracking-normal">(5 of {SERVING.micros} shown)</span>
                </th>
              </tr>
              {micros.map(row)}
            </tbody>
          </table>
          <p className="mt-3 mb-2 text-xs leading-relaxed text-ink/55">
            % DV as given in our nutrition table: energy against a 2,000 kcal day, vitamins and minerals against the ICMR
            recommended dietary allowance (RDA), omega-3 against the adequate intake (AI). Figures are for the launch
            formula; the label on the pouch is the final reference.
          </p>
        </Rise>
      </div>
    </section>
  );
}
