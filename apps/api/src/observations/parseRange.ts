export type parsedRange =
  { ok: true; from: string; to: string } | { ok: false; error: string };

export function parseRange(
  from: string | undefined,
  to: string | undefined,
  now: Date,
): parsedRange {
  if (from === undefined && to === undefined) {
    return {
      ok: true,
      from: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      to: now.toISOString(),
    };
  } else if (from === undefined || to === undefined) {
    return { ok: false, error: 'Both from and to dates must be provided' };
  } else {
    const fromDate = new Date(from);
    const toDate = new Date(to);
    if (isNaN(fromDate.getTime())) {
      return { ok: false, error: 'Invalid from date' };
    }
    if (isNaN(toDate.getTime())) {
      return { ok: false, error: 'Invalid to date' };
    }
    if (toDate < fromDate) {
      return { ok: false, error: 'To date must be after from date' };
    }
    const diffInDays =
      (toDate.getTime() - fromDate.getTime()) / (1000 * 3600 * 24);
    if (diffInDays > 31) {
      return { ok: false, error: 'Date range cannot exceed 31 days' };
    }
    return { ok: true, from: fromDate.toISOString(), to: toDate.toISOString() };
  }
}
