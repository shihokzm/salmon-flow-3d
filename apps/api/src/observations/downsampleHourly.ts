export type RangePoint = {
  observedAt: string;
  level: number | null;
  discharge: number | null;
};

function returnHour(observedAt: string) {
  const date = new Date(observedAt).toISOString().slice(0, 13);
  return date;
}

export function downsampleHourly(rangePointArray: RangePoint[]): RangePoint[] {
  const downsample: RangePoint[] = [];
  rangePointArray.forEach((point, index) => {
    const next: RangePoint | undefined = rangePointArray[index + 1];

    if (!next || returnHour(next.observedAt) !== returnHour(point.observedAt)) {
      downsample.push(point);
    }
  });
  return downsample;
}
