const EARTH_RADIUS_KM = 6371;

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

export function haversineDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return EARTH_RADIUS_KM * c;
}

export function isWithinDeliveryRadius(
  customerLat: number,
  customerLng: number,
  shopLat: number,
  shopLng: number,
  radiusKm: number
): { eligible: boolean; distance_km: number } {
  const distance_km = haversineDistance(
    customerLat,
    customerLng,
    shopLat,
    shopLng
  );

  return {
    eligible: distance_km <= radiusKm,
    distance_km: Math.round(distance_km * 100) / 100,
  };
}