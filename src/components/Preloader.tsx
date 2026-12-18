import { useEffect, useState } from 'react';

interface PreloaderProps {
  onDone: () => void;
}

export function Preloader({ onDone }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onDone();
      return;
    }

    let frame = 0;
    const interval = window.setInterval(() => {
      frame += 1;
      const next = Math.min(100, frame * 10);
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(interval);
        setFading(true);
        window.setTimeout(onDone, 350);
      }
    }, 45);

    return () => window.clearInterval(interval);
  }, [onDone]);

  const temp = Math.round(25 + (progress / 100) * 425);

  return (
    <div
      className={`pointer-events-none fixed top-16 left-1/2 z-40 w-[min(92vw,340px)] -translate-x-1/2 rounded-xl border border-[#FFC83D]/30 bg-[#140E10]/95 px-4 py-2.5 shadow-xl backdrop-blur-md transition-opacity duration-300 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      aria-live="polite"
      role="status"
    >
      <div className="flex items-center justify-between font-mono text-[11px] tracking-wider text-[#FFF3E0]/85 mb-1.5">
        <span>IGNITING OVEN</span>
        <span className="text-[#FFC83D] tabular-nums">{temp}°C · {progress}%</span>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-[#0A0708]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#FF4D1C] via-[#FFC83D] to-[#FF2E7E] transition-transform duration-75 origin-left"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>
    </div>
  );
}
