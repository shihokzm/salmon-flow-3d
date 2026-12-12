// Which NuSEDS waterbody names belong to each ECCC hydrometric station.
// Each name must match the WATERBODY column in the NuSEDS CSV exactly
// (case and surrounding spaces are ignored). Check the CSV before adding one.
export const NUSEDS_WATERBODIES: Record<string, string[]> = {
  '08HA011': ['COWICHAN RIVER'],
};
