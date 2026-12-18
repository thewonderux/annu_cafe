import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Star, Ticket, X } from 'lucide-react';
import {
  COMBO_DEALS,
  IMAGES,
  MENU_ITEMS,
  REVIEWS,
  STORY_MILESTONES,
} from '../data/cafeConfig';
import { CartItem } from '../types/cart';
import { FoodImage } from './FoodImage';

interface StoryReviewsOffersProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

const GALLERY_SHOTS = [
  {
    src: IMAGES.pizzaMakhani,
    title: 'Tandoori Paneer Makhani Burst',
    tag: '450°C Stone Baked',
  },
  {
    src: IMAGES.cakeBerryVelvet,
    title: 'Midnight Berry Ganache Tier',
    tag: 'Eggless Patisserie',
  },
  {
    src: IMAGES.pizzaFarmhouse,
    title: 'Charred Farmhouse Overload',
    tag: '24H Fermented Crust',
  },
  {
    src: IMAGES.cakeButterscotch,
    title: 'Salted Caramel Butterscotch',
    tag: 'Hand-Cracked Praline',
  },
  {
    src: IMAGES.pastryLavaCombo,
    title: 'Molten Choco Lava & Cold Coffee',
    tag: 'Midnight Pairing',
  },
  {
    src: IMAGES.cafePrintedMenu,
    title: 'Original In-Cafe Menu Card',
    tag: 'Classic Neighbourhood Roots',
  },
];

function useMidnightCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    const compute = () => {
      const now = new Date();
      const target = new Date(now);
      target.setHours(26, 0, 0, 0); // Next 2:00 AM
      if (now.getHours() < 2) {
        target.setDate(now.getDate());
        target.setHours(2, 0, 0, 0);
      }
      return Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
    };

    setSecondsLeft(compute());
    const id = window.setInterval(() => setSecondsLeft(compute()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const h = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const s = String(secondsLeft % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export function StoryReviewsOffers({ onAddToCart }: StoryReviewsOffersProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);
  const [lightboxShot, setLightboxShot] = useState<(typeof GALLERY_SHOTS)[number] | null>(null);
  const countdown = useMidnightCountdown();

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <>
      {/* OUR STORY */}
      <section
        id="our-story"
        className="border-t border-[#FFF3E0]/10 bg-[#0D080A] py-16 sm:py-24"
        aria-labelledby="story-heading"
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3DFFC4]">
                Our Story · Kitchen Chronicles
              </p>
              <h2
                id="story-heading"
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FFF3E0] text-balance"
              >
                Annu’s recipe, rebuilt for tomorrow.
              </h2>
              <p className="text-base text-[#FFF3E0]/75 leading-relaxed">
                Humne ek chhoti si neighbourhood oven se shuru kiya tha — jahan har dough ball haath se stretch hota tha aur har birthday cake custom order pe banta tha. Technology badli, kitchen futuristic hua, par taste aur pyaar wahi purana hai.
              </p>
              <blockquote className="rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] p-5">
                <p className="text-sm italic text-[#FFF3E0]/90 leading-relaxed">
                  “Whether it is a 2 AM pizza craving after work or a surprise 3-tier cake for your mom’s 50th, it leaves our counter warm, generous, and zero-shortcut.”
                </p>
                <footer className="mt-3 font-mono text-xs text-[#FFC83D]">
                  — Annu, Founder &amp; Head Baker
                </footer>
              </blockquote>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {STORY_MILESTONES.map((m) => (
                <div
                  key={m.year}
                  className="rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] p-6 transition-colors hover:border-[#FFC83D]/40"
                >
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="font-mono text-sm font-bold text-[#FF4D1C] tabular-nums">
                      {m.year}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#FFF3E0]/45">
                      Log Entry
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#FFF3E0]">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#FFF3E0]/75 leading-relaxed">
                    {m.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HORIZONTAL GALLERY REEL */}
      <section className="py-16 sm:py-20 overflow-hidden" aria-labelledby="gallery-heading">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFC83D]">
                Lab Visual Feed · Drag or Scroll
              </p>
              <h2
                id="gallery-heading"
                className="font-display text-2xl sm:text-4xl font-extrabold text-[#FFF3E0] mt-1"
              >
                Fresh from the oven &amp; icing table.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll gallery left"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFF3E0]/15 bg-[#140E10] text-[#FFF3E0] hover:border-[#FFC83D]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll gallery right"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFF3E0]/15 bg-[#140E10] text-[#FFF3E0] hover:border-[#FFC83D]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            onMouseDown={(e) => {
              setIsDragging(true);
              setStartX(e.pageX - (railRef.current?.offsetLeft || 0));
              setScrollStart(railRef.current?.scrollLeft || 0);
            }}
            onMouseMove={(e) => {
              if (!isDragging || !railRef.current) return;
              e.preventDefault();
              const x = e.pageX - railRef.current.offsetLeft;
              railRef.current.scrollLeft = scrollStart - (x - startX) * 1.4;
            }}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            className="flex gap-5 overflow-x-auto pb-4 cursor-grab active:cursor-grabbing snap-x snap-mandatory"
          >
            {GALLERY_SHOTS.map((shot) => (
              <button
                key={shot.title}
                type="button"
                onClick={() => setLightboxShot(shot)}
                data-cursor="view"
                className="viewfinder group relative shrink-0 w-72 sm:w-80 overflow-hidden rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] text-left snap-start"
              >
                <FoodImage
                  src={shot.src}
                  alt={shot.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-4">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#FFC83D]">
                    {shot.tag}
                  </div>
                  <div className="font-display text-base font-bold text-[#FFF3E0] mt-0.5 truncate">
                    {shot.title}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS & TICKET OFFERS */}
      <section className="border-t border-[#FFF3E0]/10 bg-[#0D080A] py-16 sm:py-24" aria-labelledby="reviews-heading">
        <div className="mx-auto max-w-6xl px-4 space-y-20">
          {/* Reviews */}
          <div>
            <div className="mb-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF2E7E]">
                Verified Orders · Signal Strength 5/5
              </p>
              <h2
                id="reviews-heading"
                className="font-display text-3xl sm:text-4xl font-extrabold text-[#FFF3E0] mt-2"
              >
                What the neighbourhood says at midnight.
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {REVIEWS.map((rev) => (
                <article
                  key={rev.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] p-5"
                >
                  <div>
                    <div className="flex items-center gap-1 text-[#FFC83D] mb-3" aria-label={`${rev.rating} out of 5 stars`}>
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-sm text-[#FFF3E0]/85 leading-relaxed">
                      “{rev.quote}”
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#FFF3E0]/10 pt-3">
                    <div className="font-display text-sm font-bold text-[#FFF3E0]">
                      {rev.name}
                    </div>
                    <div className="text-xs text-[#FFF3E0]/55">{rev.role}</div>
                    <div className="font-mono text-[11px] text-[#3DFFC4] mt-1">
                      {rev.orderTag}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Ticket-style Offers */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFC83D]">
                  Lab Combo Passes · Tonight’s Window
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#FFF3E0] mt-2">
                  Combo tickets that beat ordering solo.
                </h2>
              </div>
              <div className="font-mono text-xs text-[#FF4D1C] bg-[#140E10] border border-[#FF4D1C]/35 rounded-xl px-4 py-2.5 tabular-nums">
                MIDNIGHT KITCHEN CLOSES IN {countdown}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {COMBO_DEALS.map((deal) => {
                const matched = MENU_ITEMS.find((m) => m.id === deal.menuItemId);
                return (
                  <div
                    key={deal.id}
                    className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-2xl border border-dashed border-[#FFC83D]/45 bg-[#140E10] p-6"
                  >
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-2 font-mono text-xs text-[#FFC83D]">
                        <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>PASS {deal.code} · SAVE ₹{deal.saveAmount}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#FFF3E0]">
                        {deal.title}
                      </h3>
                      <p className="text-sm text-[#FFF3E0]/70">{deal.description}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onAddToCart({
                          cartId: deal.menuItemId,
                          name: deal.title,
                          price: deal.price,
                          image: matched?.image || IMAGES.pastryLavaCombo,
                          details: `Combo Pass ${deal.code}`,
                        })
                      }
                      className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC83D] px-5 py-3 text-sm font-extrabold text-[#0A0708] hover:bg-[#ffd666] transition-colors whitespace-nowrap"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span className="font-mono tabular-nums">₹{deal.price}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {lightboxShot && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShot.title}
          onClick={() => setLightboxShot(null)}
        >
          <div
            className="relative max-w-2xl w-full overflow-hidden rounded-2xl border border-[#FFF3E0]/20 bg-[#140E10]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxShot(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0A0708]/80 text-[#FFF3E0] hover:bg-[#FF4D1C]"
            >
              <X className="h-4 w-4" />
            </button>
            <FoodImage
              src={lightboxShot.src}
              alt={lightboxShot.title}
              className="max-h-[75vh] w-full object-contain bg-[#0A0708]"
            />
            <div className="p-4 flex items-center justify-between gap-4 border-t border-[#FFF3E0]/10">
              <div>
                <div className="font-mono text-xs text-[#FFC83D]">{lightboxShot.tag}</div>
                <div className="font-display text-lg font-bold text-[#FFF3E0]">
                  {lightboxShot.title}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
