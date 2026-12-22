import { Logo } from './Navbar';
import { BRAND, LEGAL, NAV_LINKS, PRODUCT } from '../config';

const legal = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  ...(LEGAL.contactEmail ? [{ label: 'Contact', href: `mailto:${LEGAL.contactEmail}` }] : []),
];
const YEAR = new Date().getFullYear();

export default function Footer({ home = '' }) {
  return (
    <footer className="relative z-20 overflow-hidden bg-cocoa-deep text-gold-soft">
      <div className="mx-auto max-w-7xl px-5 pt-16 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Logo href={`${home}#top`} className="text-gold" />
            <p className="mt-4 max-w-xs text-sm text-gold-soft/70">{PRODUCT}, simply enough.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-0 text-sm sm:gap-x-14 md:gap-y-3">
            {[...NAV_LINKS.map((l) => ({ ...l, href: `${home}${l.href}` })), { label: 'Pre-order', href: `${home}#reserve` }, ...legal].map((l) => (
              <a key={l.label} href={l.href} className="caps py-3 text-[11.5px] text-gold-soft/75 transition-colors hover:text-gold active:text-gold md:-my-2 md:py-2">{l.label}</a>
            ))}
          </nav>
        </div>
      </div>
      {/* Oversized wordmark, cropped by the bottom edge */}
      <p aria-hidden="true" className="font-wide mt-14 -mb-[0.2em] text-center text-[12.4vw] leading-none font-medium tracking-[0.02em] text-gold/12 uppercase select-none">
        {BRAND}
      </p>
      <div className="relative border-t border-gold/15">
        <p className="mx-auto max-w-7xl px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-xs text-gold-soft/60 md:px-8">© {YEAR} {BRAND}. All rights reserved.</p>
      </div>
    </footer>
  );
}
