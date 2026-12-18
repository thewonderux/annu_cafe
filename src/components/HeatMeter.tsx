import { useEffect, useState } from 'react';

export function HeatMeter() {
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollRatio(ratio);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const temp = Math.round(25 + scrollRatio * 425);

  return (
    <>
      {/* Ambient scroll-driven heat glow across page */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 transition-opacity duration-300"
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle at 80% ${20 + scrollRatio * 65}%, rgba(255, 77, 28, ${
            0.08 + scrollRatio * 0.14
          }) 0%, rgba(255, 46, 126, ${0.04 + (1 - scrollRatio) * 0.05}) 40%, transparent 72%)`,
        }}
      />

      {/* Desktop vertical heat meter */}
      <aside
        className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex"
        aria-label={`Oven heat level ${temp} degrees Celsius`}
      >
        <span className="font-mono text-[10px] tracking-widest text-[#FFF3E0]/55 tabular-nums">
          450°C
        </span>
        <div className="relative h-40 w-1.5 overflow-hidden rounded-full bg-[#1D1417] border border-white/10">
          <div
            className="absolute bottom-0 left-0 right-0 rounded-full bg-gradient-to-t from-[#3DFFC4] via-[#FFC83D] to-[#FF4D1C] transition-transform duration-150 origin-bottom"
            style={{
              height: '100%',
              transform: `scaleY(${Math.max(0.06, scrollRatio)})`,
            }}
          />
        </div>
        <span className="font-mono text-[11px] font-semibold text-[#FFC83D] tabular-nums">
          {temp}°C
        </span>
      </aside>
    </>
  );
}
