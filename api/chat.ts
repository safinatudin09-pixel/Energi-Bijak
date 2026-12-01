import type { IncomingMessage, ServerResponse } from 'http';
import { sendMessageToN8nWebhook } from '../server/n8nChat.ts';

interface VercelRequest extends IncomingMessage {
  body?: unknown;
  method?: string;
}

interface VercelResponse extends ServerResponse {
  status: (statusCode: number) => VercelResponse;
  json: (data: unknown) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Metode tidak diizinkan. Gunakan POST.' });
    return;
  }

  try {
    let payload: Record<string, unknown> = {};
    if (typeof req.body === 'string') {
      payload = JSON.parse(req.body) as Record<string, unknown>;
    } else if (req.body && typeof req.body === 'object') {
      payload = req.body as Record<string, unknown>;
    }

    const result = await sendMessageToN8nWebhook(payload.messages, payload.sessionId);
    res.status(200).json(result);
  } catch (error) {
    const err = error as Error & {
      statusCode?: number;
      status?: number;
      isUserFacing?: boolean;
    };
    const statusCode = err.statusCode || err.status || 500;
    const safeStatus = statusCode >= 400 && statusCode < 600 ? statusCode : 500;
    console.error('[vercel api/chat] Error:', err.message);
    res.status(safeStatus).json({
      error: err.isUserFacing
        ? err.message
        : 'Maaf, Asisten Energi Bijak sedang mengalami kendala teknis. Silakan coba beberapa saat lagi.',
    });
  }
}
