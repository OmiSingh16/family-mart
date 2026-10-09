import { createClient } from './server';
import type {
  Category,
  Brand,
  Product,
  Offer,
  StoreSettings,
} from '@/types/database';

// =====================================================
// CATEGORIES
// =====================================================
export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('getCategories error:', error);
    return [];
  }
  return data ?? [];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();

  if (error) {
    console.error('getCategoryBySlug error:', error);
    return null;
  }
  return data;
}

// =====================================================
// PRODUCTS
// =====================================================
interface GetProductsOptions {
  categorySlug?: string;
  featured?: boolean;
  offers?: boolean;
  search?: string;
  limit?: number;
  offset?: number;
  sortBy?: 'name' | 'price_asc' | 'price_desc' | 'newest';
}

export async function getProducts(
  options: GetProductsOptions = {}
): Promise<Product[]> {
  const supabase = await createClient();
  let query = supabase
    .from('products')
    .select('*')
    .eq('is_active', true);

  // Filter by category slug
  if (options.categorySlug) {
    const category = await getCategoryBySlug(options.categorySlug);
    if (category) {
      query = query.eq('category_id', category.id);
    } else {
      return [];
    }
  }

  if (options.featured) {
    query = query.eq('is_featured', true);
  }

  if (options.offers) {
    query = query.eq('is_offer', true);
  }

  if (options.search) {
    query = query.ilike('name', `%${options.search}%`);
  }

  // Sorting
  switch (options.sortBy) {
    case 'price_asc':
      query = query.order('selling_price', { ascending: true });
      break;
    case 'price_desc':
      query = query.order('selling_price', { ascending: false });
      break;
    case 'newest':
      query = query.order('created_at', { ascending: false });
      break;
    case 'name':
    default:
      query = query.order('name', { ascending: true });
  }

  // Pagination
  const limit = options.limit ?? 50;
  const offset = options.offset ?? 0;
  query = query.range(offset, offset + limit - 1);

  const { data, error } = await query;

  if (error) {
    console.error('getProducts error:', error);
    return [];
  }
  return data ?? [];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();

  if (error) {
    console.error('getProductBySlug error:', error);
    return null;
  }
  return data;
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  return getProducts({ featured: true, limit });
}

export async function getOfferProducts(limit = 8): Promise<Product[]> {
  return getProducts({ offers: true, limit });
}

// =====================================================
// BRANDS
// =====================================================
export async function getBrands(): Promise<Brand[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('brands')
    .select('*')
    .eq('is_active', true)
    .order('name');

  if (error) {
    console.error('getBrands error:', error);
    return [];
  }
  return data ?? [];
}

// =====================================================
// OFFERS
// =====================================================
export async function getActiveOffers(): Promise<Offer[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('offers')
    .select('*')
    .eq('is_active', true)
    .lte('starts_at', new Date().toISOString())
    .or(`ends_at.is.null,ends_at.gte.${new Date().toISOString()}`)
    .order('display_order', { ascending: true });

  if (error) {
    console.error('getActiveOffers error:', error);
    return [];
  }
  return data ?? [];
}

// =====================================================
// STORE SETTINGS
// =====================================================
export async function getStoreSettings(): Promise<StoreSettings | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('store_settings')
    .select('*')
    .limit(1)
    .single();

  if (error) {
    console.error('getStoreSettings error:', error);
    return null;
  }
  return data;
}