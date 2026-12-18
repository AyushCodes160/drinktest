// Buttons: 10px radius, colour-only hover, a tiny scale on press. No glow, no lift.
const base =
  'inline-flex h-12 items-center justify-center gap-2 rounded-[10px] px-5 text-sm font-semibold whitespace-nowrap ' +
  'transition-[background-color,border-color,color,transform] duration-150 ease-[var(--ease-out-soft)] active:scale-[0.98]';

const variants = {
  primary: 'bg-accent text-paper hover:bg-accent-strong',
  outline: 'border border-ink/15 bg-paper text-ink hover:border-ink/30 hover:bg-oat',
};

export default function Button({ as: Tag = 'a', variant = 'primary', className = '', children, ...props }) {
  return (
    <Tag className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
