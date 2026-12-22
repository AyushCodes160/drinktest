import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BATCH, PREORDER } from '../config';
import useMediaQuery from '../hooks/useMediaQuery';

// Phones: a slim pre-order bar pinned to the bottom once the hero's own button has scrolled
// off the top. It steps aside while the reservation card or the footer is on screen, so it never
// covers the form it points to.
export default function MobileReserveBar() {
  const phone = useMediaQuery('(max-width: 767px)');
  const [past, setPast] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    // "past": the hero's own Reserve button has scrolled off the top of the screen.
    // (A scroll check, not an observer: anchor jumps skip straight past the button, and an
    // observer never reports a jump from below the screen to above it.)
    const heroCta = document.querySelector('[data-story="0"] a[href="#reserve"]');
    const onScroll = () => setPast(!!heroCta && heroCta.getBoundingClientRect().bottom < 0);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // "blocked": the reservation card or the footer is on screen.
    const seen = new Map();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting));
      setBlocked([...seen.values()].some(Boolean));
    });
    [document.getElementById('reserve'), document.querySelector('footer')].filter(Boolean).forEach((t) => {
      seen.set(t, false);
      io.observe(t);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  const show = phone && past && !blocked;
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="bar"
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          exit={{ y: '110%' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-cocoa-deep bg-cocoa px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-gold-soft md:hidden"
        >
          <div className="mx-auto flex max-w-md items-center justify-between gap-3">
            <p className="min-w-0 leading-tight">
              <span className="block font-mono text-[13px] text-[#e8735f]">Batch No. {BATCH}</span>
              <span className="caps block truncate text-[10.5px] text-gold-soft/80">
                {Math.round(PREORDER.discount * 100)}% off<span className="hidden min-[380px]:inline"> · no payment now</span>
              </span>
            </p>
            <a
              href="#reserve"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[6px] bg-gold px-4 text-[12px] font-semibold tracking-[0.14em] text-cocoa-deep uppercase transition-transform active:scale-[0.97]"
            >
              Reserve <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
