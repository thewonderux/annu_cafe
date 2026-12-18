import { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/cafeConfig';
import { CartItem } from '../types/cart';
import { FoodImage } from './FoodImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemove: (cartId: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const orderLines = items
    .map(
      (it, idx) =>
        `${idx + 1}. ${it.name} x${it.quantity} — ₹${it.price * it.quantity}${
          it.details ? `\n   (${it.details})` : ''
        }`
    )
    .join('\n');

  const whatsappOrderUrl = buildWhatsAppUrl(
    `Hi Annu Cake & Pizza Cafe! New Order:\n\n${orderLines}\n\nTotal: ₹${subtotal}\nName: ${
      customerName.trim() || 'Guest'
    }\nAddress / Pickup Note: ${deliveryAddress.trim() || 'Will confirm on chat'}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Your order cart"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-[#FFF3E0]/15 bg-[#0F0A0C] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#FFF3E0]/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FF4D1C]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#FFF3E0]">
              Your Oven Tray
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FFF3E0]/15 text-[#FFF3E0] hover:bg-[#1D1417]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12 space-y-3">
              <ShoppingBag className="h-10 w-10 text-[#FFF3E0]/25" aria-hidden="true" />
              <p className="font-display text-lg font-bold text-[#FFF3E0]">
                Your tray is empty.
              </p>
              <p className="text-sm text-[#FFF3E0]/60 max-w-xs">
                Add wood-fired pizzas from the menu, or customize your own pizza and cake in the lab studios.
              </p>
              <a
                href="#menu-terminal"
                onClick={onClose}
                className="rounded-xl bg-[#FF4D1C] px-5 py-2.5 text-xs font-bold text-[#FFF3E0]"
              >
                Explore Menu
              </a>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={item.cartId}
                  className="flex gap-3.5 rounded-2xl border border-[#FFF3E0]/10 bg-[#140E10] p-3.5"
                >
                  <FoodImage
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-display text-sm font-bold text-[#FFF3E0] truncate">
                          {item.name}
                        </h3>
                        {item.details && (
                          <p className="text-xs text-[#FFF3E0]/60 line-clamp-2 mt-0.5">
                            {item.details}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.cartId)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#FFF3E0]/45 hover:text-[#FF4D1C] p-1"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-[#FFF3E0]/15 bg-[#0A0708] px-1.5 py-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartId, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="p-1 text-[#FFF3E0]/75 hover:text-[#FFF3E0]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono text-xs font-bold tabular-nums w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartId, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="p-1 text-[#FFF3E0]/75 hover:text-[#FFF3E0]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-bold text-[#FFC83D] tabular-nums">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="space-y-3 pt-2 border-t border-[#FFF3E0]/10">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your Name (optional)"
                  aria-label="Your Name"
                  className="w-full rounded-xl border border-[#FFF3E0]/15 bg-[#140E10] px-3.5 py-2.5 text-sm text-[#FFF3E0] placeholder:text-[#FFF3E0]/40 focus:border-[#FFC83D] focus:outline-none"
                />
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Delivery Address or Pickup Time"
                  aria-label="Delivery Address or Pickup Time"
                  className="w-full rounded-xl border border-[#FFF3E0]/15 bg-[#140E10] px-3.5 py-2.5 text-sm text-[#FFF3E0] placeholder:text-[#FFF3E0]/40 focus:border-[#FFC83D] focus:outline-none"
                />
              </div>
            </>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#FFF3E0]/10 bg-[#140E10] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#FFF3E0]/75">Order Subtotal</span>
              <span className="font-mono text-2xl font-extrabold text-[#FFC83D] tabular-nums">
                ₹{subtotal}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#3DFFC4] px-5 py-3.5 text-sm font-extrabold text-[#0A0708] hover:bg-[#66ffd1] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Order via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClear}
                className="rounded-xl border border-[#FFF3E0]/15 px-3.5 py-3.5 text-xs font-medium text-[#FFF3E0]/70 hover:text-[#FFF3E0]"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
