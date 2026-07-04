import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import SehatDostHeading from '../components/SehatDostHeading';
import AssistantResponseCard from '../components/AssistantResponseCard';
import LanguageSwitch from '../components/LanguageSwitch';
import { sendMessageToSehatDost } from '../lib/sendMessageToSehatDost';
import { useLanguage } from '../i18n/LanguageContext';
import type { ChatMessage } from '../types/sehatDost';
import { isStructuredAssistantMessage } from '../types/sehatDost';

type ChatPageProps = {
  onBack: () => void;
};

function TypingIndicator() {
  const { t } = useLanguage();

  return (
    <div className="flex justify-start">
      <div className="glass-card-solid px-4 py-3 rounded-2xl rounded-bl-md">
        <p className="text-xs text-neutral-medium mb-2">{t.chat.thinking}</p>
        <div className="typing-indicator" aria-label={t.chat.thinking}>
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

export default function ChatPage({ onBack }: ChatPageProps) {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ id: 1, role: 'assistant', content: t.chat.welcome }]);
  }, [t.chat.welcome]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;

    const userMessage: ChatMessage = {
      id: Date.now(),
      role: 'user',
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const data = await sendMessageToSehatDost(trimmed, language);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          response: data.response,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'assistant',
          content: t.chat.connectionError,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  };

  return (
    <div className="mobile-app-root flex h-dvh min-h-dvh flex-col overflow-hidden bg-neutral-tint">
      <header className="flex items-center gap-3 px-4 py-3 border-b border-sage-light/60 bg-white/90 backdrop-blur-sm flex-shrink-0">
        <button
          type="button"
          onClick={onBack}
          aria-label={t.chat.backToServices}
          className="w-9 h-9 rounded-full flex items-center justify-center text-neutral-charcoal hover:bg-sage-light transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold text-[#559653] leading-tight">
            <SehatDostHeading />
          </p>
          <p className="text-xs text-neutral-medium">{t.chat.assistantSubtitle}</p>
        </div>
        <LanguageSwitch />
      </header>

      <div className="flex-1 overflow-y-auto overscroll-y-contain px-4 py-4 space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed rounded-2xl ${
                message.role === 'user'
                  ? 'bg-sage text-white rounded-br-md'
                  : 'glass-card-solid text-neutral-charcoal rounded-bl-md'
              }`}
            >
              {message.role === 'user' ? (
                message.content
              ) : isStructuredAssistantMessage(message) ? (
                <AssistantResponseCard data={message.response} />
              ) : (
                message.content
              )}
            </div>
          </div>
        ))}

        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex-shrink-0 px-4 py-3 border-t border-sage-light/60 bg-white"
      >
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t.chat.placeholder}
            rows={1}
            disabled={isTyping}
            className="input-field flex-1 min-h-[44px] max-h-28 resize-none py-3 text-sm disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            aria-label={t.chat.sendMessage}
            className="w-11 h-11 bg-sage text-white rounded-xl flex items-center justify-center flex-shrink-0 transition-all hover:bg-sage/90 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
