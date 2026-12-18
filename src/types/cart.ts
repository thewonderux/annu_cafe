export interface CartItem {
  cartId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  details?: string;
  isCustom?: boolean;
}
