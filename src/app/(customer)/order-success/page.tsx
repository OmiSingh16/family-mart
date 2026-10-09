import Link from 'next/link';
import { CheckCircle2, MessageCircle, Home } from 'lucide-react';
import { WHATSAPP_NUMBER } from '@/lib/constants';

export default function OrderSuccessPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-14 w-14 text-green-600" />
        </div>

        <h1 className="font-display text-3xl font-bold text-gray-900">
          Order Sent! 🎉
        </h1>

        <p className="mt-4 text-gray-600">
          Your order has been sent to Family Mart on WhatsApp. The shopkeeper
          will confirm it shortly.
        </p>

        <div className="mt-8 space-y-3 rounded-xl border bg-gray-50 p-6 text-left text-sm">
          <p className="flex items-start gap-2">
            <span className="text-lg">💬</span>
            <span>
              <strong>Check WhatsApp</strong> — the shopkeeper will reply with
              confirmation.
            </span>
          </p>
          <p className="flex items-start gap-2">
            <span className="text-lg">🚴</span>
            <span>
              <strong>Delivery within 24 hours</strong> — pay cash / UPI on
              delivery.
            </span>
          </p>
          <p className="flex items-start gap-2">
            <span className="text-lg">📞</span>
            <span>
              <strong>Questions?</strong> Reply on the same WhatsApp chat.
            </span>
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md !bg-brand-green-600 px-6 font-medium !text-white transition hover:!bg-brand-green-700"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>

          {WHATSAPP_NUMBER && (
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md border-2 border-brand-whatsapp px-6 font-medium text-brand-whatsapp transition hover:bg-brand-whatsapp hover:!text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Open WhatsApp
            </a>
          )}
        </div>

        <p className="mt-6 text-xs text-gray-500">
          Didn&apos;t send the message? Go back to{' '}
          <Link href="/cart" className="text-brand-green-600 underline">
            cart
          </Link>{' '}
          and try again.
        </p>
      </div>
    </div>
  );
}