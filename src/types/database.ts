export type OrderStatus =
  | 'PENDING'
  | 'WHATSAPP_SENT'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'READY'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

export type UserRole = 'admin' | 'staff' | 'viewer';

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  image_url: string | null;
  description: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category_id: string;
  brand_id: string | null;
  unit: string;
  mrp: number;
  selling_price: number;
  discount_percent: number;
  image_url: string | null;
  images: string[];
  stock_quantity: number;
  low_stock_threshold: number;
  is_featured: boolean;
  is_offer: boolean;
  is_active: boolean;
  sku: string | null;
  barcode: string | null;
  created_at: string;
  updated_at: string;
}

export interface StoreSettings {
  id: string;
  shop_name: string;
  shop_phone: string;
  whatsapp_number: string;
  address_line1: string | null;
  address_line2: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  latitude: number;
  longitude: number;
  delivery_radius_km: number;
  min_order_amount: number;
  free_delivery_threshold: number;
  delivery_charge: number;
  opening_time: string;
  closing_time: string;
  is_open: boolean;
  closed_message: string;
  instagram_url: string | null;
  facebook_url: string | null;
  google_maps_url: string | null;
  updated_at: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  product_id: string | null;
  category_id: string | null;
  discount_text: string | null;
  display_order: number;
  starts_at: string;
  ends_at: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  product_id: string;
  name: string;
  unit: string;
  quantity: number;
  selling_price: number;
  mrp: number;
  subtotal: number;
}

export interface Order {
  id: string;
  order_number: string | null;
  customer_name: string;
  customer_phone: string;
  delivery_address: string;
  customer_latitude: number | null;
  customer_longitude: number | null;
  distance_km: number | null;
  items: OrderItem[];
  items_count: number;
  subtotal: number;
  delivery_charge: number;
  discount_amount: number;
  total: number;
  whatsapp_message: string | null;
  whatsapp_sent_at: string | null;
  status: OrderStatus;
  status_updated_at: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}