import express, { type Express } from 'express';
import { getLatestObservation } from './observations/getLatestObservation';

const app: Express = express();

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/stations/:stationNumber/latest', async (req, res) => {
  const stationNumber = req.params.stationNumber;
  try {
    const latestObservation = await getLatestObservation(stationNumber);

    if (latestObservation) {
      res.status(200).json(latestObservation);
    } else {
      res.status(404).json({
        error: `No observation found for station ${stationNumber}`,
      });
    }
  } catch (error) {
    console.error(
      `Unexpected error fetching latest observation for station ${stationNumber}:`,
      error,
    );
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default app;
