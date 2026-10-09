'use client';

import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/lib/constants';

export function WhatsAppFloat() {
  if (!WHATSAPP_NUMBER) return null;

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        'Hi Family Mart! I want to place an order.'
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:scale-110"
      style={{
        background: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
        color: '#ffffff',
        boxShadow:
          '8px 8px 20px rgba(22,163,74,0.35), -4px -4px 16px rgba(255,255,255,0.4), inset -3px -3px 6px rgba(0,0,0,0.15), inset 3px 3px 6px rgba(255,255,255,0.25)',
      }}
    >
      <MessageCircle
        className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12"
        strokeWidth={2.5}
        style={{ color: '#ffffff' }}
      />
    </a>
  );
}