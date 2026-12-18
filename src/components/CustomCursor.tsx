import { useEffect, useState } from 'react';

type CursorMode = 'default' | 'pizza' | 'cake' | 'view';

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest('[data-cursor]') as HTMLElement | null;
      const nextMode = (cursorEl?.dataset.cursor as CursorMode) || 'default';
      setMode(nextMode);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [visible]);

  if (!visible) return null;

  const isExpanded = mode !== 'default';

  return (
    <div
      className="custom-cursor-layer pointer-events-none fixed left-0 top-0 z-50 transition-opacity duration-150"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
      aria-hidden="true"
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border transition-transform duration-150 ${
          isExpanded
            ? 'h-12 w-12 border-[#FFC83D] bg-[#0A0708]/85 shadow-[0_0_24px_rgba(255,77,28,0.45)] scale-105'
            : 'h-7 w-7 border-[#FF4D1C]/80 bg-[#FF4D1C]/10 shadow-[0_0_16px_rgba(255,77,28,0.3)]'
        }`}
      >
        {mode === 'pizza' && (
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#FFC83D]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 3L3 20l9-2 9 2L12 3z" />
            <circle cx="12" cy="12" r="1.3" fill="#FF4D1C" stroke="none" />
            <circle cx="10" cy="16" r="1.1" fill="#FF4D1C" stroke="none" />
          </svg>
        )}
        {mode === 'cake' && (
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#FF2E7E]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 14h16v6H4z" />
            <path d="M6 10h12v4H6z" />
            <path d="M12 4v4" />
          </svg>
        )}
        {mode === 'view' && (
          <span className="font-mono text-[10px] font-semibold tracking-wider text-[#FFF3E0]">
            VIEW
          </span>
        )}
      </div>
    </div>
  );
}
