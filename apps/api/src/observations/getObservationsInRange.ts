import { supabase } from '../db/client';
import type { RangePoint } from './downsampleHourly';

type RangeQuery = {
  stationNumber: string;
  from: string;
  to: string;
};

export async function getObservationsInRange(
  range: RangeQuery,
): Promise<RangePoint[]> {
  const pageSize = 1000;
  let offset = 0;
  const allPoints: RangePoint[] = [];

  while (true) {
    const observationInRange = await supabase
      .from('observations')
      .select('observed_at, level, discharge')
      .eq('station_number', range.stationNumber)
      .gte('observed_at', range.from)
      .lte('observed_at', range.to)
      .order('observed_at', { ascending: true })
      .range(offset, offset + pageSize - 1);

    if (observationInRange.error) {
      throw new Error(
        `Error fetching observations in range for station ${range.stationNumber}: ${observationInRange.error.message}`,
      );
    }
    const formatedData = (observationInRange.data ?? []).map((row) => {
      return {
        observedAt: row.observed_at,
        level: row.level,
        discharge: row.discharge,
      };
    });
    allPoints.push(...formatedData);
    if (formatedData.length < pageSize) {
      break;
    }
    offset += pageSize;
  }
  return allPoints;
}
