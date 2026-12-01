import 'dotenv/config';
import { createApp } from './app.js';
import { connectDatabase } from './config/db.js';

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  await connectDatabase();

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`[server] Spendora API listening on http://localhost:${PORT}`);
  });
}

startServer();
