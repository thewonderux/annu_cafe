import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Flame, Sparkles } from 'lucide-react';
import { CAFE_CONFIG, IMAGES } from '../data/cafeConfig';
import { FoodImage } from './FoodImage';

function AnimatedCounter({ target, suffix = '+' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVal(target);
      return;
    }

    const el = ref.current;
    if (!el) return;
    let started = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const duration = 1100;
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="font-mono tabular-nums">
      {val.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

export function Hero() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const current = CAFE_CONFIG.typingSublines[phraseIdx];
    if (reduced) {
      setTypedText(current);
      return;
    }

    const speed = isDeleting ? 26 : 48;
    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        const next = current.slice(0, typedText.length + 1);
        setTypedText(next);
        if (next === current) {
          window.setTimeout(() => setIsDeleting(true), 1700);
        }
      } else {
        const next = current.slice(0, typedText.length - 1);
        setTypedText(next);
        if (next.length === 0) {
          setIsDeleting(false);
          setPhraseIdx((prev) => (prev + 1) % CAFE_CONFIG.typingSublines.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, phraseIdx]);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Display typography & dual CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#FFC83D]">
              <span>Annu Cake &amp; Pizza Cafe</span>
              <span aria-hidden="true" className="text-[#FFF3E0]/35">·</span>
              <span className="text-[#FFF3E0]/70">{CAFE_CONFIG.labTag}</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[0.94] tracking-tight text-balance">
              <span className="block text-[#FFF3E0]">BAKED IN</span>
              <span className="block text-stroke-cream">THE FUTURE.</span>
            </h1>

            <p className="min-h-[3.25rem] text-lg sm:text-xl text-[#FFF3E0]/85 max-w-xl">
              <span>{typedText}</span>
              <span className="ml-1 inline-block h-5 w-0.5 align-middle bg-[#FF4D1C]" aria-hidden="true" />
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#menu-terminal"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FF4D1C] px-6 py-3.5 text-sm font-semibold text-[#FFF3E0] shadow-[0_0_32px_rgba(255,77,28,0.4)] transition-transform duration-150 hover:scale-[1.02] hover:bg-[#ff5d30] whitespace-nowrap shrink-0"
              >
                <Flame className="h-4 w-4" aria-hidden="true" />
                <span>Order Now</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#cake-studio"
                className="inline-flex items-center gap-2 rounded-xl border border-[#FF2E7E]/60 bg-[#140E10] px-6 py-3.5 text-sm font-semibold text-[#FFF3E0] transition-colors duration-150 hover:border-[#FF2E7E] hover:bg-[#FF2E7E]/15 whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-4 w-4 text-[#FF2E7E]" aria-hidden="true" />
                <span>Design Your Cake</span>
              </a>
            </div>

            {/* Quantitative Proof Strip */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#FFF3E0]/10 pt-6 max-w-lg">
              <div>
                <div className="text-xl sm:text-2xl font-bold text-[#FFC83D]">
                  <AnimatedCounter target={12000} />
                </div>
                <p className="text-xs text-[#FFF3E0]/65 mt-0.5">Pizzas baked fresh</p>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-[#FF2E7E]">
                  <AnimatedCounter target={3500} />
                </div>
                <p className="text-xs text-[#FFF3E0]/65 mt-0.5">Custom eggless cakes</p>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold text-[#3DFFC4] font-mono tabular-nums">
                  450°C
                </div>
                <p className="text-xs text-[#FFF3E0]/65 mt-0.5">Wood-fired deck heat</p>
              </div>
            </div>
          </div>

          {/* Right column: Hero food stage with glowing ember radial + orbital frame */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div
              className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,77,28,0.28)_0%,rgba(255,46,126,0.12)_48%,transparent_72%)] blur-2xl"
              aria-hidden="true"
            />

            {/* Subtle rotating orbital ring */}
            <div
              className="pointer-events-none absolute h-[92%] w-[92%] rounded-full border border-dashed border-[#FFC83D]/20 animate-slow-orbit"
              aria-hidden="true"
            />

            <div
              className="viewfinder relative w-full overflow-hidden rounded-2xl border border-[#FFF3E0]/15 bg-[#140E10] shadow-[0_25px_80px_rgba(0,0,0,0.75)] animate-float-gentle"
              data-cursor="view"
            >
              <FoodImage
                src={IMAGES.heroLab}
                alt="Wood-fired artisan pizza with molten mozzarella beside a dark chocolate berry layered cake over glowing embers"
                loading="eager"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0708]/90 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#FFC83D]">
                    Dual Kitchen Lab · Open Till 2 AM
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-[#FFF3E0] mt-0.5">
                    450°C Wood-Fired Pizza &amp; 100% Eggless Celebration Cakes
                  </p>
                </div>
                <a
                  href="#pizza-builder"
                  className="shrink-0 rounded-lg bg-[#FFF3E0]/10 border border-[#FFF3E0]/20 px-3 py-1.5 text-xs font-medium text-[#FFF3E0] backdrop-blur-sm hover:bg-[#FF4D1C] hover:border-[#FF4D1C] transition-colors whitespace-nowrap"
                >
                  Customize
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
