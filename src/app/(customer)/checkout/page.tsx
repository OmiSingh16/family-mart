'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  MapPin,
  Navigation,
  Loader2,
  User,
  Phone,
  Home,
  ShoppingBag,
} from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { useHydration } from '@/hooks/useHydration';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useDistance } from '@/hooks/useDistance';
import { MapPicker } from '@/components/customer/MapPicker';
import { DistanceBadge } from '@/components/customer/DistanceBadge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { formatCurrency } from '@/lib/format';
import {
  buildOrderMessage,
  buildWhatsAppLink,
} from '@/lib/whatsapp';
import { WHATSAPP_NUMBER } from '@/lib/constants';
import { toast } from 'sonner';

interface CheckoutForm {
  customer_name: string;
  customer_phone: string;
  delivery_address: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const hydrated = useHydration();
  const { items, getTotals, clearCart } = useCartStore();
  const totals = getTotals();

  const geo = useGeolocation();
  const distance = useDistance();

  const [form, setForm] = useState<CheckoutForm>({
    customer_name: '',
    customer_phone: '',
    delivery_address: '',
  });

  const [location, setLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  const [submitting, setSubmitting] = useState(false);

  // Auto-check distance when location changes
useEffect(() => {
  if (location) {
    distance.checkDistance(location.lat, location.lng);
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [location?.lat, location?.lng]); // ✅ Only lat/lng dependencies

  // Auto-request geolocation on mount
  useEffect(() => {
    if (geo.lat && geo.lng && !location) {
      setLocation({ lat: geo.lat, lng: geo.lng });
    }
  }, [geo.lat, geo.lng, location]);

  // Redirect if cart empty
  useEffect(() => {
    if (hydrated && items.length === 0) {
      router.replace('/cart');
    }
  }, [hydrated, items.length, router]);

  const isFormValid =
    form.customer_name.trim().length >= 2 &&
    /^[6-9]\d{9}$/.test(form.customer_phone) &&
    form.delivery_address.trim().length >= 10;

  const canSubmit =
    isFormValid && location && distance.result?.eligible && !submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!canSubmit) {
      toast.error('Please complete the form and verify delivery location');
      return;
    }

    setSubmitting(true);

    try {
      const message = buildOrderMessage({
        customerName: form.customer_name,
        customerPhone: form.customer_phone,
        deliveryAddress: form.delivery_address,
        items,
        subtotal: totals.subtotal,
        deliveryCharge: totals.delivery_charge,
        total: totals.total,
        customerLat: location?.lat ?? null,
        customerLng: location?.lng ?? null,
      });

      const whatsappLink = buildWhatsAppLink(WHATSAPP_NUMBER, message);

      // Log order to DB (fire-and-forget)
      fetch('/api/orders/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: form.customer_name,
          customer_phone: form.customer_phone,
          delivery_address: form.delivery_address,
          customer_latitude: location?.lat ?? null,
          customer_longitude: location?.lng ?? null,
          distance_km: distance.result?.distance_km ?? null,
          items: items.map((item) => ({
            product_id: item.product_id,
            name: item.name,
            unit: item.unit,
            quantity: item.quantity,
            selling_price: item.selling_price,
            mrp: item.mrp,
            subtotal: item.selling_price * item.quantity,
          })),
          subtotal: totals.subtotal,
          delivery_charge: totals.delivery_charge,
          total: totals.total,
          whatsapp_message: message,
        }),
      }).catch((err) => console.error('Order log failed:', err));

      // Open WhatsApp
      window.open(whatsappLink, '_blank');

      // Clear cart and redirect
      clearCart();
      router.push('/order-success');
    } catch (error) {
      console.error('Submit error:', error);
      toast.error('Something went wrong. Please try again.');
      setSubmitting(false);
    }
  };

  if (!hydrated) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="h-10 w-48 animate-pulse rounded bg-gray-200" />
        <div className="mt-8 h-96 animate-pulse rounded-lg bg-gray-100" />
      </div>
    );
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
      <h1 className="font-display text-3xl font-bold text-gray-900">
        Checkout
      </h1>
      <p className="mt-1 text-sm text-gray-600">
        Complete your order in 3 steps
      </p>

      <form onSubmit={handleSubmit} className="mt-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* LEFT: Form */}
          <div className="space-y-6 lg:col-span-2">
            {/* Step 1: Contact Info */}
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-green-100 text-sm font-bold text-brand-green-700">
                  1
                </span>
                <h2 className="font-display text-lg font-bold">
                  Your Details
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">
                    <User className="mr-1 inline h-3.5 w-3.5" />
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    placeholder="e.g. Rahul Kumar"
                    value={form.customer_name}
                    onChange={(e) =>
                      setForm({ ...form, customer_name: e.target.value })
                    }
                    className="mt-1.5"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone">
                    <Phone className="mr-1 inline h-3.5 w-3.5" />
                    Mobile Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="e.g. 9876543210"
                    maxLength={10}
                    value={form.customer_phone}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        customer_phone: e.target.value.replace(/\D/g, ''),
                      })
                    }
                    className="mt-1.5"
                    required
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    10-digit Indian mobile number
                  </p>
                </div>
              </div>
            </div>

            {/* Step 2: Delivery Location */}
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-green-100 text-sm font-bold text-brand-green-700">
                  2
                </span>
                <h2 className="font-display text-lg font-bold">
                  Delivery Location
                </h2>
              </div>

              {/* GPS Button */}
              <button
                type="button"
                onClick={geo.requestLocation}
                disabled={geo.loading}
                className="mb-4 flex w-full items-center justify-center gap-2 rounded-md border-2 border-dashed border-brand-green-300 bg-brand-green-50 px-4 py-3 text-sm font-medium text-brand-green-700 transition hover:bg-brand-green-100 disabled:opacity-50"
              >
                {geo.loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Getting your location...
                  </>
                ) : (
                  <>
                    <Navigation className="h-4 w-4" />
                    📍 Use My Current Location
                  </>
                )}
              </button>

              {geo.error && (
                <p className="mb-3 text-xs text-red-600">{geo.error}</p>
              )}

              {/* Map Picker */}
              <MapPicker value={location} onChange={(lat, lng) => setLocation({ lat, lng })} />

              {/* Distance Result */}
              <div className="mt-4">
                <DistanceBadge
                  eligible={distance.result?.eligible ?? null}
                  distanceKm={distance.result?.distance_km}
                  loading={distance.loading}
                  message={distance.result?.message}
                />
              </div>

              {/* Address Text */}
              <div className="mt-4">
                <Label htmlFor="address">
                  <Home className="mr-1 inline h-3.5 w-3.5" />
                  Full Address *
                </Label>
                <Textarea
                  id="address"
                  placeholder="House no., street, area, landmark, city, pincode"
                  value={form.delivery_address}
                  onChange={(e) =>
                    setForm({ ...form, delivery_address: e.target.value })
                  }
                  className="mt-1.5"
                  rows={3}
                  required
                />
              </div>
            </div>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl border bg-white p-6 shadow-sm">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                <ShoppingBag className="h-4 w-4" />
                Order Summary
              </h2>

              <ul className="mt-4 space-y-2 text-sm">
                {items.slice(0, 5).map((item) => (
                  <li key={item.product_id} className="flex justify-between">
                    <span className="line-clamp-1 text-gray-600">
                      {item.quantity} × {item.name}
                    </span>
                    <span className="font-medium">
                      {formatCurrency(item.selling_price * item.quantity)}
                    </span>
                  </li>
                ))}
                {items.length > 5 && (
                  <li className="text-xs text-gray-500">
                    + {items.length - 5} more item
                    {items.length - 5 !== 1 ? 's' : ''}
                  </li>
                )}
              </ul>

              <div className="mt-4 space-y-2 border-t pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>{formatCurrency(totals.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span>
                    {totals.is_free_delivery
                      ? '✅ FREE'
                      : formatCurrency(totals.delivery_charge)}
                  </span>
                </div>
                <div className="flex justify-between border-t pt-3 text-base font-bold">
                  <span>Total</span>
                  <span>{formatCurrency(totals.total)}</span>
                </div>
              </div>

              {/* Submit */}
              <button
  type="submit"
  disabled={!canSubmit}
  className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-md font-medium transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
  style={{
    backgroundColor: canSubmit ? '#25D366' : '#cccccc',
    color: '#ffffff',
  }}
>
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>💬 Send Order on WhatsApp</>
                )}
              </button>

              {!canSubmit && (
                <p className="mt-2 text-center text-xs text-gray-500">
                  {!isFormValid
                    ? 'Complete all fields above'
                    : !location
                    ? 'Set your delivery location'
                    : !distance.result?.eligible
                    ? 'Delivery not available at this location'
                    : ''}
                </p>
              )}

              <Link
                href="/cart"
                className="mt-3 flex h-10 w-full items-center justify-center rounded-md border text-sm font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Back to Cart
              </Link>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}