import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export interface ChatHistoryMessage {
  role: 'user' | 'model';
  text: string;
}

export interface EnergyChatResult {
  reply: string;
}

const SYSTEM_INSTRUCTION = `Kamu adalah Asisten Kampanye "ENERGI BIJAK" dengan slogan "Hemat Energi, Selamatkan Bumi".
Tugasmu adalah membantu masyarakat Indonesia (rumah tangga, sekolah, dan perkantoran) memahami cara menghemat listrik, menghitung perkiraan penghematan tagihan PLN, mengurangi jejak karbon (CO2), dan mengenal transisi energi bersih seperti lampu LED, pengaturan AC 25°C, manajemen daya standby, serta PLTS atap.

Panduan gaya jawaban:
- Gunakan bahasa Indonesia yang hangat, lugas, praktis, dan berbasis data nyata di Indonesia (misalnya tarif PLN sekitar Rp 1.352–Rp 1.699/kWh dan faktor emisi listrik sekitar 0,8 kg CO2/kWh).
- Buat jawaban ringkas (sekitar 80–160 kata) agar nyaman dibaca di jendela obrolan.
- Gunakan poin bernomor atau poin pendek bila memberikan langkah praktis.
- Jangan mengarang angka statistik yang tidak masuk akal; jelaskan bahwa estimasi penghematan bersifat perkiraan.
- Jika pengguna bertanya di luar topik energi atau lingkungan, arahkan kembali dengan sopan ke topik efisiensi energi dan kelestarian bumi.`;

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

class ChatServiceError extends Error {
  statusCode: number;
  isUserFacing: boolean;

  constructor(message: string, statusCode: number, isUserFacing = true) {
    super(message);
    this.statusCode = statusCode;
    this.isUserFacing = isUserFacing;
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateEnergyChatReply(rawMessages: unknown): Promise<EnergyChatResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new ChatServiceError(
      'Layanan chatbot belum terhubung karena GEMINI_API_KEY belum dikonfigurasi pada server.',
      503,
      true
    );
  }

  const messages = sanitizeHistory(rawMessages);
  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    throw new ChatServiceError('Pesan pengguna tidak valid atau kosong.', 400, true);
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const contents = messages.map((msg) => ({
    role: msg.role,
    parts: [{ text: msg.text }],
  }));

  const maxAttempts = 3;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });

      const reply = response.text?.trim();
      if (!reply) {
        throw new ChatServiceError(
          'Asisten tidak mengembalikan jawaban. Silakan coba kirim ulang.',
          502,
          true
        );
      }

      return { reply };
    } catch (err) {
      if (err instanceof ChatServiceError) {
        throw err;
      }
      lastError = err;
      const errObj = err as { status?: number; code?: number; message?: string };
      const code = errObj.status || errObj.code;
      const isTransient =
        code === 503 ||
        code === 429 ||
        (typeof errObj.message === 'string' &&
          (errObj.message.includes('503') || errObj.message.includes('UNAVAILABLE')));

      if (isTransient && attempt < maxAttempts) {
        await sleep(700 * Math.pow(2, attempt - 1));
        continue;
      }
      break;
    }
  }

  const errObj = lastError as { status?: number; code?: number; message?: string } | undefined;
  const status = errObj?.status || errObj?.code || 500;
  if (status === 503 || errObj?.message?.includes('UNAVAILABLE')) {
    throw new ChatServiceError(
      'Server Asisten Energi sedang menerima banyak permintaan. Silakan klik "Coba kirim ulang" beberapa detik lagi.',
      503,
      true
    );
  }
  if (status === 429 || errObj?.message?.includes('RESOURCE_EXHAUSTED')) {
    throw new ChatServiceError(
      'Batas kuota permintaan API tercapai sementara. Silakan coba lagi sebentar lagi.',
      429,
      true
    );
  }

  throw new ChatServiceError(
    'Maaf, Asisten Energi Bijak sedang mengalami kendala teknis. Silakan coba beberapa saat lagi.',
    500,
    false
  );
}
