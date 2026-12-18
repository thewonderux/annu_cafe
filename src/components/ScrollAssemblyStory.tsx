import { useEffect, useRef, useState } from 'react';

const STAGES = [
  {
    step: '01',
    label: '24H Proofed Dough Base',
    temp: '24°C',
    detail:
      'High-hydration flour cold-fermented for 24 hours so the rim puffs airy and crisp without feeling heavy.',
  },
  {
    step: '02',
    label: 'Crushed Plum Tomato & Herbs',
    temp: '65°C',
    detail:
      'Slow-simmered San Marzano style tomato base seasoned with roasted garlic, sweet basil, and cold-pressed olive oil.',
  },
  {
    step: '03',
    label: 'Double Pull Mozzarella',
    temp: '180°C',
    detail:
      'Cheese itna ki gravity bhi confuse ho jaye — layered fresh mozzarella and cheddar blend for an unbroken melt.',
  },
  {
    step: '04',
    label: 'Charred Toppings & Paneer',
    temp: '320°C',
    detail:
      'Hand-cut capsicum, sweet corn, jalapenos, and smoky marinated malai paneer arranged for even edge-to-edge bite.',
  },
  {
    step: '05',
    label: '450°C Wood-Fire Ignition',
    temp: '450°C',
    detail:
      'Ninety seconds on blazing volcanic stone creates classic leopard spotting while locking steam inside the crumb.',
  },
];

export function ScrollAssemblyStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(total, Math.max(0, -rect.top));
      const ratio = passed / total;
      const idx = Math.min(STAGES.length - 1, Math.floor(ratio * STAGES.length));
      setActiveStage(idx);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const current = STAGES[activeStage];

  return (
    <section
      ref={sectionRef}
      className="relative border-y border-[#FFF3E0]/10 bg-[#0F0A0C] py-16 lg:py-0 lg:min-h-[190vh]"
      aria-labelledby="assembly-heading"
    >
      <div className="mx-auto max-w-6xl px-4 lg:sticky lg:top-20 lg:flex lg:min-h-[85vh] lg:items-center">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Step timeline & controls */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF4D1C]">
                Scroll Assembly Sequence · Stage {current.step} / 05
              </p>
              <h2
                id="assembly-heading"
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FFF3E0] mt-2 text-balance"
              >
                Anatomy of a 450°C bake.
              </h2>
            </div>

            <div className="space-y-2.5" role="tablist" aria-label="Pizza assembly stages">
              {STAGES.map((stage, idx) => {
                const active = idx === activeStage;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveStage(idx)}
                    className={`w-full text-left rounded-xl border p-4 transition-all duration-200 ${
                      active
                        ? 'border-[#FFC83D]/60 bg-[#1D1417] shadow-[0_0_24px_rgba(255,200,61,0.12)]'
                        : 'border-[#FFF3E0]/10 bg-[#140E10]/60 hover:border-[#FFF3E0]/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums ${
                            active ? 'text-[#FFC83D]' : 'text-[#FFF3E0]/45'
                          }`}
                        >
                          {stage.step}
                        </span>
                        <span className="font-display text-base sm:text-lg font-bold text-[#FFF3E0]">
                          {stage.label}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#FF4D1C] tabular-nums">
                        {stage.temp}
                      </span>
                    </div>
                    {active && (
                      <p className="mt-2 text-sm text-[#FFF3E0]/75 leading-relaxed">
                        {stage.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live assembling Pizza Visualizer */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative flex aspect-square w-full max-w-[420px] items-center justify-center rounded-3xl border border-[#FFF3E0]/12 bg-[#140E10] p-6">
              {/* Fire glow intensifies on Stage 4+ */}
              <div
                className="pointer-events-none absolute inset-4 rounded-full transition-opacity duration-500 blur-2xl"
                style={{
                  opacity: activeStage >= 4 ? 0.85 : activeStage >= 2 ? 0.35 : 0.1,
                  background:
                    'radial-gradient(circle, rgba(255,77,28,0.65) 0%, rgba(255,200,61,0.35) 55%, transparent 75%)',
                }}
                aria-hidden="true"
              />

              <svg viewBox="0 0 320 320" className="relative z-10 h-full w-full">
                {/* Stage 1: Dough base */}
                <g
                  className="transition-all duration-500"
                  style={{
                    opacity: activeStage >= 0 ? 1 : 0.2,
                    transform: activeStage >= 0 ? 'scale(1)' : 'scale(0.85)',
                    transformOrigin: '160px 160px',
                  }}
                >
                  <circle cx="160" cy="160" r="130" fill="#D9A86C" />
                  <circle cx="160" cy="160" r="115" fill="#E8BE82" />
                </g>

                {/* Stage 2: Sauce */}
                <g
                  className="transition-all duration-500"
                  style={{
                    opacity: activeStage >= 1 ? 1 : 0,
                    transform: activeStage >= 1 ? 'scale(1)' : 'scale(0.4)',
                    transformOrigin: '160px 160px',
                  }}
                >
                  <circle cx="160" cy="160" r="108" fill="#C9331B" />
                  <circle cx="160" cy="160" r="96" fill="#DD3E22" opacity="0.85" />
                </g>

                {/* Stage 3: Cheese */}
                <g
                  className="transition-all duration-500"
                  style={{
                    opacity: activeStage >= 2 ? 1 : 0,
                    transform: activeStage >= 2 ? 'scale(1)' : 'scale(0.5)',
                    transformOrigin: '160px 160px',
                  }}
                >
                  <circle cx="160" cy="160" r="100" fill="#FFE082" opacity="0.92" />
                  <circle cx="135" cy="130" r="24" fill="#FFF3C4" opacity="0.7" />
                  <circle cx="190" cy="145" r="28" fill="#FFF3C4" opacity="0.7" />
                  <circle cx="155" cy="195" r="30" fill="#FFF3C4" opacity="0.7" />
                </g>

                {/* Stage 4: Toppings */}
                <g
                  className="transition-all duration-500"
                  style={{
                    opacity: activeStage >= 3 ? 1 : 0,
                    transform: activeStage >= 3 ? 'translateY(0px)' : 'translateY(-18px)',
                  }}
                >
                  {/* Paneer cubes */}
                  <rect x="115" y="105" width="18" height="18" rx="4" fill="#FFF6D6" stroke="#E08B3C" strokeWidth="2" />
                  <rect x="182" y="112" width="18" height="18" rx="4" fill="#FFF6D6" stroke="#E08B3C" strokeWidth="2" />
                  <rect x="148" y="150" width="20" height="20" rx="4" fill="#FFF6D6" stroke="#E08B3C" strokeWidth="2" />
                  <rect x="118" y="182" width="18" height="18" rx="4" fill="#FFF6D6" stroke="#E08B3C" strokeWidth="2" />
                  <rect x="188" y="176" width="18" height="18" rx="4" fill="#FFF6D6" stroke="#E08B3C" strokeWidth="2" />
                  {/* Capsicum & Jalapeno rings */}
                  <circle cx="155" cy="100" r="8" fill="none" stroke="#39D98A" strokeWidth="4" />
                  <circle cx="102" cy="152" r="8" fill="none" stroke="#7EE04F" strokeWidth="4" />
                  <circle cx="212" cy="150" r="8" fill="none" stroke="#39D98A" strokeWidth="4" />
                  <circle cx="160" cy="212" r="8" fill="none" stroke="#7EE04F" strokeWidth="4" />
                  {/* Sweet corn & Paprika */}
                  <circle cx="136" cy="138" r="5" fill="#FF3355" />
                  <circle cx="195" cy="138" r="5" fill="#FFC83D" />
                  <circle cx="142" cy="186" r="5" fill="#FFC83D" />
                  <circle cx="182" cy="202" r="5" fill="#FF3355" />
                </g>

                {/* Stage 5: Leopard fire char & basil */}
                <g
                  className="transition-opacity duration-500"
                  style={{ opacity: activeStage >= 4 ? 1 : 0 }}
                >
                  <ellipse cx="75" cy="75" rx="9" ry="5" transform="rotate(-35 75 75)" fill="#2D160F" opacity="0.8" />
                  <ellipse cx="235" cy="68" rx="11" ry="5" transform="rotate(28 235 68)" fill="#2D160F" opacity="0.8" />
                  <ellipse cx="268" cy="195" rx="10" ry="5" transform="rotate(75 268 195)" fill="#2D160F" opacity="0.8" />
                  <ellipse cx="86" cy="248" rx="11" ry="5" transform="rotate(32 86 248)" fill="#2D160F" opacity="0.8" />
                  <ellipse cx="160" cy="38" rx="10" ry="4.5" fill="#2D160F" opacity="0.75" />
                  {/* Fresh basil */}
                  <path d="M158 156c8-12 22-8 18 4-4 10-18 6-18-4z" fill="#2BA859" />
                  <path d="M152 162c-10-8-18 2-10 10 8 6 16-2 10-10z" fill="#35C46A" />
                </g>
              </svg>

              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-xs text-[#FFF3E0]/75">
                <span>STAGE {current.step}</span>
                <span className="text-[#FFC83D] tabular-nums">{current.temp}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
