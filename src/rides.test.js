import assert from 'node:assert/strict';
import test from 'node:test';
import { estimateRide, stops, vehicles } from './rides.js';

test('fare applies each vehicle rate to the same estimated distance', () => {
  for (const vehicle of vehicles) {
    const result = estimateRide(stops[0], stops[1], vehicle);
    assert.deepEqual(result, { distance: 9, fare: vehicle.base + 9 * vehicle.perKm });
    assert.deepEqual(result, estimateRide(stops[1], stops[0], vehicle));
  }
});

test('incomplete and identical endpoints have no fare', () => {
  assert.equal(estimateRide(stops[0], undefined, vehicles[0]), null);
  assert.equal(estimateRide(stops[0], stops[0], vehicles[0]), null);
});
