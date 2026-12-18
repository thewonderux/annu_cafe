import { useMemo, useState } from 'react';
import { Flame, Plus, Search } from 'lucide-react';
import { MENU_ITEMS, MenuCategory, MenuItem } from '../data/cafeConfig';
import { CartItem } from '../types/cart';
import { FoodImage } from './FoodImage';

interface MenuTerminalProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

const CATEGORIES: MenuCategory[] = [
  'Pizzas',
  'Cakes',
  'Pastries',
  'Drinks & Soups',
  'Combos',
];

function MenuCard({
  item,
  onAdd,
}: {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 7 });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setHovered(false);
  };

  const cursorType =
    item.category === 'Cakes' || item.category === 'Pastries' ? 'cake' : 'pizza';

  return (
    <article
      data-cursor={cursorType}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] transition-transform duration-150 hover:border-[#FFC83D]/50 hover:shadow-[0_18px_45px_rgba(255,77,28,0.14)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1D1417]">
        <FoodImage
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140E10] via-transparent to-transparent" />

        {/* Ingredient reveal overlay on hover / focus */}
        <div
          className={`pointer-events-none absolute inset-x-3 bottom-3 rounded-xl border border-[#FFF3E0]/15 bg-[#0A0708]/88 p-3 backdrop-blur-md transition-opacity duration-200 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#FFC83D] mb-1">
            Ingredients · {item.prepTime}
          </div>
          <p className="text-xs text-[#FFF3E0]/85 line-clamp-2">
            {item.ingredients.join(' · ')}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
          {/* Clean unboxed metadata row */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#FFF3E0]/65">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <span
                className={`inline-block h-2.5 w-2.5 rounded-xs border ${
                  item.isVeg ? 'border-[#3DFFC4] bg-[#3DFFC4]/25' : 'border-[#FF4D1C] bg-[#FF4D1C]/25'
                }`}
                aria-hidden="true"
              />
              <span>{item.isEggless ? 'Veg · Eggless' : 'Pure Veg'}</span>
            </span>

            {item.spiceLevel > 0 ? (
              <span className="inline-flex items-center gap-1 font-mono text-[#FF4D1C]">
                <Flame className="h-3 w-3" aria-hidden="true" />
                <span>Spice {item.spiceLevel}/3</span>
              </span>
            ) : (
              <span className="font-mono text-[#FF2E7E]">Sweet Studio</span>
            )}
          </div>

          <h3 className="font-display text-lg font-bold text-[#FFF3E0] leading-snug">
            {item.name}
          </h3>
          <p className="text-sm text-[#FFF3E0]/70 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#FFF3E0]/10 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-xl font-bold text-[#FFC83D] tabular-nums">
              ₹{item.price}
            </span>
            {item.originalPrice && (
              <span className="font-mono text-xs text-[#FFF3E0]/40 line-through tabular-nums">
                ₹{item.originalPrice}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onAdd(item)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF4D1C] px-4 py-2 text-xs font-bold text-[#FFF3E0] transition-colors hover:bg-[#ff6238] whitespace-nowrap shrink-0"
            aria-label={`Add ${item.name} to cart for rupees ${item.price}`}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>ADD</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function MenuTerminal({ onAddToCart }: MenuTerminalProps) {
  const [activeTab, setActiveTab] = useState<MenuCategory>('Pizzas');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesTab = q ? true : item.category === activeTab;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(q));
      return matchesTab && matchesQuery;
    });
  }, [activeTab, query]);

  const handleAdd = (item: MenuItem) => {
    onAddToCart({
      cartId: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      details: `${item.category}${item.isEggless ? ' · Eggless' : ''}`,
    });
  };

  return (
    <section id="menu-terminal" className="py-16 sm:py-24" aria-labelledby="menu-heading">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FFC83D]">
              Full Menu Terminal · Live Kitchen Inventory
            </p>
            <h2
              id="menu-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FFF3E0] mt-2 text-balance"
            >
              Pick your fuel for tonight.
            </h2>
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FFF3E0]/45"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search paneer, velvet, soup..."
              aria-label="Search menu items"
              className="w-full rounded-xl border border-[#FFF3E0]/15 bg-[#140E10] pl-10 pr-4 py-2.5 text-sm text-[#FFF3E0] placeholder:text-[#FFF3E0]/40 focus:border-[#FFC83D] focus:outline-none"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8 border-b border-[#FFF3E0]/10 pb-4"
          role="tablist"
          aria-label="Menu categories"
        >
          {CATEGORIES.map((cat) => {
            const active = activeTab === cat && !query.trim();
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setQuery('');
                  setActiveTab(cat);
                }}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#FFF3E0] text-[#0A0708]'
                    : 'bg-[#140E10] text-[#FFF3E0]/75 border border-[#FFF3E0]/10 hover:border-[#FFF3E0]/30 hover:text-[#FFF3E0]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#FFF3E0]/12 bg-[#140E10] p-10 text-center">
            <p className="text-base font-medium text-[#FFF3E0]">
              No items matched "{query}".
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 text-sm font-semibold text-[#FFC83D] underline underline-offset-4"
            >
              Clear search filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} onAdd={handleAdd} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
