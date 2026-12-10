import { describe, it, expect } from 'vitest';
import { toLatestObservation } from './toLatestObservation';

const row = {
  station_number: '08HA011',
  observed_at: '2026-12-09T20:00:00+00:00',
  datetime_lst: '2026-12-09T12:00:00-08:00',
  level: 2.345,
  discharge: 15.6,
  level_symbol: null,
  discharge_symbol: null,
  fetched_at: '2026-12-09T20:23:00+00:00',
};

describe('toLatestObservation', () => {
  it('maps a DB row to the API response', () => {
    expect(toLatestObservation(row)).toEqual({
      stationNumber: '08HA011',
      observedAt: '2026-12-09T20:00:00+00:00',
      level: 2.345,
      discharge: 15.6,
      levelSymbol: null,
      dischargeSymbol: null,
    });
  });

  it('keeps null as null and 0 as 0', () => {
    const rowWithZero = {
      ...row,
      level: 0,
      discharge: null,
    };
    const latestObservation = toLatestObservation(rowWithZero);
    expect(latestObservation.level).toBe(0);
    expect(latestObservation.discharge).toBeNull();
  });
});
