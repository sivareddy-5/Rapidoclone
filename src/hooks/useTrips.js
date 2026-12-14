import { useState } from 'react';
import { loadTrips, saveTrips } from '../rides';

export default function useTrips(userId) {
  const [trips, setTrips] = useState(() => loadTrips(userId));
  const [notice, setNotice] = useState('');
  const hasActiveTrip = trips.some((trip) => trip.status === 'Booked');

  function updateTrips(nextTrips, message) {
    setTrips(nextTrips);
    try {
      saveTrips(userId, nextTrips);
      setNotice(message);
    } catch {
      setNotice(message + ' Changes will last for this session because browser storage is unavailable.');
    }
  }

  function bookRide(details) {
    if (hasActiveTrip) return;

    const trip = { ...details, id: Date.now(), status: 'Booked' };
    updateTrips([trip, ...trips], 'Demo ride booked. You can manage it under My rides.');
  }

  function changeStatus(id, status) {
    const nextTrips = trips.map((trip) =>
      trip.id === id && trip.status === 'Booked' ? { ...trip, status } : trip
    );
    updateTrips(nextTrips, 'Demo ride ' + status.toLowerCase() + '.');
  }

  return { trips, notice, hasActiveTrip, bookRide, changeStatus };
}
