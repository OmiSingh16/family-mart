import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import type { Offer } from '@/types/database';

interface Props {
  offer: Offer;
  productSlug?: string;
}

export function OfferBanner({ offer, productSlug }: Props) {
  const href = productSlug ? `/product/${productSlug}` : '/search';

  return (
    <Link
      href={href}
      className="group relative block overflow-hidden rounded-2xl bg-gradient-to-br from-brand-orange-500 to-brand-orange-600 p-6 text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex-1">
          {offer.discount_text && (
            <Badge className="mb-2 bg-transparent/20 text-white backdrop-blur hover:bg-transparent/30">
              {offer.discount_text}
            </Badge>
          )}
          <h3 className="font-display text-xl font-bold md:text-2xl">
            {offer.title}
          </h3>
          {offer.description && (
            <p className="mt-1 line-clamp-2 text-sm text-white/90">
              {offer.description}
            </p>
          )}
        </div>

        {offer.image_url && (
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-transparent/20 backdrop-blur md:h-24 md:w-24">
            <Image
              src={offer.image_url}
              alt={offer.title}
              fill
              sizes="96px"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </Link>
  );
}