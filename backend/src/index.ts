import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import router from './routes/router';
import { errorHandler } from './middleware/errorHandler';
import { webhookHandler } from './controllers/fileControllers';
import { initTables } from './db';
import { config } from './config';
import { logger } from './logger';

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));
app.use('/api', router);
app.post('/webhook', webhookHandler);
app.use(errorHandler);

async function runApp() {
  await initTables();

  app.listen(config.port, () => {
    logger.info(`Server running on port ${config.port}`);
  });
}

runApp().catch((err) => {
  logger.error('Failed to start server', { error: err.message });
  process.exit(1);
});
