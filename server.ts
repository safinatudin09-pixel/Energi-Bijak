import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { sendMessageToN8nWebhook } from './server/n8nChat.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'energi-bijak' });
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const { messages, sessionId } = req.body ?? {};
      const result = await sendMessageToN8nWebhook(messages, sessionId);
      res.json(result);
    } catch (error) {
      const err = error as Error & {
        statusCode?: number;
        status?: number;
        isUserFacing?: boolean;
      };
      const statusCode = err.statusCode || err.status || 500;
      const safeStatus = statusCode >= 400 && statusCode < 600 ? statusCode : 500;
      console.error('[api/chat] Error:', err.message);
      res.status(safeStatus).json({
        error: err.isUserFacing
          ? err.message
          : 'Maaf, Asisten Energi Bijak sedang mengalami kendala teknis. Silakan coba beberapa saat lagi.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Energi Bijak server running at http://localhost:${PORT}`);
  });
}

startServer();
