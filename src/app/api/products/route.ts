import { NextRequest, NextResponse } from 'next/server';
import { getProducts } from '@/lib/supabase/queries';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const category = searchParams.get('category') ?? undefined;
    const search = searchParams.get('q') ?? undefined;
    const featured = searchParams.get('featured') === 'true';
    const offers = searchParams.get('offers') === 'true';
    const sortBy = (searchParams.get('sort') as
      | 'name'
      | 'price_asc'
      | 'price_desc'
      | 'newest'
      | null) ?? 'name';
    const limit = Number(searchParams.get('limit') ?? 50);
    const offset = Number(searchParams.get('offset') ?? 0);

    const products = await getProducts({
      categorySlug: category,
      search,
      featured,
      offers,
      sortBy,
      limit,
      offset,
    });

    return NextResponse.json(
      {
        data: products,
        count: products.length,
        limit,
        offset,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('GET /api/products error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}