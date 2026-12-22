import SectionHeading from './SectionHeading';
import { Rise } from './ui/Reveal';
import { REVIEWS } from '../config';

// Shown only once there are real, attributable reviews in config.js.
export default function Reviews() {
  return (
    <section id="reviews" className="relative scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading number="05" eyebrow="First tastes" title={['What people', 'said']} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Rise as="li" i={i} key={r.name} className="stamp px-7 py-8">
              <blockquote className="text-[17px] leading-relaxed">“{r.text}”</blockquote>
              <p className="caps mt-5 text-[11px] text-muted">{r.name}{r.role ? ` · ${r.role}` : ''}</p>
            </Rise>
          ))}
        </ul>
      </div>
    </section>
  );
}
