import { Plus } from 'lucide-react';
import { BENTO_HIGHLIGHTS, MENU_ITEMS } from '../data/cafeConfig';
import { CartItem } from '../types/cart';
import { FoodImage } from './FoodImage';

interface BentoShowcaseProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

export function BentoShowcase({ onAddToCart }: BentoShowcaseProps) {
  return (
    <section className="py-16 sm:py-24" aria-labelledby="bento-heading">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFC83D]">
              Lab Signatures · Top 6 Bestsellers
            </p>
            <h2
              id="bento-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FFF3E0] mt-2 text-balance"
            >
              Crowd favourites straight off the stone.
            </h2>
          </div>
          <a
            href="#menu-terminal"
            className="text-sm font-medium text-[#FFC83D] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Browse full menu →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-[240px]">
          {BENTO_HIGHLIGHTS.map((tile) => {
            const matchedMenu = MENU_ITEMS.find((m) => m.id === tile.id);
            return (
              <article
                key={tile.id}
                data-cursor={tile.cursorType}
                className={`viewfinder group relative overflow-hidden rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] ${tile.span}`}
              >
                <FoodImage
                  src={tile.image}
                  alt={tile.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0708]/95 via-[#0A0708]/45 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#FFC83D]">
                      {tile.kicker}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#FFF3E0] mt-0.5 truncate">
                      {tile.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#FFF3E0]/75 line-clamp-1 mt-0.5">
                      {tile.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart({
                        cartId: tile.id,
                        name: matchedMenu?.name || tile.title,
                        price: matchedMenu?.price || tile.price,
                        image: tile.image,
                        details: matchedMenu?.category,
                      })
                    }
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#FFF3E0] px-3.5 py-2 text-xs font-bold text-[#0A0708] transition-colors hover:bg-[#FFC83D] whitespace-nowrap"
                    aria-label={`Add ${tile.title} to cart for rupees ${tile.price}`}
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="font-mono tabular-nums">₹{tile.price}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
