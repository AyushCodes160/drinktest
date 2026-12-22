import { BATCH, INGREDIENTS, POUCH } from '../config';

// A slow ticker of what's in the pouch, printed in gold on chocolate.
const words = ['Milk', 'Cream', 'Real cocoa', 'Chocolate', 'Vanilla extract', POUCH.size, `Batch No. ${BATCH}`, `${INGREDIENTS.length} ingredients`];

export default function Marquee() {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <li key={w} className="font-wide flex items-center text-lg font-medium tracking-[0.12em] uppercase sm:text-xl">
          <span className="px-6 sm:px-9">{w}</span>
          <span className="text-gold/45" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative z-10 overflow-hidden border-y border-cocoa-deep bg-cocoa py-5 text-gold">
      <div className="animate-marquee flex w-max" style={{ '--marquee-duration': '48s' }}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
