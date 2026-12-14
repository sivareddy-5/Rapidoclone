import React from 'react';

export default function RidesPage({ trips, onChangeStatus }) {
  return (
    <section className="panel history">
      <h2>My rides</h2>
      {trips.length === 0 ? <p>Your bookings will appear here.</p> : (
        <ul>
          {trips.map((trip) => (
            <li key={trip.id}>
              <div>
                <strong>{trip.pickup} → {trip.drop}</strong>
                <p>{trip.vehicle} · ₹{trip.fare} · {trip.status}</p>
              </div>
              {trip.status === 'Booked' && (
                <div className="trip-actions">
                  <button onClick={() => onChangeStatus(trip.id, 'Completed')}>Complete demo ride</button>
                  <button onClick={() => onChangeStatus(trip.id, 'Cancelled')}>Cancel ride</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
