import { Component, ReactNode, useCallback, useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { HeatMeter } from './components/HeatMeter';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeStrip } from './components/MarqueeStrip';
import { BentoShowcase } from './components/BentoShowcase';
import { ScrollAssemblyStory } from './components/ScrollAssemblyStory';
import { PizzaConfigurator } from './components/PizzaConfigurator';
import { CakeDesigner } from './components/CakeDesigner';
import { MenuTerminal } from './components/MenuTerminal';
import { StoryReviewsOffers } from './components/StoryReviewsOffers';
import { VisitFooter } from './components/VisitFooter';
import { CartDrawer } from './components/CartDrawer';
import { CartItem } from './types/cart';

const CART_STORAGE_KEY = 'annu-cafe-cart-v1';

class RenderBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message || 'Render error' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0A0708] px-6 text-center text-[#FFF3E0]">
          <h1 className="font-display text-2xl font-bold text-[#FFC83D]">
            Annu Cake &amp; Pizza Cafe
          </h1>
          <p className="mt-2 text-sm text-[#FFF3E0]/75">{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-xl bg-[#FF4D1C] px-5 py-2.5 text-sm font-bold text-[#FFF3E0]"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const handlePreloaderDone = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  const addToCart = (incoming: Omit<CartItem, 'quantity'>) => {
    setCart((prev) => {
      const existing = prev.find((it) => it.cartId === incoming.cartId);
      if (existing) {
        return prev.map((it) =>
          it.cartId === incoming.cartId
            ? { ...it, quantity: it.quantity + 1 }
            : it
        );
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });
    setToast(`Added ${incoming.name}`);
    window.setTimeout(() => setToast(null), 2000);
  };

  const updateQty = (cartId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((it) =>
          it.cartId === cartId ? { ...it, quantity: it.quantity + delta } : it
        )
        .filter((it) => it.quantity > 0)
    );
  };

  const removeItem = (cartId: string) => {
    setCart((prev) => prev.filter((it) => it.cartId !== cartId));
  };

  const totalItems = cart.reduce((sum, it) => sum + it.quantity, 0);
  const totalAmount = cart.reduce((sum, it) => sum + it.price * it.quantity, 0);

  return (
    <RenderBoundary>
      <div className="relative min-h-screen bg-[#0A0708] text-[#FFF3E0] lab-grid-bg">
        {!preloaderDone && <Preloader onDone={handlePreloaderDone} />}
        <CustomCursor />
        <HeatMeter />

        <Navbar cartCount={totalItems} onOpenCart={() => setCartOpen(true)} />

        <main>
          <Hero />
          <MarqueeStrip />
          <BentoShowcase onAddToCart={addToCart} />
          <ScrollAssemblyStory />
          <PizzaConfigurator onAddToCart={addToCart} />
          <CakeDesigner onAddToCart={addToCart} />
          <MenuTerminal onAddToCart={addToCart} />
          <StoryReviewsOffers onAddToCart={addToCart} />
          <VisitFooter />
        </main>

        <CartDrawer
          open={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeItem}
          onClear={() => setCart([])}
        />

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-20 sm:bottom-6 left-1/2 z-40 -translate-x-1/2 rounded-full border border-[#FFC83D]/40 bg-[#140E10]/95 px-5 py-2.5 text-xs font-semibold text-[#FFF3E0] shadow-xl backdrop-blur-md"
          >
            {toast}
          </div>
        )}

        {totalItems > 0 && !cartOpen && (
          <div className="fixed bottom-3 left-4 right-4 z-30 md:hidden">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex w-full items-center justify-between rounded-2xl bg-[#FF4D1C] px-5 py-3 text-sm font-bold text-[#FFF3E0] shadow-[0_12px_35px_rgba(255,77,28,0.45)]"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span className="font-mono tabular-nums">{totalItems} items</span>
              </span>
              <span>View Order · ₹{totalAmount}</span>
            </button>
          </div>
        )}
      </div>
    </RenderBoundary>
  );
}
