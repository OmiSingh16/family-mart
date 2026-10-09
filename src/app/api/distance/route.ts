import { NextRequest, NextResponse } from 'next/server';
import { distanceSchema } from '@/lib/validation';
import { isWithinDeliveryRadius } from '@/lib/haversine';
import { getStoreSettings } from '@/lib/supabase/queries';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const parsed = distanceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid coordinates', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { lat, lng } = parsed.data;

    // Get shop location + radius from DB
    const settings = await getStoreSettings();

    if (!settings) {
      return NextResponse.json(
        { error: 'Store settings not configured' },
        { status: 500 }
      );
    }

    const shopLat = Number(settings.latitude);
    const shopLng = Number(settings.longitude);
    const radiusKm = Number(settings.delivery_radius_km);

    // Calculate distance
    const result = isWithinDeliveryRadius(
      lat,
      lng,
      shopLat,
      shopLng,
      radiusKm
    );

    const message = result.eligible
      ? `✅ We deliver to your location! (${result.distance_km} km away)`
      : `❌ Sorry, Family Mart currently delivers only within ${radiusKm} KM.`;

    return NextResponse.json(
      {
        distance_km: result.distance_km,
        eligible: result.eligible,
        radius_km: radiusKm,
        shop_lat: shopLat,
        shop_lng: shopLng,
        message,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('POST /api/distance error:', error);
    return NextResponse.json(
      { error: 'Failed to calculate distance' },
      { status: 500 }
    );
  }
}