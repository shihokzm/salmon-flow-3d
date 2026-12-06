import { toObservationRow } from './toObservationRow.js';
import type { HydrometricProperties } from './toObservationRow.js';
import { supabase } from '../db/client.js';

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
  const row = data.features.map((feature: HydrometricFeature) =>
    toObservationRow(feature.properties),
  );
  const insertResponse = await supabase.from('observations').upsert(row);
  if (insertResponse.error) {
    throw new Error(
      insertResponse.error.code + ': ' + insertResponse.error.message,
    );
  }
  console.log('Data inserted successfully:', row.length, 'rows');
}

fetchData();
