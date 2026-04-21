import 'dotenv/config';
import express from 'express';
import { config } from './config/env.js';
import { router } from './interfaces/http/routes.js';

const app = express();
app.use(express.json());
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', service: 'payment-service' });
});
app.use('/api', router);
app.listen(config.port, () => {
  console.log(`🚀 bingeo-payment-service running on port ${config.port}`);
  console.log(`   Environment: ${config.nodeEnv}`);
});
