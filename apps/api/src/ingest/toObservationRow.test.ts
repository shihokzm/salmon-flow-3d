import { describe, it, expect } from 'vitest';
import { toObservationRow } from './toObservationRow';

const feature = {
  properties: {
    STATION_NUMBER: '08HA011',
    DATETIME: '2026-12-03T22:20:00Z',
    DATETIME_LST: '2026-12-03T14:20:00-08:00',
    LEVEL: 1.834,
    DISCHARGE: 150.0,
    LEVEL_SYMBOL_EN: null,
    DISCHARGE_SYMBOL_EN: null,
  },
};

describe('toObservationRow', () => {
  it('maps API fields to DB columns', () => {
    expect(toObservationRow(feature.properties)).toEqual({
      station_number: '08HA011',
      observed_at: '2026-12-03T22:20:00Z',
      datetime_lst: '2026-12-03T14:20:00-08:00',
      level: 1.834,
      discharge: 150,
      level_symbol: null,
      discharge_symbol: null,
    });
  });

  it('keeps null as null and 0 as 0', () => {
    const row = toObservationRow({
      ...feature.properties,
      LEVEL: 0,
      DISCHARGE: null,
    });
    expect(row.level).toBe(0);
    expect(row.discharge).toBeNull();
  });
});
