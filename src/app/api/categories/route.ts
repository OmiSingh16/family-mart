import { NextResponse } from 'next/server';
import { getCategories } from '@/lib/supabase/queries';

export const revalidate = 60; // ISR — cache 60 seconds

export async function GET() {
  try {
    const categories = await getCategories();
    return NextResponse.json({ data: categories }, { status: 200 });
  } catch (error) {
    console.error('GET /api/categories error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}