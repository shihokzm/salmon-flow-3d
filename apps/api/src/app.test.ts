import request from 'supertest';
import app from './app';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getLatestObservation } from './observations/getLatestObservation';

vi.mock('./observations/getLatestObservation', () => ({
  getLatestObservation: vi.fn(),
}));

describe('GET /health', () => {
  it('should return 200 OK', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
});

describe('GET /stations/:stationNumber/latest', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it('returns 200 with the latest observation', async () => {
    const observationData = {
      stationNumber: '08HA011',
      observedAt: '2026-12-09T20:00:00+00:00',
      level: 2.345,
      discharge: 15.6,
      levelSymbol: null,
      dischargeSymbol: null,
    };

    vi.mocked(getLatestObservation).mockResolvedValue(observationData);

    const response = await request(app).get('/stations/08HA011/latest');
    expect(response.status).toBe(200);
    expect(response.body).toEqual(observationData);
    expect(getLatestObservation).toHaveBeenCalledWith('08HA011');
  });

  it('returns 404 if no observation is found', async () => {
    vi.mocked(getLatestObservation).mockResolvedValue(null);

    const response = await request(app).get('/stations/08HA011/latest');
    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: 'No observation found for station 08HA011',
    });
    expect(getLatestObservation).toHaveBeenCalledWith('08HA011');
  });
  it('returns 500 if there is an error fetching the observation', async () => {
    vi.mocked(getLatestObservation).mockRejectedValue(
      new Error('Database error'),
    );

    const response = await request(app).get('/stations/08HA011/latest');
    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      error: 'Internal server error',
    });
    expect(getLatestObservation).toHaveBeenCalledWith('08HA011');
  });
});
