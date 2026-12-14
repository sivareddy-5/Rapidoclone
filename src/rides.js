export const stops = [
  { name: 'RK Beach', x: 80, y: 74 },
  { name: 'RTC Complex', x: 59, y: 45 },
  { name: 'Railway Station', x: 43, y: 38 },
  { name: 'MVP Colony', x: 75, y: 29 },
  { name: 'Boyapalem', x: 37, y: 16 },
  { name: 'Vizag Airport', x: 19, y: 61 },
];

export const vehicles = [
  { name: 'Bike', icon: '🏍️', seats: 1, base: 20, perKm: 8 },
  { name: 'Auto', icon: '🛺', seats: 3, base: 35, perKm: 12 },
  { name: 'Cab', icon: '🚕', seats: 4, base: 55, perKm: 16 },
];

export function estimateRide(pickup, drop, vehicle) {
  if (!pickup || !drop || pickup === drop) return null;

  const distance = Math.max(1, Math.round(
    Math.hypot(pickup.x - drop.x, pickup.y - drop.y) / 4
  ));
  return { distance, fare: vehicle.base + distance * vehicle.perKm };
}

export function loadTrips(userId) {
  try {
    const saved = JSON.parse(localStorage.getItem('ridewave-trips:' + userId));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function saveTrips(userId, trips) {
  localStorage.setItem('ridewave-trips:' + userId, JSON.stringify(trips));
}
