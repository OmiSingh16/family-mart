export interface CartItem {
  product_id: string;
  name: string;
  slug: string;
  unit: string;
  image_url: string | null;
  selling_price: number;
  mrp: number;
  quantity: number;
  stock_quantity: number;
}

export interface CartTotals {
  subtotal: number;
  delivery_charge: number;
  total: number;
  items_count: number;
  is_free_delivery: boolean;
  amount_for_free_delivery: number;
}