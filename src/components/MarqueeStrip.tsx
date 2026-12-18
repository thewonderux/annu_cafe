export function MarqueeStrip() {
  const items = [
    'WOOD-FIRED AT 450°C',
    '100% EGGLESS CAKES AVAILABLE',
    'CUSTOM PHOTO & TIER CAKES',
    'MIDNIGHT DELIVERY TILL 2 AM',
    '24-HOUR FERMENTED DOUGH',
    'INSTANT WHATSAPP ORDERING',
  ];

  const track = [...items, ...items];

  return (
    <div className="border-y border-[#FFF3E0]/10 bg-[#140E10]/80 py-3.5 overflow-hidden select-none">
      <div className="animate-marquee items-center gap-8 font-mono text-xs sm:text-sm tracking-[0.16em] text-[#FFF3E0]/85">
        {track.map((text, idx) => (
          <span key={idx} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span>{text}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#FF4D1C]" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
