import {
  AlertCircle,
  Loader2,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { CHATBOT_STARTER_PROMPTS } from '../data/campaignData';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface EnergyChatbotProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  pendingPrompt: string | null;
  onConsumePendingPrompt: () => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Halo! Saya Asisten Energi Bijak. Tanyakan apa saja tentang cara menghemat listrik rumah tangga, pengaturan AC, penghitungan kWh PLN, atau transisi ke panel surya.',
};

function renderFormattedText(text: string): ReactNode[] {
  const lines = text.split('\n');
  const elements: ReactNode[] = [];

  lines.forEach((rawLine, lineIndex) => {
    const line = rawLine.trim();
    if (!line) {
      elements.push(<div key={`gap-${lineIndex}`} className="h-2" />);
      return;
    }

    const parts = line.split(/(\*\*[^*]+\*\*)/g).map((segment, segIdx) => {
      if (segment.startsWith('**') && segment.endsWith('**') && segment.length > 4) {
        return (
          <strong key={segIdx} className="font-semibold text-[#14221B]">
            {segment.slice(2, -2)}
          </strong>
        );
      }
      return <span key={segIdx}>{segment}</span>;
    });

    const isBullet = /^[-*•]\s+/.test(line);
    if (isBullet) {
      const cleaned = line.replace(/^[-*•]\s+/, '');
      const bulletParts = cleaned.split(/(\*\*[^*]+\*\*)/g).map((segment, segIdx) => {
        if (segment.startsWith('**') && segment.endsWith('**') && segment.length > 4) {
          return (
            <strong key={segIdx} className="font-semibold text-[#14221B]">
              {segment.slice(2, -2)}
            </strong>
          );
        }
        return <span key={segIdx}>{segment}</span>;
      });
      elements.push(
        <div key={`line-${lineIndex}`} className="flex items-start gap-2 pl-1">
          <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-[#166534] shrink-0" />
          <span>{bulletParts}</span>
        </div>
      );
      return;
    }

    elements.push(
      <p key={`line-${lineIndex}`} className="leading-relaxed">
        {parts}
      </p>
    );
  });

  return elements;
}

function createChatSessionId(): string {
  return `eb-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function EnergyChatbot({
  isOpen,
  onOpenChange,
  pendingPrompt,
  onConsumePendingPrompt,
}: EnergyChatbotProps) {
  const [sessionId, setSessionId] = useState<string>(() => createChatSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const messagesRef = useRef<ChatMessage[]>(messages);
  messagesRef.current = messages;
  const sessionIdRef = useRef<string>(sessionId);
  sessionIdRef.current = sessionId;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen, messages, loading]);

  const sendMessage = useCallback(async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    setErrorMessage(null);
    setLastFailedPrompt(null);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messagesRef.current, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, text: m.text }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: sessionIdRef.current,
          messages: apiMessages,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        throw new Error(
          data.error ||
            'Tidak dapat terhubung ke Asisten Energi Bijak saat ini. Silakan coba lagi.'
        );
      }

      const botMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.reply,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Terjadi gangguan jaringan saat menghubungi Asisten Energi Bijak.';
      setErrorMessage(message);
      setLastFailedPrompt(trimmed);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen && pendingPrompt && !loading) {
      const promptToSend = pendingPrompt;
      onConsumePendingPrompt();
      void sendMessage(promptToSend);
    }
  }, [isOpen, pendingPrompt, loading, onConsumePendingPrompt, sendMessage]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (loading || !input.trim()) return;
    void sendMessage(input);
  };

  const handleRetry = () => {
    if (!lastFailedPrompt || loading) return;
    // Remove the failed trailing user message before retrying to avoid duplicate user turns
    setMessages((prev) => {
      if (prev.length > 0 && prev[prev.length - 1].role === 'user') {
        return prev.slice(0, -1);
      }
      return prev;
    });
    const prompt = lastFailedPrompt;
    setTimeout(() => {
      void sendMessage(prompt);
    }, 0);
  };

  const handleReset = () => {
    setSessionId(createChatSessionId());
    setMessages([WELCOME_MESSAGE]);
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <section
          role="dialog"
          aria-label="Asisten Chatbot Energi Bijak"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] h-[min(560px,calc(100vh-7rem))] bg-white border border-[#CFD7CA] rounded-2xl shadow-xl flex flex-col overflow-hidden"
        >
          <div className="px-5 py-4 bg-[#14221B] text-white flex items-center justify-between gap-3 shrink-0">
            <div>
              <h3 className="font-display text-base font-semibold tracking-tight text-white">
                Asisten Energi Bijak
              </h3>
              <p className="text-xs text-[#A3B6A9]">Panduan efisiensi listrik &amp; emisi karbon</p>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Mulai percakapan baru"
                aria-label="Mulai percakapan baru"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#C4D3C8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Tutup jendela obrolan"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#C4D3C8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#F6F8F5]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm space-y-1.5 ${
                      isUser
                        ? 'bg-[#166534] text-white rounded-br-sm'
                        : 'bg-white border border-[#DCE2D8] text-[#22322A] rounded-bl-sm'
                    }`}
                  >
                    {isUser ? (
                      <p className="leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      renderFormattedText(msg.text)
                    )}
                  </div>
                </div>
              );
            })}

            {messages.length === 1 && !loading && (
              <div className="pt-1 space-y-2">
                <p className="text-xs font-medium text-[#54665B] px-1">
                  Contoh pertanyaan cepat:
                </p>
                <div className="flex flex-col gap-1.5">
                  {CHATBOT_STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left text-xs sm:text-[13px] text-[#14221B] bg-white hover:bg-[#EAF0E7] border border-[#DCE2D8] rounded-xl px-3.5 py-2.5 transition-colors duration-150 cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 bg-white border border-[#DCE2D8] rounded-2xl rounded-bl-sm px-4 py-3 text-xs text-[#46594E]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#166534]" aria-hidden="true" />
                  <span>Menyiapkan jawaban...</span>
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-xs text-[#991B1B] space-y-2"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
                {lastFailedPrompt && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="text-xs font-semibold underline underline-offset-4 text-[#7F1D1D] hover:text-[#450A0A] cursor-pointer"
                  >
                    Coba kirim ulang
                  </button>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#DCE2D8] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder="Tulis pertanyaan hemat energi..."
              aria-label="Tulis pertanyaan untuk Asisten Energi Bijak"
              className="flex-1 px-3.5 py-2.5 text-sm text-[#14221B] bg-[#F6F8F5] border border-[#CFD7CA] rounded-xl focus:outline-none focus:border-[#166534] focus:ring-2 focus:ring-[#166534]/20 disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Kirim pesan"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#166534] hover:bg-[#14532D] disabled:bg-[#9FB2A5] text-white transition-colors duration-150 shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => onOpenChange(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Tutup Asisten Energi Bijak' : 'Buka Asisten Energi Bijak'}
        className="inline-flex items-center gap-2.5 h-11 sm:h-12 px-4 sm:px-5 rounded-full bg-[#14221B] hover:bg-[#1F352A] text-white text-sm font-semibold shadow-lg transition-transform duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#166534]"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Tutup Obrolan</span>
          </>
        ) : (
          <>
            <MessageSquare className="w-4 h-4 shrink-0 text-[#A7E3B8]" aria-hidden="true" />
            <span>Tanya Energi Bijak</span>
          </>
        )}
      </button>
    </div>
  );
}
