import { describe, it, expect } from 'vitest';
import { parseRange } from './parseRange';

const now = new Date('2026-12-11T00:00:00Z');

describe('parseRange', () => {
  // Test case for no range provided
  it('no range returns latest 30 days', () => {
    const result = parseRange(undefined, undefined, now);
    expect(result).toEqual({
      ok: true,
      from: '2026-11-11T00:00:00.000Z',
      to: '2026-12-11T00:00:00.000Z',
    });
  });
  // when from and to are correct, return them
  it('valid from and to returns them', () => {
    const result = parseRange(
      '2026-11-01T00:00:00Z',
      '2026-11-30T23:59:59Z',
      now,
    );
    expect(result).toEqual({
      ok: true,
      from: '2026-11-01T00:00:00.000Z',
      to: '2026-11-30T23:59:59.000Z',
    });
  });

  // when the range is not formated correctly, return an error
  it('invalid from returns an error', () => {
    const result = parseRange('invalid-date', '2026-11-30T23:59:59Z', now);
    expect(result).toEqual({
      ok: false,
      error: 'Invalid from date',
    });
  });

  // when to is before from, return an error
  it('to before from returns an error', () => {
    const result = parseRange(
      '2026-11-30T23:59:59Z',
      '2026-11-01T00:00:00Z',
      now,
    );
    expect(result).toEqual({
      ok: false,
      error: 'To date must be after from date',
    });
  });

  // when the range is more than 31 days, return an error
  it('range more than 31 days returns an error', () => {
    const result = parseRange(
      '2026-11-01T00:00:00Z',
      '2026-12-05T00:00:00Z',
      now,
    );
    expect(result).toEqual({
      ok: false,
      error: 'Date range cannot exceed 31 days',
    });
  });

  // when the range is only from, return an error
  it('only from returns an error', () => {
    const result = parseRange('2026-11-01T00:00:00Z', undefined, now);
    expect(result).toEqual({
      ok: false,
      error: 'Both from and to dates must be provided',
    });
  });

  // when the range is only to, return an error
  it('only to returns an error', () => {
    const result = parseRange(undefined, '2026-11-30T23:59:59Z', now);
    expect(result).toEqual({
      ok: false,
      error: 'Both from and to dates must be provided',
    });
  });
  // a "to" date in the future is allowed (the future part simply has no data)
  it('allows a to date in the future', () => {
    const result = parseRange(
      '2026-12-01T00:00:00.000Z',
      '2026-12-13T00:00:00.000Z',
      now,
    );
    expect(result).toEqual({
      ok: true,
      from: '2026-12-01T00:00:00.000Z',
      to: '2026-12-13T00:00:00.000Z',
    });
  });
});
