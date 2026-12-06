import { toObservationRow } from './toObservationRow.js';
import type { HydrometricProperties } from './toObservationRow.js';

type HydrometricFeature = {
  properties: HydrometricProperties;
};

type HydrometricResponse = {
  features: HydrometricFeature[];
};

async function fetchData() {
  const response = await fetch(
    'https://api.weather.gc.ca/collections/hydrometric-realtime/items?STATION_NUMBER=08HA011&sortby=-DATETIME&limit=3&f=json',
  );
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data: HydrometricResponse = await response.json();
  console.log(
    data.features.map((feature: HydrometricFeature) =>
      toObservationRow(feature.properties),
    ),
  );
}

fetchData();
