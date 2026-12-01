export interface ChatHistoryMessage {
  role: 'user' | 'model';
  text: string;
}

export interface N8nChatResult {
  reply: string;
}

const DEFAULT_N8N_WEBHOOK_URL =
  'https://automation-n8n.97gs1b.easypanel.host/webhook/b6acc1b8-b9d2-4c34-8809-2bd2bdb2ecd5';

const REQUEST_TIMEOUT_MS = 25_000;

class N8nChatError extends Error {
  statusCode: number;
  isUserFacing: boolean;

  constructor(message: string, statusCode: number, isUserFacing = true) {
    super(message);
    this.statusCode = statusCode;
    this.isUserFacing = isUserFacing;
  }
}

function isBlockedHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '::1' ||
    lower === '0.0.0.0' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  if (/^10\./.test(lower) || /^192\.168\./.test(lower) || /^169\.254\./.test(lower)) {
    return true;
  }
  const match172 = lower.match(/^172\.(\d+)\./);
  if (match172) {
    const secondOctet = Number(match172[1]);
    if (secondOctet >= 16 && secondOctet <= 31) {
      return true;
    }
  }
  return false;
}

function resolveWebhookUrl(): string {
  const raw = (process.env.N8N_WEBHOOK_URL || DEFAULT_N8N_WEBHOOK_URL).trim();
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new N8nChatError(
      'Konfigurasi URL webhook chatbot tidak valid pada server.',
      500,
      true
    );
  }

  if (parsed.protocol !== 'https:' || isBlockedHost(parsed.hostname)) {
    throw new N8nChatError(
      'URL webhook chatbot harus menggunakan HTTPS publik yang valid.',
      500,
      true
    );
  }

  return parsed.toString();
}

function sanitizeHistory(messages: unknown): ChatHistoryMessage[] {
  if (!Array.isArray(messages)) {
    return [];
  }

  return messages
    .filter((item): item is ChatHistoryMessage => {
      if (!item || typeof item !== 'object') return false;
      const candidate = item as Record<string, unknown>;
      const validRole = candidate.role === 'user' || candidate.role === 'model';
      const validText = typeof candidate.text === 'string' && candidate.text.trim().length > 0;
      return validRole && validText;
    })
    .slice(-14)
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, 1500),
    }));
}

function sanitizeSessionId(rawSessionId: unknown): string {
  if (typeof rawSessionId === 'string') {
    const cleaned = rawSessionId.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
    if (cleaned.length >= 4) {
      return cleaned;
    }
  }
  return `energi-bijak-${Date.now()}`;
}

function extractReplyFromPayload(payload: unknown, depth = 0): string | null {
  if (depth > 4 || payload === null || payload === undefined) {
    return null;
  }

  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return trimmed.length > 0 ? trimmed : null;
  }

  if (Array.isArray(payload)) {
    for (const item of payload) {
      const found = extractReplyFromPayload(item, depth + 1);
      if (found) return found;
    }
    return null;
  }

  if (typeof payload === 'object') {
    const record = payload as Record<string, unknown>;
    const priorityKeys = [
      'output',
      'reply',
      'response',
      'text',
      'message',
      'answer',
      'content',
      'result',
    ];

    for (const key of priorityKeys) {
      if (typeof record[key] === 'string' && record[key].trim().length > 0) {
        return record[key].trim();
      }
    }

    const nestedKeys = ['json', 'data', 'body', 'output', 'response', 'result'];
    for (const key of nestedKeys) {
      if (record[key] && typeof record[key] === 'object') {
        const found = extractReplyFromPayload(record[key], depth + 1);
        if (found) return found;
      }
    }
  }

  return null;
}

export async function sendMessageToN8nWebhook(
  rawMessages: unknown,
  rawSessionId?: unknown
): Promise<N8nChatResult> {
  const webhookUrl = resolveWebhookUrl();
  const messages = sanitizeHistory(rawMessages);

  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    throw new N8nChatError('Pesan pengguna tidak valid atau kosong.', 400, true);
  }

  const latestUserMessage = messages[messages.length - 1].text;
  const sessionId = sanitizeSessionId(rawSessionId);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/plain;q=0.9',
      },
      body: JSON.stringify({
        action: 'sendMessage',
        sessionId,
        chatInput: latestUserMessage,
        message: latestUserMessage,
        prompt: latestUserMessage,
        history: messages,
      }),
      signal: controller.signal,
    });

    const rawBody = await response.text();

    if (!response.ok) {
      const isInactiveWebhook =
        response.status === 404 &&
        (rawBody.includes('not registered') || rawBody.includes('must be active'));

      if (isInactiveWebhook) {
        throw new N8nChatError(
          'Webhook n8n belum aktif (404). Aktifkan workflow di editor n8n Anda agar chatbot dapat membalas pesan.',
          503,
          true
        );
      }

      throw new N8nChatError(
        `Webhook chatbot mengembalikan status ${response.status}. Periksa kembali workflow n8n Anda.`,
        502,
        true
      );
    }

    let parsed: unknown = rawBody;
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json') || rawBody.trim().startsWith('{') || rawBody.trim().startsWith('[')) {
      try {
        parsed = JSON.parse(rawBody);
      } catch {
        parsed = rawBody;
      }
    }

    const reply = extractReplyFromPayload(parsed);
    if (!reply) {
      throw new N8nChatError(
        'Webhook n8n merespons tanpa teks balasan. Pastikan node Respond to Webhook mengembalikan field "output", "reply", atau "text".',
        502,
        true
      );
    }

    return { reply };
  } catch (err) {
    if (err instanceof N8nChatError) {
      throw err;
    }
    if (err instanceof Error && err.name === 'AbortError') {
      throw new N8nChatError(
        'Permintaan ke webhook n8n melewati batas waktu (25 detik). Silakan coba kirim ulang.',
        504,
        true
      );
    }

    throw new N8nChatError(
      'Tidak dapat terhubung ke server webhook n8n saat ini. Silakan coba beberapa saat lagi.',
      502,
      true
    );
  } finally {
    clearTimeout(timer);
  }
}
