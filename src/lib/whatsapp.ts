import type { CartItem } from '@/types/cart';
import type { OrderItem } from '@/types/database';
import { formatCurrency } from './format';

interface WhatsAppOrderParams {
  shopWhatsappNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  items: CartItem[] | OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
  customerLat?: number | null;
  customerLng?: number | null;
}

export function buildOrderMessage({
  customerName,
  customerPhone,
  deliveryAddress,
  items,
  subtotal,
  deliveryCharge,
  total,
  customerLat,
  customerLng,
}: Omit<WhatsAppOrderParams, 'shopWhatsappNumber'>): string {
  const itemLines = items
    .map((item, index) => {
      const lineTotal = item.selling_price * item.quantity;
      return `${index + 1}. ${item.quantity} × ${item.name} (${
        item.unit
      }) — ${formatCurrency(lineTotal)}`;
    })
    .join('\n');

  const deliveryText =
    deliveryCharge === 0 ? 'FREE' : formatCurrency(deliveryCharge);

  const locationText =
    customerLat && customerLng
      ? `https://maps.google.com/?q=${customerLat},${customerLng}`
      : 'Not provided';

  const message = `🛒 *FAMILY MART ORDER*

👤 *Customer:*
${customerName}

📱 *Phone:*
${customerPhone}

📍 *Delivery Address:*
${deliveryAddress}

🛍️ *Items:*
${itemLines}

💰 *Subtotal:* ${formatCurrency(subtotal)}
🚴 *Delivery:* ${deliveryText}
✅ *TOTAL:* ${formatCurrency(total)}

📍 *Location:*
${locationText}

Please confirm my order 🙏`;

  return message;
}

export function buildWhatsAppLink(
  whatsappNumber: string,
  message: string
): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export function openWhatsAppOrder(
  shopWhatsappNumber: string,
  params: Omit<WhatsAppOrderParams, 'shopWhatsappNumber'>
): void {
  const message = buildOrderMessage(params);
  const link = buildWhatsAppLink(shopWhatsappNumber, message);
  window.open(link, '_blank');
}