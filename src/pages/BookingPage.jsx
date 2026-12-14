import React, { useState } from 'react';
import RoutePreview from '../components/RoutePreview';
import BookingForm from '../components/BookingForm';
import { estimateRide, stops, vehicles } from '../rides';

export default function BookingPage({ hasActiveTrip, onBook }) {
  const [pickupName, setPickupName] = useState('RTC Complex');
  const [dropName, setDropName] = useState('RK Beach');
  const [vehicle, setVehicle] = useState(vehicles[0]);
  const pickup = stops.find((stop) => stop.name === pickupName);
  const drop = stops.find((stop) => stop.name === dropName);
  const quotes = vehicles.map((option) => ({
    vehicle: option,
    estimate: estimateRide(pickup, drop, option),
  }));
  const estimate = quotes.find((quote) => quote.vehicle === vehicle).estimate;

  return (
    <>
      <section className="intro">
        <div className="intro-copy">
          <p className="eyebrow">VISAKHAPATNAM · RIDE BOOKING DEMO</p>
          <h1>Where are you<br /> headed today?</h1>
          <p>Choose a pickup and drop-off, compare fares, and book a simulated ride around Vizag.</p>
        </div>
        <div className="map-card">
          <RoutePreview pickup={pickup} drop={drop} />
          <div className="map-caption">Route preview <span>Illustrative map</span></div>
        </div>
      </section>
      <BookingForm
        pickupName={pickupName}
        setPickupName={setPickupName}
        dropName={dropName}
        setDropName={setDropName}
        vehicle={vehicle}
        setVehicle={setVehicle}
        quotes={quotes}
        estimate={estimate}
        hasActiveTrip={hasActiveTrip}
        onBook={onBook}
      />
    </>
  );
}
