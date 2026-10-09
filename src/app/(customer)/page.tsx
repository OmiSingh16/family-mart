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
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CategoryTile } from '@/components/customer/CategoryTile';
import { ProductGrid } from '@/components/customer/ProductGrid';
import { OfferBanner } from '@/components/customer/OfferBanner';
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
  // Fetch data in parallel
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
    <div>
      {/* ============================== HERO ============================== */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-green-50 via-white to-brand-green-100">
        <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand-green-200/40 blur-3xl" />
        <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-brand-orange-500/20 blur-3xl" />

        <div className="container relative mx-auto px-4 py-16 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-green-200 bg-white/80 px-4 py-2 text-sm font-medium text-brand-green-700 shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green-600" />
              </span>
              Now accepting orders
            </div>

            <h1 className="font-display text-5xl font-bold tracking-tight text-brand-green-900 md:text-7xl">
              {APP_NAME}
            </h1>

            <p className="mt-4 text-lg text-gray-600 md:text-xl">
              Your Local Grocery Store — Fresh, Fast, Familiar
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-2 text-sm">
              <span className="rounded-full border border-brand-green-200 bg-white/80 px-4 py-2 font-medium text-gray-700 shadow-sm backdrop-blur">
                🚴 Home Delivery
              </span>
              <span className="rounded-full border border-brand-green-200 bg-white/80 px-4 py-2 font-medium text-gray-700 shadow-sm backdrop-blur">
                📍 Within {deliveryRadius} KM
              </span>
              <span className="rounded-full border border-brand-green-200 bg-white/80 px-4 py-2 font-medium text-gray-700 shadow-sm backdrop-blur">
                📱 WhatsApp Ordering
              </span>
            </div>

<div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
  <Link
    href="/search"
    className="inline-flex h-12 items-center justify-center rounded-md bg-brand-green-600 px-8 text-base font-medium text-white shadow-lg shadow-brand-green-600/30 transition hover:-translate-y-0.5 hover:bg-brand-green-700 hover:shadow-xl"
  >
    🛒 Browse Products
  </Link>

  {whatsappNumber && (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-12 items-center justify-center rounded-md border-2 border-brand-whatsapp bg-white px-8 text-base font-medium text-brand-whatsapp transition hover:-translate-y-0.5 hover:bg-brand-whatsapp hover:text-white"
    >
      💬 Order on WhatsApp
    </a>
  )}
</div>

            <p className="mt-6 text-sm text-gray-500">
              Trusted by your neighbourhood • Free delivery above{' '}
              {formatCurrency(freeDeliveryThreshold)}
            </p>
          </div>
        </div>
      </section>

      {/* ============================== CATEGORIES ============================== */}
      {categories.length > 0 && (
        <section className="container mx-auto px-4 py-12 md:py-16">
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
              Shop by Category
            </h2>
            <p className="mt-2 text-gray-600">
              Everything you need, all in one place
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:gap-4">
            {categories.map((category) => (
              <CategoryTile key={category.id} category={category} />
            ))}
          </div>
        </section>
      )}

      {/* ============================== OFFERS ============================== */}
      {offers.length > 0 && (
        <section className="bg-gradient-to-b from-white to-brand-green-50/50">
          <div className="container mx-auto px-4 py-12 md:py-16">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
                  🔥 Today&apos;s Offers
                </h2>
                <p className="mt-1 text-gray-600">
                  Limited time deals — grab them fast
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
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
              <div className="mt-8">
                <ProductGrid
                  products={offerProducts}
                  priorityCount={2}
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* ============================== FEATURED ============================== */}
      {featuredProducts.length > 0 && (
        <section className="container mx-auto px-4 py-12 md:py-16">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
                ⭐ Popular Products
              </h2>
              <p className="mt-1 text-gray-600">
                Customer favourites, always in stock
              </p>
            </div>
            <Link
              href="/search"
              className="hidden text-sm font-medium text-brand-green-600 hover:text-brand-green-700 sm:block"
            >
              View all →
            </Link>
          </div>

          <ProductGrid products={featuredProducts} priorityCount={4} />
        </section>
      )}

      {/* ============================== HOW IT WORKS ============================== */}
      <section className="bg-gray-50">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="mb-10 text-center">
            <h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
              How It Works
            </h2>
            <p className="mt-2 text-gray-600">
              Order in 4 simple steps — no app download needed
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                icon: SearchIcon,
                title: '1. Browse',
                desc: 'Pick products from our catalog',
              },
              {
                icon: MapPin,
                title: '2. Add Address',
                desc: 'Confirm your delivery location',
              },
              {
                icon: MessageCircle,
                title: '3. Send on WhatsApp',
                desc: 'Order lands directly on WhatsApp',
              },
              {
                icon: Truck,
                title: '4. Get Delivery',
                desc: 'Delivered to your door within 5 KM',
              },
            ].map((step, i) => (
              <div
                key={i}
                className="flex flex-col items-center rounded-2xl border bg-white p-6 text-center shadow-sm"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-green-100 text-brand-green-700">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================== WHY FAMILY MART ============================== */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
            Why Family Mart?
          </h2>
          <p className="mt-2 text-gray-600">
            Your neighbourhood store, upgraded digitally
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Clock,
              title: 'Fast Delivery',
              desc: `Delivered within ${deliveryRadius} KM of our store`,
            },
            {
              icon: ShieldCheck,
              title: 'Trusted Quality',
              desc: 'Fresh products, honest prices, no surprises',
            },
            {
              icon: Sparkles,
              title: 'Easy Ordering',
              desc: 'No app to download — order directly on WhatsApp',
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="flex gap-4 rounded-2xl border bg-white p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-green-100 text-brand-green-700">
                <feature.icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================== DELIVERY AREA ============================== */}
      <section className="bg-gradient-to-br from-brand-green-600 to-brand-green-700 text-white">
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <Badge className="mb-4 bg-white/20 text-white hover:bg-white/30">
                📍 Delivery Area
              </Badge>
              <h2 className="font-display text-3xl font-bold md:text-4xl">
                We deliver within {deliveryRadius} KM
              </h2>
              <p className="mt-4 text-white/90">
                Family Mart delivers to your doorstep if you&apos;re within{' '}
                {deliveryRadius} KM of our store. Just enter your location
                during checkout and we&apos;ll confirm instantly.
              </p>

              <div className="mt-6 space-y-2">
                <p className="flex items-center gap-2">
                  <span className="text-2xl">✅</span>
                  <span>
                    Free delivery above{' '}
                    {formatCurrency(freeDeliveryThreshold)}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-2xl">✅</span>
                  <span>Delivery within 24 hours</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-2xl">✅</span>
                  <span>Cash / UPI on delivery</span>
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-white/10 p-8 backdrop-blur">
              <div className="text-center">
                <div className="mb-4 text-7xl">🚴</div>
                <p className="font-display text-2xl font-bold">
                  Fast Local Delivery
                </p>
                <p className="mt-2 text-white/80">
                  {deliveryRadius} KM radius • Same-day delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== WHATSAPP CTA ============================== */}
      {whatsappNumber && (
        <section className="container mx-auto px-4 py-12 md:py-16">
          <div className="rounded-3xl bg-gradient-to-br from-brand-whatsapp to-emerald-600 p-8 text-center text-white md:p-12">
            <div className="mb-4 text-6xl">💬</div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Order on WhatsApp
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/90">
              The fastest way to order. Send us your list on WhatsApp and
              we&apos;ll deliver it to your door.
            </p>

            <Button
              
              size="lg"
              className="mt-8 h-14 bg-white px-10 text-lg font-semibold text-brand-whatsapp shadow-xl transition hover:-translate-y-0.5 hover:bg-gray-100 hover:shadow-2xl"
            >
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  'Hi Family Mart! I want to place an order.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                💬 Chat with us on WhatsApp
              </a>
            </Button>
          </div>
        </section>
      )}

      {/* ============================== STORE INFO ============================== */}
      {settings && (
        <section className="container mx-auto px-4 pb-16">
          <div className="grid gap-6 rounded-2xl border bg-white p-8 shadow-sm md:grid-cols-3">
            <div>
              <h3 className="mb-2 font-display text-lg font-bold">
                🏪 Store Address
              </h3>
              <p className="text-sm text-gray-600">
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

            <div>
              <h3 className="mb-2 font-display text-lg font-bold">
                🕐 Opening Hours
              </h3>
              <p className="text-sm text-gray-600">
                {settings.opening_time?.slice(0, 5)} —{' '}
                {settings.closing_time?.slice(0, 5)}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {settings.is_open ? '🟢 Open now' : '🔴 Currently closed'}
              </p>
            </div>

            <div>
              <h3 className="mb-2 font-display text-lg font-bold">
                📞 Contact
              </h3>
              <p className="text-sm text-gray-600">{settings.shop_phone}</p>
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm font-medium text-brand-whatsapp hover:underline"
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