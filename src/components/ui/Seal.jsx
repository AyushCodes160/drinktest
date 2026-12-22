import { useId } from 'react';
import Mascot from '../../brand/Mascot';
import { BATCH, BRAND, PRODUCT } from '../../config';

// The round seal from the pouch sticker: ring text around the bear. The ring turns slowly.
export default function Seal({ size = 132, className = '', tone = 'ink' }) {
  const id = useId();
  const text = `${BRAND} · ${PRODUCT} · No. ${BATCH} · `.toUpperCase();
  const color = tone === 'gold' ? 'text-gold' : 'text-ink';
  return (
    <div className={`relative ${color} ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 100 100" className="animate-spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id={id} d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="50" cy="50" r="33" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <text fontSize="6.6" fill="currentColor" style={{ fontStretch: '112%', fontWeight: 500 }}>
          {/* textLength spreads the ring text to exactly one lap */}
          <textPath href={`#${id}`} textLength="249" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <Mascot height={size * 0.4} />
      </div>
    </div>
  );
}
