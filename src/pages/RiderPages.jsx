import React from 'react';
import useTrips from '../hooks/useTrips';
import BookingPage from './BookingPage';
import RidesPage from './RidesPage';

export default function RiderPages({ userId, page }) {
  const { trips, notice, hasActiveTrip, bookRide, changeStatus } = useTrips(userId);

  return (
    <>
      <div hidden={page !== 'booking'}>
        <BookingPage hasActiveTrip={hasActiveTrip} onBook={bookRide} />
      </div>
      {page === 'trips' && <RidesPage trips={trips} onChangeStatus={changeStatus} />}
      <p role="status" className="notice">{notice}</p>
    </>
  );
}
