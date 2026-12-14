import React from 'react';

export default function VehicleOptions({ quotes, selectedVehicle, onChange }) {
  return (
    <fieldset>
      <legend>Choose a vehicle</legend>
      <div className="vehicles">
        {quotes.map(({ vehicle: option, estimate }) => {
          return (
            <label className="vehicle" key={option.name}>
              <input type="radio" name="vehicle" checked={selectedVehicle === option} onChange={() => onChange(option)} />
              <span className="vehicle-icon" aria-hidden="true">{option.icon}</span>
              <span><strong>{option.name}</strong><small>{option.seats} {option.seats === 1 ? 'seat' : 'seats'}</small></span>
              {estimate && <strong className="price">₹{estimate.fare}</strong>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
