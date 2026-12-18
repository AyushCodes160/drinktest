import { motion } from 'framer-motion';

// One short fade and rise for the whole heading block.
const rise = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';
  return (
    <motion.div
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      className={`text-legible max-w-2xl ${alignment}`}
    >
      {eyebrow && <p className="text-sm font-medium text-muted">{eyebrow}</p>}
      <h2 className="font-wide mt-3 text-[2rem] leading-[1.08] font-semibold tracking-[-0.02em] sm:text-[2.75rem]">{title}</h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-muted">{subtitle}</p>}
    </motion.div>
  );
}
