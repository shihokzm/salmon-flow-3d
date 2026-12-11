import { describe, it, expect } from 'vitest';
import { downsampleHourly } from './downsampleHourly';

describe('downsampleHourly', () => {
  // empty array returns empty array
  it('returns empty array for empty input', () => {
    expect(downsampleHourly([])).toEqual([]);
  });
  // three observations in the same hour returns the last observation
  it('returns the last observation for the same hour', () => {
    const observations = [
      { observedAt: '2026-12-11T00:15:00Z', level: 1, discharge: 10 },
      { observedAt: '2026-12-11T00:30:00Z', level: 2, discharge: 20 },
      { observedAt: '2026-12-11T00:45:00Z', level: 3, discharge: 30 },
    ];
    expect(downsampleHourly(observations)).toEqual([
      { observedAt: '2026-12-11T00:45:00Z', level: 3, discharge: 30 },
    ]);
  });
  // observations in two different hours returns the last observation of each hour
  it('returns the last observation for each hour', () => {
    const observations = [
      { observedAt: '2026-12-11T00:15:00Z', level: 1, discharge: 10 },
      { observedAt: '2026-12-11T00:30:00Z', level: 2, discharge: 20 },
      { observedAt: '2026-12-11T01:15:00Z', level: 3, discharge: 30 },
      { observedAt: '2026-12-11T01:45:00Z', level: 4, discharge: 40 },
    ];
    expect(downsampleHourly(observations)).toEqual([
      { observedAt: '2026-12-11T00:30:00Z', level: 2, discharge: 20 },
      { observedAt: '2026-12-11T01:45:00Z', level: 4, discharge: 40 },
    ]);
  });

  // if there is null, return as it is
  it('keeps null values as they are', () => {
    const observations = [
      { observedAt: '2026-12-11T00:15:00Z', level: 1, discharge: 10 },
      { observedAt: '2026-12-11T00:30:00Z', level: null, discharge: 20 },
    ];
    expect(downsampleHourly(observations)).toEqual([
      { observedAt: '2026-12-11T00:30:00Z', level: null, discharge: 20 },
    ]);
  });

  // observations on each side of the hour boundary belong to different hours
  it('treats 00:59 and 01:00 as different hours', () => {
    const observations = [
      { observedAt: '2026-12-11T00:59:00Z', level: 1, discharge: 10 },
      { observedAt: '2026-12-11T01:00:00Z', level: 2, discharge: 20 },
    ];
    expect(downsampleHourly(observations)).toEqual([
      { observedAt: '2026-12-11T00:59:00Z', level: 1, discharge: 10 },
      { observedAt: '2026-12-11T01:00:00Z', level: 2, discharge: 20 },
    ]);
  });
});
