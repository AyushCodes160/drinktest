import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Headline lines that slide up from behind a mask, one after another. The heading itself
// watches the viewport (a masked line counts as off-screen, so it can't trigger itself).
const lineVariants = {
  hidden: { y: '105%' },
  show: (i) => ({ y: 0, transition: { duration: 0.8, delay: i, ease: EASE } }),
};

export function RevealLines({ lines, as = 'h2', className = '', delay = 0, inView = true }) {
  const Tag = motion[as];
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-40px' } }
    : { initial: 'hidden', animate: 'show' };
  return (
    <Tag className={className} {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className="block [text-wrap:balance]" variants={lineVariants} custom={delay + i * 0.09}>
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

// A short fade and rise for blocks of copy and cards.
export function Rise({ as = 'div', i = 0, className = '', children, ...props }) {
  const Comp = motion[as];
  return (
    <Comp
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
      className={className}
      {...props}
    >
      {children}
    </Comp>
  );
}
