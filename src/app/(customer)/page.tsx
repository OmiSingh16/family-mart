import Link from 'next/link';
import {
  Truck,
  MapPin,
  MessageCircle,
  Clock,
  ShieldCheck,
  Sparkles,
  Search as SearchIcon,
} from 'lucide-react';
import { CategoryTile } from '@/components/customer/CategoryTile';
import { ProductGrid } from '@/components/customer/ProductGrid';
import { OfferBanner } from '@/components/customer/OfferBanner';
import { QuickShopSection } from '@/components/customer/QuickShopSection';
import {
  getCategories,
  getFeaturedProducts,
  getActiveOffers,
  getProducts,
  getStoreSettings,
} from '@/lib/supabase/queries';
import { APP_NAME, WHATSAPP_NUMBER, DELIVERY_RADIUS_KM } from '@/lib/constants';
import { formatCurrency } from '@/lib/format';

export const revalidate = 60;

export default async function HomePage() {
  const [categories, featuredProducts, offers, offerProducts, settings] =
    await Promise.all([
      getCategories(),
      getFeaturedProducts(8),
      getActiveOffers(),
      getProducts({ offers: true, limit: 4 }),
      getStoreSettings(),
    ]);

  const whatsappNumber = settings?.whatsapp_number ?? WHATSAPP_NUMBER;
  const freeDeliveryThreshold = settings?.free_delivery_threshold ?? 1000;
  const deliveryRadius = settings?.delivery_radius_km ?? DELIVERY_RADIUS_KM;

  return (
    <div className="bg-gradient-to-b from-emerald-50/40 via-white to-orange-50/30">
      {/* ============================== HERO ============================== */}
      <section className="relative overflow-hidden">
        {/* Soft decorative blobs */}
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-emerald-100/30 blur-3xl" />

        <div className="container relative mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            {/* Live badge */}
            <div className="clay-chip mb-6 inline-flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span style={{ color: '#16a34a' }}>Now accepting orders</span>
            </div>

            {/* Title */}
            <h1
              className="font-display text-5xl font-bold tracking-tight md:text-7xl"
              style={{ color: '#064e3b' }}
            >
              {APP_NAME}
            </h1>

            {/* Subtitle */}
            <p
              className="mt-5 text-lg font-medium md:text-xl"
              style={{ color: '#4b5563' }}
            >
              Your Local Grocery Store — Fresh, Fast, Familiar
            </p>

            {/* Feature chips */}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <div className="clay-chip">
                <span style={{ color: '#16a34a' }}>🚴</span>
                <span style={{ color: '#374151' }}>Home Delivery</span>
              </div>
              <div className="clay-chip">
                <span style={{ color: '#16a34a' }}>📍</span>
                <span style={{ color: '#374151' }}>
                  Within {deliveryRadius} KM
                </span>
              </div>
              <div className="clay-chip">
                <span style={{ color: '#16a34a' }}>📱</span>
                <span style={{ color: '#374151' }}>WhatsApp Ordering</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/search" className="clay-btn-primary w-full sm:w-auto">
                🛒 Browse Products
              </Link>

              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clay-btn-whatsapp w-full sm:w-auto"
                >
                  💬 Order on WhatsApp
                </a>
              )}
            </div>

            <p
              className="mt-8 text-sm font-medium"
              style={{ color: '#6b7280' }}
            >
              ⭐ Trusted by your neighbourhood • Free delivery above{' '}
              <span style={{ color: '#16a34a', fontWeight: 700 }}>
                {formatCurrency(freeDeliveryThreshold)}
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* ============================== CATEGORIES ============================== */}
      {categories.length > 0 && (
        <section className="container mx-auto px-4 py-12 md:py-16">
          <div className="mb-10 text-center">
            <h2
              className="font-display text-3xl font-bold md:text-4xl"
              style={{ color: '#111827' }}
            >
              Shop by Category
            </h2>
            <p className="mt-2" style={{ color: '#6b7280' }}>
              Everything you need, all in one place
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
            {categories.map((category) => (
              <CategoryTile key={category.id} category={category} />
            ))}
          </div>
        </section>
      )}

      {/* ============================== QUICK SHOP ============================== */}
      <QuickShopSection />

      {/* ============================== OFFERS ============================== */}
      {offers.length > 0 && (
        <section className="relative overflow-hidden py-12 md:py-16">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-50/60 via-white to-emerald-50/40" />

          <div className="container relative mx-auto px-4">
            <div className="mb-10 text-center">
              <div
                className="clay-chip mb-4 inline-flex"
                style={{
                  background: 'linear-gradient(135deg, #fed7aa, #fdba74)',
                  color: '#7c2d12',
                }}
              >
                🔥 Limited Time
              </div>
              <h2
                className="font-display text-3xl font-bold md:text-4xl"
                style={{ color: '#111827' }}
              >
                Today&apos;s Offers
              </h2>
              <p className="mt-2" style={{ color: '#6b7280' }}>
                Grab them fast — deals change daily
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {offers.slice(0, 2).map((offer) => {
                const product = offerProducts.find(
                  (p) => p.id === offer.product_id
                );
                return (
                  <OfferBanner
                    key={offer.id}
                    offer={offer}
                    productSlug={product?.slug}
                  />
                );
              })}
            </div>

            {offerProducts.length > 0 && (
              <div className="mt-10">
                <ProductGrid products={offerProducts} priorityCount={2} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* ============================== FEATURED ============================== */}
      {featuredProducts.length > 0 && (
        <section className="container mx-auto px-4 py-12 md:py-16">
          <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <h2
                className="font-display text-3xl font-bold md:text-4xl"
                style={{ color: '#111827' }}
              >
                ⭐ Popular Products
              </h2>
              <p className="mt-2" style={{ color: '#6b7280' }}>
                Customer favourites, always in stock
              </p>
            </div>
            <Link
              href="/search"
              className="clay-btn-outline text-sm"
              style={{ padding: '0.5rem 1.25rem' }}
            >
              View All →
            </Link>
          </div>

          <ProductGrid products={featuredProducts} priorityCount={4} />
        </section>
      )}

      {/* ============================== HOW IT WORKS ============================== */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-12 text-center">
          <h2
            className="font-display text-3xl font-bold md:text-4xl"
            style={{ color: '#111827' }}
          >
            How It Works
          </h2>
          <p className="mt-2" style={{ color: '#6b7280' }}>
            Order in 4 simple steps — no app download needed
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-4">
          {[
            {
              icon: SearchIcon,
              title: '1. Browse',
              desc: 'Pick products from our catalog',
              color: '#22c55e',
            },
            {
              icon: MapPin,
              title: '2. Add Address',
              desc: 'Confirm your delivery location',
              color: '#3b82f6',
            },
            {
              icon: MessageCircle,
              title: '3. Send on WhatsApp',
              desc: 'Order lands directly on WhatsApp',
              color: '#25D366',
            },
            {
              icon: Truck,
              title: '4. Get Delivery',
              desc: 'Delivered to your door within 5 KM',
              color: '#f97316',
            },
          ].map((step, i) => (
            <div key={i} className="clay-card p-6 text-center">
              <div
                className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
                style={{
                  background: `linear-gradient(135deg, ${step.color}22, ${step.color}44)`,
                  boxShadow: `inset -2px -2px 6px rgba(255,255,255,0.6), inset 2px 2px 6px ${step.color}33`,
                }}
              >
                <step.icon className="h-7 w-7" style={{ color: step.color }} />
              </div>
              <h3
                className="font-display text-lg font-bold"
                style={{ color: '#111827' }}
              >
                {step.title}
              </h3>
              <p className="mt-2 text-sm" style={{ color: '#6b7280' }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================== WHY FAMILY MART ============================== */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-12 text-center">
          <h2
            className="font-display text-3xl font-bold md:text-4xl"
            style={{ color: '#111827' }}
          >
            Why Family Mart?
          </h2>
          <p className="mt-2" style={{ color: '#6b7280' }}>
            Your neighbourhood store, upgraded digitally
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Clock,
              title: 'Fast Delivery',
              desc: `Delivered within ${deliveryRadius} KM of our store`,
              bg: '#dbeafe',
              color: '#1d4ed8',
            },
            {
              icon: ShieldCheck,
              title: 'Trusted Quality',
              desc: 'Fresh products, honest prices, no surprises',
              bg: '#d1fae5',
              color: '#059669',
            },
            {
              icon: Sparkles,
              title: 'Easy Ordering',
              desc: 'No app to download — order directly on WhatsApp',
              bg: '#fef3c7',
              color: '#d97706',
            },
          ].map((feature, i) => (
            <div key={i} className="clay-card flex gap-4 p-6">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                style={{
                  background: feature.bg,
                  boxShadow: `inset -2px -2px 6px rgba(255,255,255,0.7), inset 2px 2px 6px rgba(0,0,0,0.05)`,
                }}
              >
                <feature.icon
                  className="h-6 w-6"
                  style={{ color: feature.color }}
                />
              </div>
              <div>
                <h3
                  className="font-display text-lg font-bold"
                  style={{ color: '#111827' }}
                >
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm" style={{ color: '#6b7280' }}>
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================== DELIVERY AREA ============================== */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div
          className="overflow-hidden rounded-3xl"
          style={{
            background: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
            boxShadow:
              '12px 12px 32px rgba(22, 163, 74, 0.25), -8px -8px 24px rgba(255, 255, 255, 0.5), inset -3px -3px 8px rgba(0,0,0,0.1), inset 3px 3px 8px rgba(255,255,255,0.15)',
          }}
        >
          <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-12">
            <div>
              <div
                className="clay-chip mb-4 inline-flex"
                style={{ background: 'rgba(255,255,255,0.25)', color: '#fff' }}
              >
                📍 Delivery Area
              </div>
              <h2
                className="font-display text-3xl font-bold md:text-4xl"
                style={{ color: '#ffffff' }}
              >
                We deliver within {deliveryRadius} KM
              </h2>
              <p className="mt-4" style={{ color: '#dcfce7' }}>
                Family Mart delivers to your doorstep if you&apos;re within{' '}
                {deliveryRadius} KM of our store. Enter your location during
                checkout — we&apos;ll confirm instantly.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  `Free delivery above ${formatCurrency(freeDeliveryThreshold)}`,
                  'Delivery within 24 hours',
                  'Cash / UPI on delivery',
                ].map((line, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span
                      className="flex h-6 w-6 items-center justify-center rounded-full"
                      style={{ background: 'rgba(255,255,255,0.3)' }}
                    >
                      <span style={{ color: '#ffffff', fontWeight: 700 }}>
                        ✓
                      </span>
                    </span>
                    <span style={{ color: '#ffffff' }}>{line}</span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="rounded-3xl p-8 text-center"
              style={{
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                boxShadow:
                  'inset -2px -2px 8px rgba(255,255,255,0.2), inset 2px 2px 8px rgba(0,0,0,0.05)',
              }}
            >
              <div className="mb-3 text-7xl">🚴</div>
              <p
                className="font-display text-2xl font-bold"
                style={{ color: '#ffffff' }}
              >
                Fast Local Delivery
              </p>
              <p className="mt-2" style={{ color: '#dcfce7' }}>
                {deliveryRadius} KM radius • Same-day delivery
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== WHATSAPP CTA ============================== */}
      {whatsappNumber && (
        <section className="container mx-auto px-4 py-12 md:py-16">
          <div
            className="rounded-3xl p-8 text-center md:p-12"
            style={{
              background:
                'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
              boxShadow:
                '12px 12px 32px rgba(37, 211, 102, 0.3), -8px -8px 24px rgba(255, 255, 255, 0.5), inset -3px -3px 8px rgba(0,0,0,0.1), inset 3px 3px 8px rgba(255,255,255,0.15)',
            }}
          >
            <div className="mb-4 text-6xl">💬</div>
            <h2
              className="font-display text-3xl font-bold md:text-4xl"
              style={{ color: '#ffffff' }}
            >
              Order on WhatsApp
            </h2>
            <p
              className="mx-auto mt-4 max-w-xl"
              style={{ color: '#dcfce7' }}
            >
              The fastest way to order. Send us your list on WhatsApp and
              we&apos;ll deliver it to your door.
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                'Hi Family Mart! I want to place an order.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-14 items-center justify-center gap-2 rounded-2xl px-10 text-lg font-semibold transition-all hover:-translate-y-0.5"
              style={{
                background: '#ffffff',
                color: '#128C7E',
                boxShadow:
                  '8px 8px 20px rgba(0,0,0,0.15), -4px -4px 16px rgba(255,255,255,0.3), inset -2px -2px 4px rgba(0,0,0,0.05), inset 2px 2px 4px rgba(255,255,255,0.9)',
              }}
            >
              💬 Chat with us on WhatsApp
            </a>
          </div>
        </section>
      )}

      {/* ============================== STORE INFO ============================== */}
      {settings && (
        <section className="container mx-auto px-4 pb-16">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="clay-card p-6">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
                🏪
              </div>
              <h3
                className="font-display text-lg font-bold"
                style={{ color: '#111827' }}
              >
                Store Address
              </h3>
              <p className="mt-2 text-sm" style={{ color: '#6b7280' }}>
                {[
                  settings.address_line1,
                  settings.address_line2,
                  settings.city,
                  settings.state,
                  settings.pincode,
                ]
                  .filter(Boolean)
                  .join(', ')}
              </p>
            </div>

            <div className="clay-card p-6">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-2xl">
                🕐
              </div>
              <h3
                className="font-display text-lg font-bold"
                style={{ color: '#111827' }}
              >
                Opening Hours
              </h3>
              <p className="mt-2 text-sm" style={{ color: '#6b7280' }}>
                {settings.opening_time?.slice(0, 5)} —{' '}
                {settings.closing_time?.slice(0, 5)}
              </p>
              <p className="mt-1 text-sm font-medium">
                {settings.is_open ? (
                  <span style={{ color: '#16a34a' }}>🟢 Open now</span>
                ) : (
                  <span style={{ color: '#dc2626' }}>🔴 Currently closed</span>
                )}
              </p>
            </div>

            <div className="clay-card p-6">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-2xl">
                📞
              </div>
              <h3
                className="font-display text-lg font-bold"
                style={{ color: '#111827' }}
              >
                Contact
              </h3>
              <p className="mt-2 text-sm" style={{ color: '#6b7280' }}>
                {settings.shop_phone}
              </p>
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
                  style={{ color: '#128C7E' }}
                >
                  💬 WhatsApp us
                </a>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}