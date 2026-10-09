export interface DeliveryRules {
  delivery_radius_km: number;
  min_order_amount: number;
  free_delivery_threshold: number;
  delivery_charge: number;
}

export interface DistanceResult {
  distance_km: number;
  eligible: boolean;
  shop_lat: number;
  shop_lng: number;
  message: string;
}