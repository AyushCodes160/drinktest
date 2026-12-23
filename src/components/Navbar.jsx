import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { lockScroll } from '../hooks/lenis';
import Button from './ui/Button';
import { BATCH, BRAND, NAV_LINKS, PREORDER } from '../config';
import Mascot from '../brand/Mascot';

export function Logo({ href = '#top', className = 'text-ink' }) {
  return (
    <a href={href} className={`font-wide -my-2 flex items-center gap-2.5 py-2 text-[15px] font-medium tracking-[0.2em] uppercase ${className}`} aria-label={`${BRAND}, home`}>
      <Mascot height={30} />
      {BRAND}
    </a>
  );
}

// The menu icon: two bars that cross into an X.
function MenuIcon({ open }) {
  const bar = 'absolute left-1/2 h-[1.5px] w-[18px] -translate-x-1/2 rounded-full bg-current transition-transform duration-300 ease-[var(--ease-out-soft)]';
  return (
    <span aria-hidden="true" className="relative block h-4 w-[18px]">
      <span className={`${bar} top-[4px] ${open ? 'translate-y-[3.25px] rotate-45' : ''}`} />
      <span className={`${bar} bottom-[4px] ${open ? '-translate-y-[3.25px] -rotate-45' : ''}`} />
    </span>
  );
}

const EASE = [0.22, 1, 0.36, 1];
const sheet = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2, delay: 0.05 } },
};
const item = {
  hidden: { y: 22, opacity: 0 },
  show: (i) => ({ y: 0, opacity: 1, transition: { duration: 0.55, delay: 0.06 + i * 0.06, ease: EASE } }),
  exit: { y: 8, opacity: 0, transition: { duration: 0.15 } },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Open: lock the page behind the sheet; Escape or a wider screen closes it.
  useEffect(() => {
    if (!open) return undefined;
    lockScroll(true);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const wide = window.matchMedia('(min-width: 768px)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  // Unlock before the link's own click handling scrolls to its section.
  const close = () => {
    lockScroll(false);
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Announcement strip, like the top of a printed label */}
      <div className="bg-cocoa text-gold-soft">
        <p className="caps mx-auto flex h-8 max-w-7xl items-center justify-center gap-3 px-5 text-[10.5px] sm:text-[11px]">
          <span className="whitespace-nowrap">Pre-orders open</span>
          <span aria-hidden="true" className="text-gold/50">·</span>
          <span className="hidden sm:inline">Batch No. <span className="font-mono text-[13px] tracking-normal text-[#e8735f]">{BATCH}</span></span>
          <span aria-hidden="true" className="hidden text-gold/50 sm:inline">·</span>
          <span className="whitespace-nowrap">{Math.round(PREORDER.discount * 100)}% off<span className="hidden sm:inline"> the first batch</span></span>
        </p>
      </div>

      <div className={`transition-[background-color,border-color] duration-300 ${open ? 'border-b border-line bg-paper' : scrolled ? 'border-b border-line bg-paper/92 backdrop-blur-md' : 'border-b border-transparent'}`}>
        <nav
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8"
          aria-label="Main"
          onClick={(e) => open && e.target.closest('a') && close()}
        >
          <Logo />

          <ul className="hidden items-center gap-6 md:flex lg:gap-9">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="caps relative whitespace-nowrap text-[11.5px] text-ink/75 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button href="#reserve" className="h-10 px-5 text-[12px]">Pre-order</Button>
          </div>

          <button
            ref={toggle}
            className="-mr-1.5 grid h-11 w-11 place-items-center rounded-[6px] text-ink transition-colors active:bg-ink/8 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <MenuIcon open={open} />
          </button>
        </nav>
      </div>

      {/* Phones: a full sheet under the header. Big numbered links, then the pre-order card. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="menu"
            variants={sheet}
            initial="hidden"
            animate="show"
            exit="exit"
            className="fixed inset-x-0 top-24 bottom-0 flex flex-col overflow-y-auto overscroll-contain bg-paper px-5 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:hidden"
          >
            <ul className="flex flex-col">
              {NAV_LINKS.map((l, i) => (
                <motion.li key={l.href} variants={item} custom={i} className="border-b border-line">
                  <a href={l.href} onClick={close} className="group flex items-baseline gap-4 py-5 active:opacity-60">
                    <span className="w-8 font-mono text-sm text-stamp tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-wide flex-1 text-[1.75rem] leading-none font-medium uppercase">{l.label}</span>
                    <ArrowRight size={20} aria-hidden="true" className="self-center text-ink/40 transition-transform group-active:translate-x-1" />
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.div variants={item} custom={NAV_LINKS.length} className="stamp mt-auto px-6 pt-6 pb-7" style={{ '--r': '6px' }}>
              <p className="flex items-baseline gap-3 text-xs">
                <span className="font-mono text-base whitespace-nowrap text-stamp">No. {BATCH}</span>
                <span className="caps text-muted">First batch</span>
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                Reserve a box today. Nothing to pay now, and {Math.round(PREORDER.discount * 100)}% off your first order.
              </p>
              <Button href="#reserve" onClick={close} className="mt-5 h-14 w-full" arrow>Pre-order</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
