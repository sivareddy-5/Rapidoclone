import React from 'react';
import { stops } from '../rides';

export default function LocationSelect({ label, value, onChange }) {
  return (
    <label className="field">
      {label}
      <select value={value} onChange={(event) => onChange(event.target.value)} required>
        <option value="">Choose a location</option>
        {stops.map((stop) => <option key={stop.name}>{stop.name}</option>)}
      </select>
    </label>
  );
}
