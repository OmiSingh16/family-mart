import { NextRequest, NextResponse } from 'next/server';
import { orderLogSchema } from '@/lib/validation';
import { createAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate
    const parsed = orderLogSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid order data', details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const orderData = parsed.data;

    // Use admin client to bypass RLS for logging
    const supabase = createAdminClient();

    const { data, error } = await supabase
      .from('orders')
      .insert({
        customer_name: orderData.customer_name,
        customer_phone: orderData.customer_phone,
        delivery_address: orderData.delivery_address,
        customer_latitude: orderData.customer_latitude ?? null,
        customer_longitude: orderData.customer_longitude ?? null,
        distance_km: orderData.distance_km ?? null,
        items: orderData.items,
        items_count: orderData.items.reduce((sum, i) => sum + i.quantity, 0),
        subtotal: orderData.subtotal,
        delivery_charge: orderData.delivery_charge,
        total: orderData.total,
        whatsapp_message: orderData.whatsapp_message ?? null,
        whatsapp_sent_at: new Date().toISOString(),
        status: 'WHATSAPP_SENT',
      })
      .select('id, order_number')
      .single();

    if (error) {
      console.error('Order log error:', error);
      return NextResponse.json(
        { error: 'Failed to log order' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        data: {
          order_id: data.id,
          order_number: data.order_number,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/orders/log error:', error);
    return NextResponse.json(
      { error: 'Failed to log order' },
      { status: 500 }
    );
  }
}