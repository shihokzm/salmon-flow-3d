import { supabase } from '../db/client';
import {
  toLatestObservation,
  type LatestObservationData,
} from './toLatestObservation';

export async function getLatestObservation(
  stationNumber: string,
): Promise<LatestObservationData | null> {
  const latestObservationRow = await supabase
    .from('observations')
    .select('*')
    .eq('station_number', stationNumber)
    .order('observed_at', { ascending: false })
    .limit(1);

  if (latestObservationRow.error) {
    throw new Error(
      `Error fetching latest observation for station ${stationNumber}: ${latestObservationRow.error.message}`,
    );
  } else if (
    (latestObservationRow.data && latestObservationRow.data.length === 0) ||
    !latestObservationRow.data
  ) {
    console.log(`No observations found for station ${stationNumber}.`);
    return null;
  } else {
    const latestObservation = toLatestObservation(latestObservationRow.data[0]);
    return latestObservation;
  }
}
