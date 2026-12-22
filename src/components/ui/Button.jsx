import { ArrowRight } from 'lucide-react';

// Buttons: crisp label-like rectangles. Colour-only hover, the arrow nudges right, a tiny
// press. Primary is the pouch's chocolate with cream type.
const base =
  'group inline-flex h-12 items-center justify-center gap-2.5 rounded-[6px] px-6 text-[13px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap ' +
  'transition-[background-color,border-color,color,transform] duration-200 ease-[var(--ease-out-soft)] active:scale-[0.98]';

const variants = {
  primary: 'bg-cocoa text-card hover:bg-cocoa-deep',
  outline: 'border border-ink/25 text-ink hover:border-ink hover:bg-card',
  gold: 'bg-gold text-cocoa-deep hover:bg-gold-soft',
};

export default function Button({ as: Tag = 'a', variant = 'primary', arrow = false, className = '', children, ...props }) {
  return (
    <Tag className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
      {arrow && <ArrowRight size={16} strokeWidth={2} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />}
    </Tag>
  );
}
