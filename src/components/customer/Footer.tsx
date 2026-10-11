'use client';

import Link from 'next/link';
import {
  Home,
  Search,
  ShoppingCart,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Heart,
} from 'lucide-react';
import { APP_NAME, SHOP_PHONE, WHATSAPP_NUMBER } from '@/lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-16 overflow-hidden">
      {/* Beige gradient background */}
      <div
        className="w-full"
        style={{
          background:
            'linear-gradient(135deg, #faf7f0 0%, #fffef9 50%, #f5f0e6 100%)',
          boxShadow:
            'inset 0 1px 0 rgba(22, 163, 74, 0.12), 0 -4px 20px rgba(22, 163, 74, 0.05)',
        }}
      >
        {/* Decorative blob */}
        <div
          className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl"
          style={{ background: 'rgba(34, 197, 94, 0.2)' }}
        />
        <div
          className="pointer-events-none absolute -right-20 -bottom-20 h-64 w-64 rounded-full opacity-30 blur-3xl"
          style={{ background: 'rgba(22, 163, 74, 0.15)' }}
        />

        <div className="container relative mx-auto px-4 py-12">
          {/* Main Grid */}
          <div className="grid gap-8 md:grid-cols-3">
            {/* Column 1: Brand */}
            <div className="clay-footer-card">
              <div className="flex items-center gap-3">
                {/* Logo mark — clay green */}
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl"
                  style={{
                    background:
                      'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                    boxShadow:
                      '6px 6px 16px rgba(22, 163, 74, 0.35), -4px -4px 12px rgba(255, 255, 255, 1), inset -2px -2px 5px rgba(0, 0, 0, 0.15), inset 2px 2px 5px rgba(255, 255, 255, 0.3)',
                  }}
                >
                  🛒
                </div>

                {/* App name — gradient text */}
                <div className="flex flex-col leading-none">
                  <span
                    className="font-display text-lg font-black tracking-tight"
                    style={{
                      background:
                        'linear-gradient(135deg, #15803d 0%, #16a34a 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {APP_NAME}
                  </span>
                  <span
                    className="mt-1 text-[10px] font-semibold uppercase tracking-widest"
                    style={{ color: '#a8a29e' }}
                  >
                    Since 2024
                  </span>
                </div>
              </div>

              <p
                className="mt-4 text-sm leading-relaxed"
                style={{ color: '#57534e' }}
              >
                Your local grocery store. Fresh products, honest prices, home
                delivery within 5 KM.
              </p>

              {/* Trust badge */}
              <div
                className="mt-4 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold"
                style={{
                  background:
                    'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                  color: '#065f46',
                  boxShadow:
                    'inset -2px -2px 5px rgba(255, 255, 255, 0.8), inset 2px 2px 5px rgba(22, 163, 74, 0.08)',
                }}
              >
                <Heart className="h-3 w-3" style={{ color: '#16a34a' }} />
                Trusted by your neighbourhood
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="clay-footer-card">
              <h4
                className="font-display text-base font-bold"
                style={{ color: '#064e3b' }}
              >
                Quick Links
              </h4>

              <ul className="mt-4 space-y-2">
                {[
                  { href: '/', label: 'Home', icon: Home },
                  { href: '/search', label: 'Products', icon: Search },
                  { href: '/cart', label: 'Cart', icon: ShoppingCart },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all hover:-translate-y-0.5"
                      style={{
                        color: '#57534e',
                        background: 'transparent',
                      }}
                    >
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-lg transition-all group-hover:scale-110"
                        style={{
                          background:
                            'linear-gradient(135deg, #ffffff 0%, #faf7f0 100%)',
                          boxShadow:
                            '3px 3px 8px rgba(22, 163, 74, 0.08), -2px -2px 6px rgba(255, 255, 255, 1), inset -1px -1px 3px rgba(22, 163, 74, 0.03), inset 1px 1px 3px rgba(255, 255, 255, 0.9)',
                        }}
                      >
                        <link.icon
                          className="h-4 w-4"
                          style={{ color: '#16a34a' }}
                          strokeWidth={2.5}
                        />
                      </span>
                      <span className="transition-colors group-hover:text-emerald-700">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="clay-footer-card">
              <h4
                className="font-display text-base font-bold"
                style={{ color: '#064e3b' }}
              >
                Get in Touch
              </h4>

              <ul className="mt-4 space-y-3">
                {/* Phone */}
                <li>
                  <a
                    href={`tel:${SHOP_PHONE}`}
                    className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all hover:-translate-y-0.5"
                    style={{ color: '#57534e' }}
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-lg transition-all group-hover:scale-110"
                      style={{
                        background:
                          'linear-gradient(135deg, #ffffff 0%, #faf7f0 100%)',
                        boxShadow:
                          '3px 3px 8px rgba(22, 163, 74, 0.08), -2px -2px 6px rgba(255, 255, 255, 1), inset -1px -1px 3px rgba(22, 163, 74, 0.03), inset 1px 1px 3px rgba(255, 255, 255, 0.9)',
                      }}
                    >
                      <Phone
                        className="h-4 w-4"
                        style={{ color: '#16a34a' }}
                        strokeWidth={2.5}
                      />
                    </span>
                    <span>{SHOP_PHONE}</span>
                  </a>
                </li>

                {/* WhatsApp */}
                {WHATSAPP_NUMBER && (
                  <li>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all hover:-translate-y-0.5"
                      style={{ color: '#57534e' }}
                    >
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-lg transition-all group-hover:scale-110"
                        style={{
                          background:
                            'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                          boxShadow:
                            '3px 3px 8px rgba(37, 211, 102, 0.3), -2px -2px 6px rgba(255, 255, 255, 0.9), inset -1px -1px 3px rgba(0, 0, 0, 0.1), inset 1px 1px 3px rgba(255, 255, 255, 0.2)',
                        }}
                      >
                        <MessageCircle
                          className="h-4 w-4"
                          style={{ color: '#ffffff' }}
                          strokeWidth={2.5}
                        />
                      </span>
                      <span className="transition-colors group-hover:text-emerald-700">
                        Order on WhatsApp
                      </span>
                    </a>
                  </li>
                )}

                {/* Location */}
                <li className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-lg"
                    style={{
                      background:
                        'linear-gradient(135deg, #ffffff 0%, #faf7f0 100%)',
                      boxShadow:
                        '3px 3px 8px rgba(22, 163, 74, 0.08), -2px -2px 6px rgba(255, 255, 255, 1), inset -1px -1px 3px rgba(22, 163, 74, 0.03), inset 1px 1px 3px rgba(255, 255, 255, 0.9)',
                    }}
                  >
                    <MapPin
                      className="h-4 w-4"
                      style={{ color: '#16a34a' }}
                      strokeWidth={2.5}
                    />
                  </span>
                  <span style={{ color: '#57534e' }}>Delivery within 5 KM</span>
                </li>

                {/* Hours */}
                <li className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-lg"
                    style={{
                      background:
                        'linear-gradient(135deg, #ffffff 0%, #faf7f0 100%)',
                      boxShadow:
                        '3px 3px 8px rgba(22, 163, 74, 0.08), -2px -2px 6px rgba(255, 255, 255, 1), inset -1px -1px 3px rgba(22, 163, 74, 0.03), inset 1px 1px 3px rgba(255, 255, 255, 0.9)',
                    }}
                  >
                    <Clock
                      className="h-4 w-4"
                      style={{ color: '#16a34a' }}
                      strokeWidth={2.5}
                    />
                  </span>
                  <span style={{ color: '#57534e' }}>8 AM - 10 PM Daily</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div
            className="mt-10 h-px w-full"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(22, 163, 74, 0.2) 50%, transparent 100%)',
            }}
          />

          {/* Bottom bar */}
          <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
            {/* Copyright */}
            <div
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #faf7f0 100%)',
                color: '#78716c',
                boxShadow:
                  '3px 3px 8px rgba(22, 163, 74, 0.06), -2px -2px 6px rgba(255, 255, 255, 0.9), inset -1px -1px 3px rgba(22, 163, 74, 0.02), inset 1px 1px 3px rgba(255, 255, 255, 0.9)',
              }}
            >
              © {currentYear} {APP_NAME}
            </div>

            {/* Made with love */}
            <div
              className="inline-flex items-center gap-1.5 text-xs font-medium"
              style={{ color: '#a8a29e' }}
            >
              Made with
              <Heart
                className="h-3 w-3"
                style={{ color: '#ef4444', fill: '#ef4444' }}
              />
              in India
            </div>
          </div>
        </div>
      </div>

      {/* Clay footer card style */}
      <style jsx>{`
        .clay-footer-card {
          background: linear-gradient(135deg, #ffffff 0%, #fffef9 100%);
          border-radius: 24px;
          padding: 1.5rem;
          box-shadow:
            8px 8px 24px rgba(22, 163, 74, 0.06),
            -6px -6px 18px rgba(255, 255, 255, 1),
            inset -2px -2px 6px rgba(22, 163, 74, 0.02),
            inset 2px 2px 6px rgba(255, 255, 255, 0.9);
          transition: all 0.3s ease;
        }
        .clay-footer-card:hover {
          transform: translateY(-2px);
          box-shadow:
            12px 12px 32px rgba(22, 163, 74, 0.08),
            -8px -8px 24px rgba(255, 255, 255, 1),
            inset -2px -2px 6px rgba(22, 163, 74, 0.02),
            inset 2px 2px 6px rgba(255, 255, 255, 0.9);
        }
      `}</style>
    </footer>
  );
}