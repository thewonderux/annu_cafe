import { useMemo, useState } from 'react';
import { Flame, MessageCircle, Plus, RotateCcw } from 'lucide-react';
import {
  IMAGES,
  PIZZA_CRUSTS,
  PIZZA_SAUCES,
  PIZZA_SIZES,
  PIZZA_TOPPINGS,
  buildWhatsAppUrl,
} from '../data/cafeConfig';
import { CartItem } from '../types/cart';

interface PizzaConfiguratorProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

const TOPPING_COORDS = [
  [
    { x: 112, y: 110 },
    { x: 196, y: 198 },
    { x: 156, y: 218 },
  ],
  [
    { x: 198, y: 118 },
    { x: 116, y: 194 },
    { x: 162, y: 98 },
  ],
  [
    { x: 140, y: 142 },
    { x: 184, y: 164 },
    { x: 132, y: 174 },
  ],
  [
    { x: 164, y: 126 },
    { x: 102, y: 154 },
    { x: 214, y: 154 },
  ],
  [
    { x: 176, y: 102 },
    { x: 142, y: 202 },
    { x: 202, y: 178 },
  ],
  [
    { x: 126, y: 128 },
    { x: 176, y: 192 },
    { x: 154, y: 164 },
  ],
  [
    { x: 108, y: 138 },
    { x: 188, y: 138 },
    { x: 168, y: 210 },
  ],
  [
    { x: 146, y: 114 },
    { x: 184, y: 152 },
    { x: 124, y: 188 },
  ],
  [
    { x: 152, y: 152 },
    { x: 132, y: 156 },
    { x: 178, y: 130 },
  ],
];

export function PizzaConfigurator({ onAddToCart }: PizzaConfiguratorProps) {
  const [sizeId, setSizeId] = useState('med');
  const [crustId, setCrustId] = useState('burst');
  const [sauceId, setSauceId] = useState('makhani');
  const [selectedToppings, setSelectedToppings] = useState<string[]>([
    'paneer',
    'capsicum',
    'corn',
  ]);
  const [addedFlash, setAddedFlash] = useState(false);

  const size = PIZZA_SIZES.find((s) => s.id === sizeId) || PIZZA_SIZES[1];
  const crust = PIZZA_CRUSTS.find((c) => c.id === crustId) || PIZZA_CRUSTS[0];
  const sauce = PIZZA_SAUCES.find((s) => s.id === sauceId) || PIZZA_SAUCES[0];

  const activeToppings = useMemo(
    () => PIZZA_TOPPINGS.filter((t) => selectedToppings.includes(t.id)),
    [selectedToppings]
  );

  const totalPrice = useMemo(() => {
    const base = Math.round(crust.price * size.multiplier) + sauce.price;
    const toppingsCost = activeToppings.reduce(
      (sum, t) => sum + Math.round(t.price * (size.id === 'reg' ? 0.85 : size.id === 'lrg' ? 1.2 : 1)),
      0
    );
    return base + toppingsCost;
  }, [crust.price, size, sauce.price, activeToppings]);

  const nutri = useMemo(() => {
    const kcal =
      size.baseKcal +
      crust.kcal +
      activeToppings.reduce((sum, t) => sum + t.kcal, 0);
    const protein = Math.round(
      18 * size.multiplier + activeToppings.reduce((sum, t) => sum + t.protein, 0)
    );
    const spice = Math.min(
      5,
      sauce.spice + activeToppings.reduce((sum, t) => sum + t.spice, 0)
    );
    const meltIndex = Math.min(
      100,
      (crust.id === 'burst' ? 92 : 74) + (selectedToppings.includes('cheese') ? 8 : 0)
    );
    return { kcal, protein, spice, meltIndex };
  }, [size, crust, sauce.spice, activeToppings, selectedToppings]);

  const toggleTopping = (id: string) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const resetConfig = () => {
    setSizeId('med');
    setCrustId('hand');
    setSauceId('marinara');
    setSelectedToppings(['onion', 'capsicum', 'corn']);
  };

  const specSummary = `${size.label} · ${crust.label} · ${sauce.label}${
    activeToppings.length > 0
      ? ` + ${activeToppings.map((t) => t.label).join(', ')}`
      : ''
  }`;

  const handleAddToCart = () => {
    onAddToCart({
      cartId: `custom-pizza-${sizeId}-${crustId}-${sauceId}-${selectedToppings.sort().join('-')}`,
      name: `Custom Lab Pizza (${size.label})`,
      price: totalPrice,
      image: IMAGES.pizzaMakhani,
      details: specSummary,
      isCustom: true,
    });
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1200);
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hi Annu Cake & Pizza Cafe! I'd like to order a Custom Pizza:\n• Size: ${size.label}\n• Crust: ${crust.label}\n• Sauce: ${sauce.label}\n• Toppings: ${
      activeToppings.length > 0 ? activeToppings.map((t) => t.label).join(', ') : 'Classic Cheese Only'
    }\n• Estimated Total: ₹${totalPrice}`
  );

  const visualScale = sizeId === 'reg' ? 0.84 : sizeId === 'lrg' ? 1.06 : 0.95;

  return (
    <section id="pizza-builder" className="py-16 sm:py-24" aria-labelledby="pizza-builder-heading">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF4D1C]">
              Interactive Lab · Custom Pizza Reactor
            </p>
            <h2
              id="pizza-builder-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FFF3E0] mt-2 text-balance"
            >
              Build your custom 450°C pizza.
            </h2>
          </div>
          <button
            type="button"
            onClick={resetConfig}
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-lg border border-[#FFF3E0]/15 px-3.5 py-2 text-xs font-medium text-[#FFF3E0]/75 hover:text-[#FFF3E0] hover:border-[#FFF3E0]/35 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left: Live SVG Pizza Stage + NUTRI-SCAN */}
          <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
            <div
              className="viewfinder relative flex aspect-square items-center justify-center rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] p-6 overflow-hidden"
              data-cursor="pizza"
            >
              <div
                className="pointer-events-none absolute inset-10 rounded-full blur-2xl opacity-45"
                style={{
                  background: `radial-gradient(circle, ${sauce.color}55 0%, rgba(255,200,61,0.22) 60%, transparent 80%)`,
                }}
                aria-hidden="true"
              />

              <svg
                viewBox="0 0 320 320"
                className="relative z-10 h-full w-full transition-transform duration-300"
                style={{ transform: `scale(${visualScale})` }}
                role="img"
                aria-label={`Live preview of ${specSummary}`}
              >
                {/* Wooden peel shadow */}
                <circle cx="160" cy="166" r="134" fill="#060405" opacity="0.65" />

                {/* Crust ring */}
                <circle
                  cx="160"
                  cy="160"
                  r={crust.id === 'thin' ? 124 : 130}
                  fill={crust.id === 'burst' ? '#E4A853' : '#D59852'}
                />
                {crust.id === 'burst' && (
                  <circle
                    cx="160"
                    cy="160"
                    r="119"
                    fill="none"
                    stroke="#FFC83D"
                    strokeWidth="5"
                    strokeDasharray="16 6"
                  />
                )}

                {/* Sauce layer */}
                <circle cx="160" cy="160" r="108" fill={sauce.color} />

                {/* Mozzarella blanket */}
                <circle cx="160" cy="160" r="100" fill="#FFE082" opacity="0.93" />
                {selectedToppings.includes('cheese') && (
                  <>
                    <circle cx="132" cy="132" r="26" fill="#FFF7D6" opacity="0.85" />
                    <circle cx="188" cy="144" r="28" fill="#FFF7D6" opacity="0.85" />
                    <circle cx="152" cy="192" r="30" fill="#FFF7D6" opacity="0.85" />
                  </>
                )}

                {/* Subtle slice cut guides */}
                <g stroke="#0A0708" strokeOpacity="0.16" strokeWidth="1.2">
                  <line x1="160" y1="54" x2="160" y2="266" />
                  <line x1="54" y1="160" x2="266" y2="160" />
                  {size.slices >= 6 && (
                    <>
                      <line x1="85" y1="85" x2="235" y2="235" />
                      <line x1="235" y1="85" x2="85" y2="235" />
                    </>
                  )}
                </g>

                {/* Animated Toppings */}
                {PIZZA_TOPPINGS.map((topping, tIdx) => {
                  if (!selectedToppings.includes(topping.id)) return null;
                  const pts = TOPPING_COORDS[tIdx] || TOPPING_COORDS[0];
                  return (
                    <g key={topping.id} className="animate-pop-topping">
                      {pts.map((pt, pIdx) => {
                        if (topping.shape === 'ring') {
                          return (
                            <circle
                              key={pIdx}
                              cx={pt.x}
                              cy={pt.y}
                              r="8.5"
                              fill="none"
                              stroke={topping.color}
                              strokeWidth="3.8"
                            />
                          );
                        }
                        if (topping.shape === 'cube') {
                          return (
                            <rect
                              key={pIdx}
                              x={pt.x - 8}
                              y={pt.y - 8}
                              width="16"
                              height="16"
                              rx="3.5"
                              fill={topping.color}
                              stroke={topping.id === 'paneer' ? '#E08B3C' : '#0A0708'}
                              strokeWidth="1.2"
                            />
                          );
                        }
                        if (topping.shape === 'oval') {
                          return (
                            <ellipse
                              key={pIdx}
                              cx={pt.x}
                              cy={pt.y}
                              rx="9"
                              ry="6"
                              transform={`rotate(${pIdx * 40} ${pt.x} ${pt.y})`}
                              fill={topping.color}
                            />
                          );
                        }
                        return (
                          <circle
                            key={pIdx}
                            cx={pt.x}
                            cy={pt.y}
                            r="5.5"
                            fill={topping.color}
                          />
                        );
                      })}
                    </g>
                  );
                })}
              </svg>

              <div className="absolute top-4 left-4 font-mono text-[11px] uppercase tracking-wider text-[#FFF3E0]/75">
                {size.label} · {size.slices} Slices
              </div>
              <div className="absolute bottom-4 right-4 font-mono text-lg font-bold text-[#FFC83D] tabular-nums">
                ₹{totalPrice}
              </div>
            </div>

            {/* NUTRI-SCAN Telemetry Panel */}
            <div className="rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] p-5">
              <div className="flex items-center justify-between border-b border-[#FFF3E0]/10 pb-3 mb-4">
                <span className="font-mono text-xs uppercase tracking-wider text-[#3DFFC4]">
                  NUTRI-SCAN TELEMETRY
                </span>
                <span className="font-mono text-xs text-[#FFF3E0]/60">100% VEG</span>
              </div>
              <div className="grid grid-cols-4 gap-3 text-center">
                <div>
                  <div className="font-mono text-lg font-bold text-[#FFF3E0] tabular-nums">
                    {nutri.kcal}
                  </div>
                  <div className="text-[11px] text-[#FFF3E0]/60">kcal</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-bold text-[#FFF3E0] tabular-nums">
                    {nutri.protein}g
                  </div>
                  <div className="text-[11px] text-[#FFF3E0]/60">Protein</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-bold text-[#FFC83D] tabular-nums">
                    {nutri.meltIndex}%
                  </div>
                  <div className="text-[11px] text-[#FFF3E0]/60">Cheese Melt</div>
                </div>
                <div>
                  <div className="font-mono text-lg font-bold text-[#FF4D1C] tabular-nums">
                    {nutri.spice}/5
                  </div>
                  <div className="text-[11px] text-[#FFF3E0]/60">Heat</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Controls */}
          <div className="lg:col-span-7 space-y-7 rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] p-6 sm:p-8">
            {/* Step 1: Size */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#FFF3E0]/65 mb-3">
                01. Select Size
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {PIZZA_SIZES.map((s) => {
                  const active = s.id === sizeId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSizeId(s.id)}
                      className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                        active
                          ? 'border-[#FFC83D] bg-[#FFC83D]/15 text-[#FFF3E0]'
                          : 'border-[#FFF3E0]/12 bg-[#0A0708]/60 text-[#FFF3E0]/75 hover:border-[#FFF3E0]/30'
                      }`}
                    >
                      <div className="text-sm font-bold">{s.label}</div>
                      <div className="font-mono text-xs text-[#FFF3E0]/55 mt-0.5">
                        {s.slices} slices
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Crust */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#FFF3E0]/65 mb-3">
                02. Choose Crust
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PIZZA_CRUSTS.map((c) => {
                  const active = c.id === crustId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCrustId(c.id)}
                      className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                        active
                          ? 'border-[#FF4D1C] bg-[#FF4D1C]/15 text-[#FFF3E0]'
                          : 'border-[#FFF3E0]/12 bg-[#0A0708]/60 text-[#FFF3E0]/75 hover:border-[#FFF3E0]/30'
                      }`}
                    >
                      <div className="text-sm font-bold">{c.label}</div>
                      <div className="text-xs text-[#FFF3E0]/60 mt-0.5">{c.note}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Sauce */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#FFF3E0]/65 mb-3">
                03. Base Sauce
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PIZZA_SAUCES.map((s) => {
                  const active = s.id === sauceId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSauceId(s.id)}
                      className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                        active
                          ? 'border-[#FFC83D] bg-[#FFC83D]/15 text-[#FFF3E0]'
                          : 'border-[#FFF3E0]/12 bg-[#0A0708]/60 text-[#FFF3E0]/75 hover:border-[#FFF3E0]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold">{s.label}</span>
                        {s.price > 0 && (
                          <span className="font-mono text-xs text-[#FFC83D]">+₹{s.price}</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Toppings */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#FFF3E0]/65">
                  04. Add Toppings ({activeToppings.length} selected)
                </h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {PIZZA_TOPPINGS.map((t) => {
                  const active = selectedToppings.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => toggleTopping(t.id)}
                      aria-pressed={active}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors ${
                        active
                          ? 'border-[#3DFFC4]/70 bg-[#3DFFC4]/12 text-[#FFF3E0]'
                          : 'border-[#FFF3E0]/12 bg-[#0A0708]/60 text-[#FFF3E0]/75 hover:border-[#FFF3E0]/30'
                      }`}
                    >
                      <span className="font-medium truncate">{t.label}</span>
                      <span className="font-mono text-xs text-[#FFC83D] shrink-0">
                        +₹{t.price}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Summary & Action Buttons */}
            <div className="border-t border-[#FFF3E0]/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#FFF3E0]/60">Total Custom Pizza Price</div>
                <div className="font-mono text-3xl font-extrabold text-[#FFC83D] tabular-nums">
                  ₹{totalPrice}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF4D1C] px-5 py-3 text-sm font-bold text-[#FFF3E0] hover:bg-[#ff5f33] transition-colors whitespace-nowrap"
                >
                  {addedFlash ? (
                    <>
                      <Flame className="h-4 w-4" aria-hidden="true" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#3DFFC4]/50 bg-[#3DFFC4]/10 px-5 py-3 text-sm font-semibold text-[#3DFFC4] hover:bg-[#3DFFC4]/20 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
