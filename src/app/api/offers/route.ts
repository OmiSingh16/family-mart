import { NextResponse } from 'next/server';
import { getActiveOffers } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const offers = await getActiveOffers();
    return NextResponse.json({ data: offers }, { status: 200 });
  } catch (error) {
    console.error('GET /api/offers error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch offers' },
      { status: 500 }
    );
  }
}