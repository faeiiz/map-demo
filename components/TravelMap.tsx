"use client";

import { Map, MapControls, MapMarker, MapRoute } from "@/components/ui/map";
import { trips } from "@/data/trips";
import { useEffect, useState } from "react";

const arcPaths = trips.map((trip, index) => {
  const distance = Math.abs(trip.coords[0][0] - trip.coords[1][0]);
  const arcHeight = Math.min(15, distance * 0.4);

  return interpolateArc(trip.coords[0], trip.coords[1], 140, arcHeight,);
});

export default function TravelMap() {
  const [activeTripIndex, setActiveTripIndex] = useState(0);
  const [animatedCoords, setAnimatedCoords] = useState<[number, number][]>([]);

  useEffect(() => {
    if (activeTripIndex >= trips.length) return;

    const fullPath = arcPaths[activeTripIndex];

    let i = 0;
    setAnimatedCoords([]);

    const interval = setInterval(() => {
      setAnimatedCoords(fullPath.slice(0, i + 1));
      i++;

      if (i >= fullPath.length) {
        clearInterval(interval);
        setTimeout(() => {
          setActiveTripIndex((prev) => prev + 1);
        }, 500); // pause between trips
      }
    }, 25);

    return () => clearInterval(interval);
  }, [activeTripIndex]);

  return (
    <Map center={[75, 22]} zoom={3}>
      <MapControls />

      {trips.map((trip) => (
        <div key={trip.id}>
          {/* Completed trips */}
          {arcPaths.slice(0, activeTripIndex).map((coords, idx) => (
            <MapRoute
              key={`done-${idx}`}
              coordinates={coords}
              color="#ef4444"
              width={3}
            />
          ))}

          {/* Active animated trip */}
          {activeTripIndex < trips.length && (
            <MapRoute coordinates={animatedCoords} color="#ef4444" width={3} />
          )}

          <MapMarker longitude={trip.coords[0][0]} latitude={trip.coords[0][1]}>
            <div className="text-xs bg-black text-white px-2 py-1 rounded">
              {trip.from}
            </div>
          </MapMarker>

          <MapMarker longitude={trip.coords[1][0]} latitude={trip.coords[1][1]}>
            <div className="text-xs bg-black text-white px-2 py-1 rounded">
              {trip.to}
            </div>
          </MapMarker>
        </div>
      ))}
    </Map>
  );
}

function interpolateLine(
  start: [number, number],
  end: [number, number],
  steps = 100
): [number, number][] {
  const result: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    result.push([
      start[0] + (end[0] - start[0]) * t,
      start[1] + (end[1] - start[1]) * t,
    ]);
  }
  return result;
}

function interpolateArc(
  start: [number, number],
  end: [number, number],
  steps = 140,
  arcHeight = 10
): [number, number][] {
  const [lng1, lat1] = start;
  const [lng2, lat2] = end;

  const midLng = (lng1 + lng2) / 2;
  const midLat = (lat1 + lat2) / 2 + arcHeight;

  const result: [number, number][] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;

    const lng =
      (1 - t) * (1 - t) * lng1 +
      2 * (1 - t) * t * midLng +
      t * t * lng2;

    const lat =
      (1 - t) * (1 - t) * lat1 +
      2 * (1 - t) * t * midLat +
      t * t * lat2;

    result.push([lng, lat]);
  }

  return result;
}
