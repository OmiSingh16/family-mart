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
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { useCartStore } from '@/lib/cart-store';
import { useHydration } from '@/hooks/useHydration';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useDistance } from '@/hooks/useDistance';
import { MapPicker } from '@/components/customer/MapPicker';
import { DistanceBadge } from '@/components/customer/DistanceBadge';
import { formatCurrency } from '@/lib/format';
import { buildOrderMessage, buildWhatsAppLink } from '@/lib/whatsapp';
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

  useEffect(() => {
    if (location) {
      distance.checkDistance(location.lat, location.lng);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location?.lat, location?.lng]);

  useEffect(() => {
    if (geo.lat && geo.lng && !location) {
      setLocation({ lat: geo.lat, lng: geo.lng });
    }
  }, [geo.lat, geo.lng, location]);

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

      window.open(whatsappLink, '_blank');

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
        <div className="h-10 w-48 animate-pulse rounded-2xl bg-gray-200" />
        <div className="mt-8 h-96 animate-pulse rounded-3xl bg-gray-100" />
      </div>
    );
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      className="min-h-screen py-8 md:py-12"
      style={{
        background:
          'linear-gradient(135deg, #f0fdf4 0%, #ffffff 50%, #fff7ed 100%)',
      }}
    >
<div className="container mx-auto px-4">
  {/* Header Row: Back button + Centered title */}
  <div className="relative mb-10">
    {/* Back button — absolute left */}
    <Link
      href="/cart"
      className="absolute left-0 top-1 inline-flex items-center gap-2 rounded-2xl bg-transparent px-4 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5"
      style={{
        color: '#16a34a',
        boxShadow:
          '4px 4px 12px rgba(0,0,0,0.06), -3px -3px 10px rgba(255,255,255,0.9)',
      }}
    >
      <ArrowLeft className="h-4 w-4" />
      <span className="hidden sm:inline">Back to Cart</span>
    </Link>

    {/* Center content */}
    <div className="text-center">
      <h1
        className="font-display text-4xl font-black tracking-tight md:text-5xl"
        style={{
          color: '#064e3b',
          textShadow:
            '2px 2px 0px rgba(255,255,255,0.8), 4px 4px 12px rgba(6,78,59,0.15)',
        }}
      >
        Checkout
      </h1>
      <p
        className="mt-3 text-base font-medium"
        style={{ color: '#4b5563' }}
      >
        Complete your order in 2 simple steps
      </p>
    </div>
  </div>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-6 lg:grid-cols-3">
            {/* LEFT: Form */}
            <div className="space-y-6 lg:col-span-2">
              {/* Step 1: Contact Info */}
              <div
                className="rounded-3xl p-6 md:p-8"
                style={{
                  background:
                    'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
                  boxShadow:
                    '12px 12px 32px rgba(22,163,74,0.1), -8px -8px 24px rgba(255,255,255,0.9), inset -2px -2px 6px rgba(22,163,74,0.03), inset 2px 2px 6px rgba(255,255,255,0.9)',
                }}
              >
                <div className="mb-6 flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl font-display text-lg font-bold"
                    style={{
                      background:
                        'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                      color: '#ffffff',
                      boxShadow:
                        '4px 4px 10px rgba(22,163,74,0.3), inset -2px -2px 4px rgba(0,0,0,0.1), inset 2px 2px 4px rgba(255,255,255,0.25)',
                    }}
                  >
                    1
                  </div>
                  <div>
                    <h2
                      className="font-display text-xl font-bold"
                      style={{ color: '#064e3b' }}
                    >
                      Your Details
                    </h2>
                    <p className="text-xs" style={{ color: '#6b7280' }}>
                      We'll use this to confirm your order
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 flex items-center gap-1.5 text-sm font-semibold"
                      style={{ color: '#374151' }}
                    >
                      <User className="h-4 w-4" style={{ color: '#16a34a' }} />
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="e.g. Rahul Kumar"
                      value={form.customer_name}
                      onChange={(e) =>
                        setForm({ ...form, customer_name: e.target.value })
                      }
                      className="w-full rounded-2xl px-4 py-3.5 text-sm outline-none transition focus:ring-2"
                      style={{
                        background: '#f9fafb',
                        color: '#111827',
                        boxShadow:
                          'inset 3px 3px 8px rgba(0,0,0,0.05), inset -3px -3px 8px rgba(255,255,255,0.9)',
                        border: 'none',
                      }}
                      onFocus={(e) => {
                        e.target.style.boxShadow =
                          'inset 3px 3px 8px rgba(0,0,0,0.05), inset -3px -3px 8px rgba(255,255,255,0.9), 0 0 0 3px rgba(34,197,94,0.15)';
                      }}
                      onBlur={(e) => {
                        e.target.style.boxShadow =
                          'inset 3px 3px 8px rgba(0,0,0,0.05), inset -3px -3px 8px rgba(255,255,255,0.9)';
                      }}
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 flex items-center gap-1.5 text-sm font-semibold"
                      style={{ color: '#374151' }}
                    >
                      <Phone className="h-4 w-4" style={{ color: '#16a34a' }} />
                      Mobile Number *
                    </label>
                    <input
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
                      className="w-full rounded-2xl px-4 py-3.5 text-sm outline-none transition"
                      style={{
                        background: '#f9fafb',
                        color: '#111827',
                        boxShadow:
                          'inset 3px 3px 8px rgba(0,0,0,0.05), inset -3px -3px 8px rgba(255,255,255,0.9)',
                        border: 'none',
                      }}
                      onFocus={(e) => {
                        e.target.style.boxShadow =
                          'inset 3px 3px 8px rgba(0,0,0,0.05), inset -3px -3px 8px rgba(255,255,255,0.9), 0 0 0 3px rgba(34,197,94,0.15)';
                      }}
                      onBlur={(e) => {
                        e.target.style.boxShadow =
                          'inset 3px 3px 8px rgba(0,0,0,0.05), inset -3px -3px 8px rgba(255,255,255,0.9)';
                      }}
                      required
                    />
                    <p
                      className="mt-2 flex items-center gap-1 text-xs"
                      style={{ color: '#6b7280' }}
                    >
                      <Sparkles className="h-3 w-3" />
                      10-digit Indian mobile number
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 2: Delivery Location */}
              <div
                className="rounded-3xl p-6 md:p-8"
                style={{
                  background:
                    'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
                  boxShadow:
                    '12px 12px 32px rgba(22,163,74,0.1), -8px -8px 24px rgba(255,255,255,0.9), inset -2px -2px 6px rgba(22,163,74,0.03), inset 2px 2px 6px rgba(255,255,255,0.9)',
                }}
              >
                <div className="mb-6 flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl font-display text-lg font-bold"
                    style={{
                      background:
                        'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                      color: '#ffffff',
                      boxShadow:
                        '4px 4px 10px rgba(22,163,74,0.3), inset -2px -2px 4px rgba(0,0,0,0.1), inset 2px 2px 4px rgba(255,255,255,0.25)',
                    }}
                  >
                    2
                  </div>
                  <div>
                    <h2
                      className="font-display text-xl font-bold"
                      style={{ color: '#064e3b' }}
                    >
                      Delivery Location
                    </h2>
                    <p className="text-xs" style={{ color: '#6b7280' }}>
                      We deliver within 5 KM
                    </p>
                  </div>
                </div>

                {/* GPS Button — Clay Style */}
                <button
                  type="button"
                  onClick={geo.requestLocation}
                  disabled={geo.loading}
                  className="mb-5 flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-4 text-sm font-bold transition-all hover:-translate-y-0.5 disabled:opacity-60"
                  style={{
                    background:
                      'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                    color: '#065f46',
                    border: '2px solid #86efac',
                    boxShadow:
                      '6px 6px 16px rgba(22,163,74,0.15), -4px -4px 12px rgba(255,255,255,0.9), inset -2px -2px 4px rgba(22,163,74,0.05), inset 2px 2px 4px rgba(255,255,255,0.8)',
                  }}
                >
                  {geo.loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Getting your location...
                    </>
                  ) : (
                    <>
                      <Navigation className="h-5 w-5" />
                      📍 Use My Current Location
                    </>
                  )}
                </button>

                {geo.error && (
                  <div
                    className="mb-4 rounded-2xl p-3 text-xs font-medium"
                    style={{
                      background: '#fef2f2',
                      color: '#dc2626',
                      boxShadow:
                        'inset 2px 2px 6px rgba(220,38,38,0.1), inset -2px -2px 6px rgba(255,255,255,0.7)',
                    }}
                  >
                    ⚠️ {geo.error}
                  </div>
                )}

                {/* Map Picker */}
                <MapPicker
                  value={location}
                  onChange={(lat, lng) => setLocation({ lat, lng })}
                />

                {/* Distance Result */}
                <div className="mt-5">
                  <DistanceBadge
                    eligible={distance.result?.eligible ?? null}
                    distanceKm={distance.result?.distance_km}
                    loading={distance.loading}
                    message={distance.result?.message}
                  />
                </div>

                {/* Address */}
                <div className="mt-5">
                  <label
                    htmlFor="address"
                    className="mb-2 flex items-center gap-1.5 text-sm font-semibold"
                    style={{ color: '#374151' }}
                  >
                    <Home className="h-4 w-4" style={{ color: '#16a34a' }} />
                    Full Address *
                  </label>
                  <textarea
                    id="address"
                    placeholder="House no., street, area, landmark, city, pincode"
                    value={form.delivery_address}
                    onChange={(e) =>
                      setForm({ ...form, delivery_address: e.target.value })
                    }
                    rows={3}
                    className="w-full resize-none rounded-2xl px-4 py-3.5 text-sm outline-none transition"
                    style={{
                      background: '#f9fafb',
                      color: '#111827',
                      boxShadow:
                        'inset 3px 3px 8px rgba(0,0,0,0.05), inset -3px -3px 8px rgba(255,255,255,0.9)',
                      border: 'none',
                    }}
                    onFocus={(e) => {
                      e.target.style.boxShadow =
                        'inset 3px 3px 8px rgba(0,0,0,0.05), inset -3px -3px 8px rgba(255,255,255,0.9), 0 0 0 3px rgba(34,197,94,0.15)';
                    }}
                    onBlur={(e) => {
                      e.target.style.boxShadow =
                        'inset 3px 3px 8px rgba(0,0,0,0.05), inset -3px -3px 8px rgba(255,255,255,0.9)';
                    }}
                    required
                  />
                </div>
              </div>
            </div>

            {/* RIGHT: Order Summary */}
            <div className="lg:col-span-1">
              <div
                className="sticky top-24 rounded-3xl p-6"
                style={{
                  background:
                    'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
                  boxShadow:
                    '12px 12px 32px rgba(22,163,74,0.15), -8px -8px 24px rgba(255,255,255,0.9), inset -2px -2px 6px rgba(22,163,74,0.03), inset 2px 2px 6px rgba(255,255,255,0.9)',
                }}
              >
                <h2
                  className="flex items-center gap-2 font-display text-lg font-bold"
                  style={{ color: '#064e3b' }}
                >
                  <ShoppingBag className="h-5 w-5" style={{ color: '#16a34a' }} />
                  Order Summary
                </h2>

                <ul className="mt-4 space-y-2.5 text-sm">
                  {items.slice(0, 5).map((item) => (
                    <li
                      key={item.product_id}
                      className="flex justify-between gap-2"
                    >
                      <span
                        className="line-clamp-1"
                        style={{ color: '#4b5563' }}
                      >
                        {item.quantity} × {item.name}
                      </span>
                      <span
                        className="font-semibold"
                        style={{ color: '#111827' }}
                      >
                        {formatCurrency(item.selling_price * item.quantity)}
                      </span>
                    </li>
                  ))}
                  {items.length > 5 && (
                    <li className="text-xs" style={{ color: '#6b7280' }}>
                      + {items.length - 5} more item
                      {items.length - 5 !== 1 ? 's' : ''}
                    </li>
                  )}
                </ul>

                <div
                  className="mt-5 space-y-2.5 border-t pt-4 text-sm"
                  style={{ borderColor: 'rgba(22,163,74,0.15)' }}
                >
                  <div className="flex justify-between">
                    <span style={{ color: '#4b5563' }}>Subtotal</span>
                    <span
                      className="font-medium"
                      style={{ color: '#111827' }}
                    >
                      {formatCurrency(totals.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: '#4b5563' }}>Delivery</span>
                    <span
                      className="font-medium"
                      style={{ color: totals.is_free_delivery ? '#16a34a' : '#111827' }}
                    >
                      {totals.is_free_delivery
                        ? '✅ FREE'
                        : formatCurrency(totals.delivery_charge)}
                    </span>
                  </div>
                  <div
                    className="flex justify-between border-t pt-3 text-lg font-bold"
                    style={{ borderColor: 'rgba(22,163,74,0.15)' }}
                  >
                    <span style={{ color: '#064e3b' }}>Total</span>
                    <span style={{ color: '#16a34a' }}>
                      {formatCurrency(totals.total)}
                    </span>
                  </div>
                </div>

                {/* Submit — Clay WhatsApp Button */}
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl font-bold transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:transform-none"
                  style={{
                    background: canSubmit
                      ? 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)'
                      : 'linear-gradient(135deg, #d1d5db 0%, #9ca3af 100%)',
                    color: '#ffffff',
                    boxShadow: canSubmit
                      ? '8px 8px 20px rgba(37,211,102,0.35), -4px -4px 16px rgba(255,255,255,0.6), inset -2px -2px 6px rgba(0,0,0,0.15), inset 2px 2px 6px rgba(255,255,255,0.25)'
                      : '4px 4px 12px rgba(0,0,0,0.1), -2px -2px 8px rgba(255,255,255,0.5)',
                  }}
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      
                      Send Order on WhatsApp
                    </>
                  )}
                </button>

                {!canSubmit && (
                  <div
                    className="mt-3 rounded-2xl p-3 text-center text-xs font-medium"
                    style={{
                      background: '#fef3c7',
                      color: '#92400e',
                      boxShadow:
                        'inset 2px 2px 6px rgba(217,119,6,0.1), inset -2px -2px 6px rgba(255,255,255,0.7)',
                    }}
                  >
                    {!isFormValid
                      ? '✍️ Complete all fields above'
                      : !location
                      ? '📍 Set your delivery location'
                      : !distance.result?.eligible
                      ? '❌ Delivery not available at this location'
                      : ''}
                  </div>
                )}

                <Link
                  href="/cart"
                  className="mt-3 flex h-11 w-full items-center justify-center rounded-2xl text-sm font-semibold transition hover:-translate-y-0.5"
                  style={{
                    background: '#ffffff',
                    color: '#6b7280',
                    boxShadow:
                      '4px 4px 12px rgba(0,0,0,0.06), -3px -3px 10px rgba(255,255,255,0.9)',
                  }}
                >
                  Back to Cart
                </Link>

                {/* Trust badges */}
                <div
                  className="mt-6 space-y-2 rounded-2xl p-4"
                  style={{
                    background: 'rgba(240, 253, 244, 0.6)',
                    boxShadow:
                      'inset 2px 2px 6px rgba(22,163,74,0.05), inset -2px -2px 6px rgba(255,255,255,0.8)',
                  }}
                >
                  <p
                    className="flex items-center gap-2 text-xs font-medium"
                    style={{ color: '#374151' }}
                  >
                    <span>✓</span> 5 KM home delivery
                  </p>
                  <p
                    className="flex items-center gap-2 text-xs font-medium"
                    style={{ color: '#374151' }}
                  >
                    <span>✓</span> Cash / UPI on delivery
                  </p>
                  <p
                    className="flex items-center gap-2 text-xs font-medium"
                    style={{ color: '#374151' }}
                  >
                    <span>✓</span> WhatsApp order confirmation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}