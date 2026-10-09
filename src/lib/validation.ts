import { z } from 'zod';

export const checkoutSchema = z.object({
  customer_name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long')
    .trim(),

  customer_phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),

  delivery_address: z
    .string()
    .min(10, 'Address must be at least 10 characters')
    .max(500, 'Address is too long')
    .trim(),

  customer_latitude: z.number().min(-90).max(90).nullable(),

  customer_longitude: z.number().min(-180).max(180).nullable(),
});

export const distanceSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

export const orderLogSchema = z.object({
  customer_name: z.string().min(1).max(100),
  customer_phone: z.string().regex(/^[6-9]\d{9}$/),
  delivery_address: z.string().min(1).max(500),
  customer_latitude: z.number().nullable().optional(),
  customer_longitude: z.number().nullable().optional(),
  distance_km: z.number().nullable().optional(),
  items: z.array(
    z.object({
      product_id: z.string(),
      name: z.string(),
      unit: z.string(),
      quantity: z.number().int().positive(),
      selling_price: z.number().nonnegative(),
      mrp: z.number().nonnegative(),
      subtotal: z.number().nonnegative(),
    })
  ),
  subtotal: z.number().nonnegative(),
  delivery_charge: z.number().nonnegative(),
  total: z.number().nonnegative(),
  whatsapp_message: z.string().optional(),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type DistanceInput = z.infer<typeof distanceSchema>;
export type OrderLogInput = z.infer<typeof orderLogSchema>;