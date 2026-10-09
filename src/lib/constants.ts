export const APP_NAME = process.env.NEXT_PUBLIC_SHOP_NAME || 'Family Mart';

export const SHOP_PHONE = process.env.NEXT_PUBLIC_SHOP_PHONE || '';
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
export const SHOP_LAT = Number(process.env.NEXT_PUBLIC_SHOP_LAT || 0);
export const SHOP_LNG = Number(process.env.NEXT_PUBLIC_SHOP_LNG || 0);
export const DELIVERY_RADIUS_KM = Number(
  process.env.NEXT_PUBLIC_DELIVERY_RADIUS_KM || 5
);

export const CART_STORAGE_KEY = 'family-mart-cart';
export const LOCATION_STORAGE_KEY = 'family-mart-location';

export const DEFAULT_DELIVERY_RULES = {
  delivery_radius_km: DELIVERY_RADIUS_KM,
  min_order_amount: 100,
  free_delivery_threshold: 1000,
  delivery_charge: 50,
};

export const ORDER_STATUS_LABELS: Record<string, string> = {
  PENDING: 'Pending',
  WHATSAPP_SENT: 'WhatsApp Sent',
  CONFIRMED: 'Confirmed',
  PREPARING: 'Preparing',
  READY: 'Ready',
  OUT_FOR_DELIVERY: 'Out for Delivery',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};