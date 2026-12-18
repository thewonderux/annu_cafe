import { useMemo, useState } from 'react';
import { Cake, MessageCircle, Plus, Check } from 'lucide-react';
import {
  CAKE_FLAVOURS,
  CAKE_FROSTING_SWATCHES,
  CAKE_WEIGHTS,
  IMAGES,
  buildWhatsAppUrl,
} from '../data/cafeConfig';
import { CartItem } from '../types/cart';

interface CakeDesignerProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

export function CakeDesigner({ onAddToCart }: CakeDesignerProps) {
  const [flavourId, setFlavourId] = useState('velvet');
  const [tiers, setTiers] = useState<1 | 2 | 3>(2);
  const [frostingId, setFrostingId] = useState('berry');
  const [weightId, setWeightId] = useState('1kg');
  const [eggless, setEggless] = useState(true);
  const [cakeMessage, setCakeMessage] = useState('Happy Birthday Annu!');
  const [addedFlash, setAddedFlash] = useState(false);

  const flavour = CAKE_FLAVOURS.find((f) => f.id === flavourId) || CAKE_FLAVOURS[0];
  const frosting =
    CAKE_FROSTING_SWATCHES.find((s) => s.id === frostingId) || CAKE_FROSTING_SWATCHES[0];
  const weight = CAKE_WEIGHTS.find((w) => w.id === weightId) || CAKE_WEIGHTS[1];

  const totalPrice = useMemo(() => {
    const tierPremium = tiers === 1 ? 0 : tiers === 2 ? 220 : 480;
    return Math.round(flavour.basePrice * weight.multiplier + tierPremium);
  }, [flavour.basePrice, weight.multiplier, tiers]);

  const specSummary = `${flavour.label} · ${tiers} Tier · ${weight.label} · ${frosting.label} Frosting · ${
    eggless ? '100% Eggless' : 'Classic'
  }${cakeMessage.trim() ? ` · Msg: "${cakeMessage.trim()}"` : ''}`;

  const handleAddToCart = () => {
    onAddToCart({
      cartId: `custom-cake-${flavourId}-${tiers}-${frostingId}-${weightId}-${eggless}-${cakeMessage.trim()}`,
      name: `Custom ${flavour.label} Cake`,
      price: totalPrice,
      image: IMAGES.cakeBerryVelvet,
      details: specSummary,
      isCustom: true,
    });
    setAddedFlash(true);
    window.setTimeout(() => setAddedFlash(false), 1200);
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hi Annu Cake & Pizza Cafe! I designed a Custom Cake in your Cake Studio:\n• Flavour: ${flavour.label}\n• Tiers: ${tiers} Tier(s)\n• Frosting Colour: ${frosting.label}\n• Weight: ${weight.label} (${weight.serves})\n• Diet: ${
      eggless ? '100% Eggless' : 'Regular'
    }\n• Message on Cake: "${cakeMessage.trim() || 'No text'}"\n• Estimated Total: ₹${totalPrice}`
  );

  return (
    <section
      id="cake-studio"
      className="border-t border-[#FFF3E0]/10 bg-[#0F090C] py-16 sm:py-24"
      aria-labelledby="cake-studio-heading"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF2E7E]">
            Patisserie Studio · Custom Celebration Architecture
          </p>
          <h2
            id="cake-studio-heading"
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FFF3E0] mt-2 text-balance"
          >
            Birthday ho ya breakup, design your cake live.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left: Form Controls */}
          <div className="lg:col-span-7 space-y-6 rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] p-6 sm:p-8 order-2 lg:order-1">
            {/* Flavour */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#FFF3E0]/65 mb-3">
                01. Sponge &amp; Filling Flavour
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {CAKE_FLAVOURS.map((f) => {
                  const active = f.id === flavourId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFlavourId(f.id)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#FF2E7E] bg-[#FF2E7E]/15 text-[#FFF3E0]'
                          : 'border-[#FFF3E0]/12 bg-[#0A0708]/60 text-[#FFF3E0]/75 hover:border-[#FFF3E0]/30'
                      }`}
                    >
                      <div className="text-sm font-bold truncate">{f.label}</div>
                      <div className="font-mono text-xs text-[#FFF3E0]/55">
                        from ₹{f.basePrice}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tiers & Weight */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#FFF3E0]/65 mb-3">
                  02. Tier Architecture
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {([1, 2, 3] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTiers(t)}
                      className={`rounded-xl border py-2.5 text-center text-sm font-bold transition-colors ${
                        tiers === t
                          ? 'border-[#FFC83D] bg-[#FFC83D]/15 text-[#FFF3E0]'
                          : 'border-[#FFF3E0]/12 bg-[#0A0708]/60 text-[#FFF3E0]/75 hover:border-[#FFF3E0]/30'
                      }`}
                    >
                      {t} {t === 1 ? 'Tier' : 'Tiers'}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#FFF3E0]/65 mb-3">
                  03. Cake Weight
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {CAKE_WEIGHTS.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWeightId(w.id)}
                      className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                        weightId === w.id
                          ? 'border-[#3DFFC4] bg-[#3DFFC4]/12 text-[#FFF3E0]'
                          : 'border-[#FFF3E0]/12 bg-[#0A0708]/60 text-[#FFF3E0]/75 hover:border-[#FFF3E0]/30'
                      }`}
                    >
                      <div className="font-mono text-xs font-bold">{w.label}</div>
                      <div className="text-[11px] text-[#FFF3E0]/55">{w.serves}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Frosting Swatches */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#FFF3E0]/65 mb-3">
                04. Frosting Colour — {frosting.label}
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                {CAKE_FROSTING_SWATCHES.map((sw) => {
                  const active = sw.id === frostingId;
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => setFrostingId(sw.id)}
                      aria-label={`Select ${sw.label} frosting`}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                        active
                          ? 'border-[#FFF3E0] bg-[#1D1417] text-[#FFF3E0]'
                          : 'border-[#FFF3E0]/12 bg-[#0A0708]/60 text-[#FFF3E0]/75 hover:border-[#FFF3E0]/30'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-white/25"
                        style={{ backgroundColor: sw.hex }}
                        aria-hidden="true"
                      />
                      <span>{sw.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Cake Message & Eggless Toggle */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div className="sm:col-span-2">
                <label
                  htmlFor="cake-message-input"
                  className="block font-mono text-xs uppercase tracking-wider text-[#FFF3E0]/65 mb-2"
                >
                  05. Piped Message on Cake
                </label>
                <input
                  id="cake-message-input"
                  type="text"
                  maxLength={32}
                  value={cakeMessage}
                  onChange={(e) => setCakeMessage(e.target.value)}
                  placeholder="e.g. Happy Birthday!"
                  className="w-full rounded-xl border border-[#FFF3E0]/18 bg-[#0A0708] px-4 py-3 text-sm text-[#FFF3E0] placeholder:text-[#FFF3E0]/35 focus:border-[#FF2E7E] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setEggless((prev) => !prev)}
                aria-pressed={eggless}
                className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                  eggless
                    ? 'border-[#3DFFC4]/60 bg-[#3DFFC4]/12 text-[#3DFFC4]'
                    : 'border-[#FFF3E0]/18 bg-[#0A0708] text-[#FFF3E0]/75'
                }`}
              >
                <Check className={`h-4 w-4 ${eggless ? 'opacity-100' : 'opacity-30'}`} aria-hidden="true" />
                <span>{eggless ? '100% Eggless' : 'Classic Egg'}</span>
              </button>
            </div>

            {/* Action row */}
            <div className="border-t border-[#FFF3E0]/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#FFF3E0]/60">Estimated Custom Cake</div>
                <div className="font-mono text-3xl font-extrabold text-[#FF2E7E] tabular-nums">
                  ₹{totalPrice}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF2E7E] px-5 py-3 text-sm font-bold text-[#FFF3E0] hover:bg-[#ff478d] transition-colors whitespace-nowrap"
                >
                  {addedFlash ? (
                    <>
                      <Cake className="h-4 w-4" aria-hidden="true" />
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

          {/* Right: Live Stylized Cake Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 order-1 lg:order-2">
            <div
              className="viewfinder relative flex aspect-square flex-col items-center justify-center rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] p-6 overflow-hidden"
              data-cursor="cake"
            >
              <div
                className="pointer-events-none absolute inset-8 rounded-full blur-2xl opacity-45"
                style={{
                  background: `radial-gradient(circle, ${frosting.hex}55 0%, rgba(255,46,126,0.18) 60%, transparent 80%)`,
                }}
                aria-hidden="true"
              />

              <svg
                viewBox="0 0 320 320"
                className="relative z-10 h-full w-full"
                role="img"
                aria-label={`Live preview of ${tiers} tier ${flavour.label} cake with ${frosting.label} frosting`}
              >
                {/* Pedestal Stand */}
                <rect x="138" y="255" width="44" height="32" rx="4" fill="#2A1F23" />
                <ellipse cx="160" cy="288" rx="68" ry="10" fill="#1F1619" />
                <ellipse cx="160" cy="255" rx="116" ry="14" fill="#3B2C32" />

                {/* Bottom Tier (Always shown) */}
                <g>
                  <rect x="70" y="182" width="180" height="70" rx="12" fill={flavour.spongeColor} />
                  {/* Frosting coat */}
                  <rect x="68" y="180" width="184" height="68" rx="12" fill={frosting.hex} opacity="0.92" />
                  {/* Filling ribbon */}
                  <rect x="68" y="212" width="184" height="8" fill={flavour.fillingColor} opacity="0.65" />
                  {/* Drip */}
                  <path
                    d="M68 184 Q92 204 106 184 Q124 210 144 184 Q165 206 184 184 Q206 208 224 184 Q242 200 252 184 L252 180 L68 180 Z"
                    fill={frosting.dripHex}
                  />
                </g>

                {/* Tier 2 */}
                {tiers >= 2 && (
                  <g className="animate-pop-topping">
                    <rect x="94" y="122" width="132" height="58" rx="10" fill={flavour.spongeColor} />
                    <rect x="92" y="120" width="136" height="56" rx="10" fill={frosting.hex} opacity="0.96" />
                    <rect x="92" y="146" width="136" height="6" fill={flavour.fillingColor} opacity="0.65" />
                    <path
                      d="M92 124 Q112 142 126 124 Q146 146 164 124 Q182 144 202 124 Q216 138 228 124 L228 120 L92 120 Z"
                      fill={frosting.dripHex}
                    />
                  </g>
                )}

                {/* Tier 3 */}
                {tiers >= 3 && (
                  <g className="animate-pop-topping">
                    <rect x="116" y="72" width="88" height="48" rx="9" fill={flavour.spongeColor} />
                    <rect x="114" y="70" width="92" height="46" rx="9" fill={frosting.hex} />
                    <path
                      d="M114 74 Q130 90 144 74 Q160 92 176 74 Q190 88 206 74 L206 70 L114 70 Z"
                      fill={frosting.dripHex}
                    />
                  </g>
                )}

                {/* Topper & Candle */}
                <g
                  style={{
                    transform:
                      tiers === 3
                        ? 'translateY(0px)'
                        : tiers === 2
                          ? 'translateY(50px)'
                          : 'translateY(110px)',
                  }}
                >
                  <rect x="157" y="42" width="6" height="28" rx="2" fill="#FFF3E0" />
                  <path d="M160 24 C166 32, 166 40, 160 41 C154 40, 154 32, 160 24 Z" fill="#FFC83D" />
                  <circle cx="136" cy="66" r="6" fill="#FF2E7E" />
                  <circle cx="184" cy="66" r="6" fill="#FFC83D" />
                </g>

                {/* Piped Chocolate Message Plaque */}
                <g>
                  <rect
                    x="86"
                    y="222"
                    width="148"
                    height="26"
                    rx="6"
                    fill="#140E10"
                    stroke="#FFC83D"
                    strokeWidth="1.2"
                  />
                  <text
                    x="160"
                    y="239"
                    textAnchor="middle"
                    fill="#FFF3E0"
                    fontSize="10.5"
                    fontFamily="Bricolage Grotesque, sans-serif"
                    fontWeight="700"
                  >
                    {(cakeMessage.trim() || 'Annu Cake Studio').slice(0, 24)}
                  </text>
                </g>
              </svg>

              <div className="absolute top-4 left-4 font-mono text-[11px] uppercase tracking-wider text-[#FFF3E0]/75">
                {weight.label} · {eggless ? 'Eggless' : 'Classic'}
              </div>
              <div className="absolute bottom-4 right-4 font-mono text-lg font-bold text-[#FF2E7E] tabular-nums">
                ₹{totalPrice}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
