// One row of the NuSEDS CSV. Every value arrives as text, and empty cells are ''.
export type NusedsRow = Record<string, string>;

export type SpeciesFound = {
  species: string;
  // The most recent year in which NuSEDS counted at least one fish.
  latestYear: number;
};

// Reads a count from a NuSEDS cell. Empty or non-numeric cells are "no count",
// not zero, so they never make a species look present.
function toCount(value: string | undefined): number | null {
  if (value === undefined || value.trim() === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

// Lists the species that NuSEDS records with at least one counted fish
// in any of the given waterbodies.
export function extractSpecies(
  rows: NusedsRow[],
  waterbodies: string[],
): SpeciesFound[] {
  const targets = new Set(waterbodies.map((w) => w.trim().toUpperCase()));
  const latestBySpecies = new Map<string, number>();

  for (const row of rows) {
    const waterbody = (row.WATERBODY ?? '').trim().toUpperCase();
    if (!targets.has(waterbody)) continue;

    const spawners = toCount(row.NATURAL_SPAWNERS_TOTAL);
    const returns = toCount(row.TOTAL_RETURN_TO_RIVER);
    const counted = (spawners ?? 0) > 0 || (returns ?? 0) > 0;
    if (!counted) continue;

    const species = (row.SPECIES ?? '').trim();
    const year = Number(row.ANALYSIS_YR);
    if (species === '' || !Number.isInteger(year)) continue;

    const previous = latestBySpecies.get(species);
    if (previous === undefined || year > previous) {
      latestBySpecies.set(species, year);
    }
  }

  return [...latestBySpecies.entries()]
    .map(([species, latestYear]) => ({ species, latestYear }))
    .sort((a, b) => a.species.localeCompare(b.species));
}
