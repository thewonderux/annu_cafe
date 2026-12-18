import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { CAFE_CONFIG } from '../data/cafeConfig';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#menu-terminal', label: 'Menu' },
  { href: '#pizza-builder', label: 'Build Pizza' },
  { href: '#cake-studio', label: 'Cake Studio' },
  { href: '#our-story', label: 'Story' },
  { href: '#visit-us', label: 'Visit' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-3 z-40 mx-auto max-w-6xl px-4">
      <div className="flex items-center justify-between gap-8 rounded-full border border-[#FFF3E0]/15 bg-[#0A0708]/85 px-5 py-2.5 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.55)]">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#FFF3E0] whitespace-nowrap shrink-0"
        >
          {CAFE_CONFIG.shortBrand}
        </a>

        {/* Zone 2: Concise single-line text links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#FFF3E0]/75" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#FFC83D] hover:underline underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF4D1C] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FFF3E0] whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.03] hover:bg-[#ff5e33] active:scale-[0.98]"
            aria-label={`Open order cart with ${cartCount} items`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Order</span>
            {cartCount > 0 && (
              <span className="font-mono text-xs bg-[#0A0708]/35 px-1.5 py-0.5 rounded-full tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FFF3E0]/15 text-[#FFF3E0]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="mt-2 flex flex-col gap-1 rounded-2xl border border-[#FFF3E0]/15 bg-[#140E10]/95 p-3 backdrop-blur-md md:hidden"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#FFF3E0] hover:bg-[#1D1417]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
