import { Rise, RevealLines } from './ui/Reveal';

// Eyebrow (a red typewriter number and tracked caps), a wide-caps title revealed line by line,
// and an optional subtitle.
export default function SectionHeading({ number, eyebrow, title, subtitle, align = 'left', tone = 'ink' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';
  const lines = Array.isArray(title) ? title : [title];
  const sub = tone === 'gold' ? 'text-gold-soft/80' : 'text-muted';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <Rise as="p" className={`flex items-baseline gap-3 text-xs ${align === 'center' ? 'justify-center' : ''}`}>
          {number && <span className="font-mono text-base whitespace-nowrap text-stamp">No. {number}</span>}
          <span className={`caps ${tone === 'gold' ? 'text-gold' : 'text-muted'}`}>{eyebrow}</span>
        </Rise>
      )}
      <RevealLines
        lines={lines}
        className="font-wide mt-4 text-[clamp(1.7rem,8.2vw,2.1rem)] leading-[1.02] font-medium uppercase sm:text-[2.9rem] lg:text-[3.4rem]"
      />
      {subtitle && <Rise as="p" i={1} className={`mt-5 max-w-xl text-base leading-relaxed sm:text-lg ${sub}`}>{subtitle}</Rise>}
    </div>
  );
}
