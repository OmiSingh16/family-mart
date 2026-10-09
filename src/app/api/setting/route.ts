import { NextResponse } from 'next/server';
import { getStoreSettings } from '@/lib/supabase/queries';

export const revalidate = 300; // cache 5 minutes

export async function GET() {
  try {
    const settings = await getStoreSettings();

    if (!settings) {
      return NextResponse.json(
        { error: 'Store settings not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ data: settings }, { status: 200 });
  } catch (error) {
    console.error('GET /api/settings error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    );
  }
}