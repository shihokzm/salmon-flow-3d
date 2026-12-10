export type LatestObservationRow = {
  station_number: string;
  observed_at: string;
  datetime_lst: string | null;
  level: number | null;
  discharge: number | null;
  level_symbol: string | null;
  discharge_symbol: string | null;
  fetched_at: string;
};

export type LatestObservationData = {
  stationNumber: string;
  observedAt: string;
  level: number | null;
  discharge: number | null;
  levelSymbol: string | null;
  dischargeSymbol: string | null;
};

export const toLatestObservation = (
  row: LatestObservationRow,
): LatestObservationData => {
  return {
    stationNumber: row.station_number,
    observedAt: row.observed_at,
    level: row.level,
    discharge: row.discharge,
    levelSymbol: row.level_symbol,
    dischargeSymbol: row.discharge_symbol,
  };
};
