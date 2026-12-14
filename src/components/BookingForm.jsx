import React from 'react';
import LocationSelect from './LocationSelect';
import VehicleOptions from './VehicleOptions';

export default function BookingForm({
  pickupName, setPickupName, dropName, setDropName, vehicle, setVehicle,
  quotes, estimate, hasActiveTrip, onBook,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    if (estimate && !hasActiveTrip) {
      onBook({ pickup: pickupName, drop: dropName, vehicle: vehicle.name, fare: estimate.fare });
    }
  }

  return (
    <section className="panel">
      <h2>Book a ride</h2>
      <form onSubmit={handleSubmit}>
        <div className="locations">
          <LocationSelect label="Pickup" value={pickupName} onChange={setPickupName} />
          <button className="swap" type="button" aria-label="Swap pickup and drop-off" onClick={() => {
            setPickupName(dropName);
            setDropName(pickupName);
          }}>⇄</button>
          <LocationSelect label="Drop-off" value={dropName} onChange={setDropName} />
        </div>
        <VehicleOptions quotes={quotes} selectedVehicle={vehicle} onChange={setVehicle} />
        <div className="booking-footer">
          <p>
            {estimate ? `${estimate.distance} km estimated · ₹${estimate.fare} demo fare`
              : 'Choose two different locations to see a fare.'}
          </p>
          <button className="primary" disabled={!estimate || hasActiveTrip}>
            {hasActiveTrip ? 'Ride already booked' : `Book ${vehicle.name.toLowerCase()}`}
          </button>
        </div>
      </form>
    </section>
  );
}
