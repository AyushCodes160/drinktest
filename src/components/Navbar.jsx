import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from './ui/Button';
import { BATCH, BRAND, NAV_LINKS, PREORDER } from '../config';
import Mascot from '../brand/Mascot';

export function Logo({ href = '#top', className = 'text-ink' }) {
  return (
    <a href={href} className={`font-wide flex items-center gap-2.5 text-[15px] font-medium tracking-[0.2em] uppercase ${className}`} aria-label={`${BRAND}, home`}>
      <Mascot height={30} />
      {BRAND}
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

      <div className={`transition-[background-color,border-color] duration-300 ${scrolled || open ? 'border-b border-line bg-paper/92 backdrop-blur-md' : 'border-b border-transparent'}`}>
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Main">
          <Logo />

          <ul className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="caps relative text-[11.5px] text-ink/75 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button href="#reserve" className="h-10 px-5 text-[12px]">Pre-order</Button>
          </div>

          <button
            className="grid h-11 w-11 place-items-center rounded-[6px] border border-ink/20 md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {open && (
          <div id="mobile-menu" className="border-t border-line px-5 pt-3 pb-6 md:hidden">
            <ul className="flex flex-col">
              {NAV_LINKS.map((l) => (
                <li key={l.href} className="border-b border-line">
                  <a href={l.href} onClick={() => setOpen(false)} className="caps block py-4 text-[13px] text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button href="#reserve" onClick={() => setOpen(false)} className="mt-5 w-full" arrow>Pre-order</Button>
          </div>
        )}
      </div>
    </header>
  );
}
