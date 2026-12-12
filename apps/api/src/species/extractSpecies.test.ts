import { describe, it, expect } from 'vitest';
import { extractSpecies } from './extractSpecies';

const row = (overrides: Record<string, string>) => ({
  WATERBODY: 'COWICHAN RIVER',
  SPECIES: 'Coho',
  ANALYSIS_YR: '2020',
  NATURAL_SPAWNERS_TOTAL: '100',
  TOTAL_RETURN_TO_RIVER: '',
  ...overrides,
});

describe('extractSpecies', () => {
  it('returns an empty list when there are no rows', () => {
    expect(extractSpecies([], ['COWICHAN RIVER'])).toEqual([]);
  });

  it('keeps only rows for the given waterbody', () => {
    const rows = [
      row({}),
      row({ WATERBODY: 'KOKSILAH RIVER', SPECIES: 'Chum' }),
    ];
    expect(extractSpecies(rows, ['COWICHAN RIVER'])).toEqual([
      { species: 'Coho', latestYear: 2020 },
    ]);
  });

  it('ignores rows where no fish were counted', () => {
    const rows = [
      row({ SPECIES: 'Pink', NATURAL_SPAWNERS_TOTAL: '0' }),
      row({ SPECIES: 'Sockeye', NATURAL_SPAWNERS_TOTAL: '' }),
    ];
    expect(extractSpecies(rows, ['COWICHAN RIVER'])).toEqual([]);
  });

  it('counts a species when only the total return has a number', () => {
    const rows = [
      row({ NATURAL_SPAWNERS_TOTAL: '', TOTAL_RETURN_TO_RIVER: '50' }),
    ];
    expect(extractSpecies(rows, ['COWICHAN RIVER'])).toEqual([
      { species: 'Coho', latestYear: 2020 },
    ]);
  });

  it('lists each species once with its latest counted year, sorted by name', () => {
    const rows = [
      row({ SPECIES: 'Coho', ANALYSIS_YR: '2018' }),
      row({ SPECIES: 'Coho', ANALYSIS_YR: '2022' }),
      row({
        SPECIES: 'Coho',
        ANALYSIS_YR: '2024',
        NATURAL_SPAWNERS_TOTAL: '0',
      }),
      row({ SPECIES: 'Chinook', ANALYSIS_YR: '2021' }),
    ];
    expect(extractSpecies(rows, ['COWICHAN RIVER'])).toEqual([
      { species: 'Chinook', latestYear: 2021 },
      { species: 'Coho', latestYear: 2022 },
    ]);
  });

  it('matches waterbody names regardless of case and spaces', () => {
    const rows = [row({ WATERBODY: ' Cowichan River ' })];
    expect(extractSpecies(rows, ['cowichan river'])).toEqual([
      { species: 'Coho', latestYear: 2020 },
    ]);
  });
});
