import { toObservationRow } from './toObservationRow.js';
import type { HydrometricProperties } from './toObservationRow.js';
import { supabase } from '../db/client.js';

type HydrometricFeature = {
  properties: HydrometricProperties;
};

type HydrometricResponse = {
  features: HydrometricFeature[];
  links: {
    rel: string | null;
    href: string | null;
  }[];
};

async function fetchData() {
  let nextUrl: string | null =
    'https://api.weather.gc.ca/collections/hydrometric-realtime/items?STATION_NUMBER=08HA011&sortby=-DATETIME&limit=500&f=json';
  let totalCount = 0;
  while (nextUrl) {
    const response = await fetch(nextUrl);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: HydrometricResponse = await response.json();
    totalCount += data.features.length;

    const rows = data.features.map((feature: HydrometricFeature) =>
      toObservationRow(feature.properties),
    );
    const insertResponse = await supabase
      .from('observations')
      .upsert(rows, { onConflict: 'station_number,observed_at' });
    if (insertResponse.error) {
      throw new Error(
        insertResponse.error.code + ': ' + insertResponse.error.message,
      );
    }
    const nextLink = data.links?.find((link) => link.rel === 'next')?.href;

    nextUrl = nextLink || null;
  }
}

fetchData();
