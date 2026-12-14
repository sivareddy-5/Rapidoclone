import React from 'react';

export default function RoutePreview({ pickup, drop }) {
  const hasRoute = pickup && drop && pickup !== drop;

  return (
    <div className="map" aria-hidden="true">
      {hasRoute && (
        <div
          className="route-line"
          style={{
            left: pickup.x + '%',
            top: pickup.y + '%',
            '--dx': (drop.x - pickup.x) / 100,
            '--dy': (drop.y - pickup.y) / 100,
          }}
        />
      )}
      {pickup && <span className="pin" style={{ left: pickup.x + '%', top: pickup.y + '%' }}>A</span>}
      {drop && <span className="pin destination" style={{ left: drop.x + '%', top: drop.y + '%' }}>B</span>}
      <span className="map-city">VISAKHAPATNAM</span>
      <span className="map-sea">Bay of Bengal</span>
    </div>
  );
}
