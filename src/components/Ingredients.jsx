import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { INGREDIENTS } from '../config';

export default function Ingredients() {
  return (
    <section id="ingredients" data-story="2" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Stage for the bottle and its cream vortex: this whole column on desktop,
            an open gap above the panel on phones/tablets. */}
        <div aria-hidden="true" data-stage className="h-[60svh] lg:h-auto" />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="panel rounded-[20px] p-6 md:p-10"
        >
          <SectionHeading
            align="left"
            eyebrow="Ingredients"
            title="Six ingredients, nothing else"
            subtitle="Every input is chosen for absorption and digestion. This is exactly what goes into each 500 mL bottle."
          />

          <ol className="label-rule mt-10 divide-y divide-line border-b border-line">
            {INGREDIENTS.map((ing, i) => (
              <li key={ing.name} className="flex gap-5 py-5 md:gap-6">
                <span className="pt-1 text-xs text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-lg font-semibold">{ing.name}</h3>
                    <span className="font-wide shrink-0 font-semibold tabular-nums">{ing.amount}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{ing.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
