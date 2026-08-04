import { FormEvent, KeyboardEvent, PointerEvent, useEffect, useRef, useState } from 'react';
import AssistantResponseCard from '../AssistantResponseCard';
import { chipTopics, landingCopy } from '../../data/landingContent';
import { useLanguage } from '../../i18n/LanguageContext';
import { sendMessageToSehatDost } from '../../lib/sendMessageToSehatDost';
import type { ChatMessage } from '../../types/sehatDost';
import { isStructuredAssistantMessage } from '../../types/sehatDost';

type ChatbotProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type Position = { x: number; y: number };

const PANEL_WIDTH = 468; // 360 * 1.3
const PANEL_HEIGHT = 720; // major height bump from 480
const DEFAULT_GAP = 24;

function getDefaultPosition(): Position {
  if (typeof window === 'undefined') return { x: 24, y: 24 };
  return {
    x: Math.max(DEFAULT_GAP, window.innerWidth - PANEL_WIDTH - DEFAULT_GAP),
    y: Math.max(DEFAULT_GAP, window.innerHeight - PANEL_HEIGHT - DEFAULT_GAP - 72),
  };
}

function clampPosition(pos: Position, width: number, height: number): Position {
  const maxX = Math.max(DEFAULT_GAP, window.innerWidth - width - DEFAULT_GAP);
  const maxY = Math.max(DEFAULT_GAP, window.innerHeight - height - DEFAULT_GAP);
  return {
    x: Math.min(Math.max(DEFAULT_GAP, pos.x), maxX),
    y: Math.min(Math.max(DEFAULT_GAP, pos.y), maxY),
  };
}

export default function Chatbot({ open, onOpenChange }: ChatbotProps) {
  const { language } = useLanguage();
  const copy = landingCopy[language];
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [started, setStarted] = useState(false);
  const [position, setPosition] = useState<Position>(getDefaultPosition);
  const [dragging, setDragging] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const dragOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (open && !started) {
      setStarted(true);
      setMessages([{ id: 1, role: 'assistant', content: copy.chatWelcome }]);
      setPosition(getDefaultPosition());
    }
  }, [open, started, copy.chatWelcome]);

  useEffect(() => {
    if (started) {
      setMessages((prev) => {
        if (prev.length === 1 && prev[0].role === 'assistant' && 'content' in prev[0]) {
          return [{ id: 1, role: 'assistant', content: copy.chatWelcome }];
        }
        return prev;
      });
    }
  }, [copy.chatWelcome, started]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, isTyping, open]);

  useEffect(() => {
    const onResize = () => {
      setPosition((prev) => {
        const rect = panelRef.current?.getBoundingClientRect();
        const width = rect?.width ?? PANEL_WIDTH;
        const height = rect?.height ?? PANEL_HEIGHT;
        return clampPosition(prev, width, height);
      });
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const onDragStart = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;

    const panel = panelRef.current;
    if (!panel) return;

    const rect = panel.getBoundingClientRect();
    dragOffset.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onDragMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;

    const panel = panelRef.current;
    const width = panel?.offsetWidth ?? PANEL_WIDTH;
    const height = panel?.offsetHeight ?? PANEL_HEIGHT;

    setPosition(
      clampPosition(
        {
          x: event.clientX - dragOffset.current.x,
          y: event.clientY - dragOffset.current.y,
        },
        width,
        height
      )
    );
  };

  const onDragEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // already released
    }
  };

  const sendMessage = async (text?: string) => {
    const trimmed = (text ?? input).trim();
    if (!trimmed || isTyping) return;

    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', content: trimmed }]);
    setInput('');
    setIsTyping(true);

    try {
      const data = await sendMessageToSehatDost(trimmed, language);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', response: data.response },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', content: copy.chatOffline },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      void sendMessage();
    }
  };

  return (
    <>
      <button
        id="chat-fab"
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-label="Open SehatDost chatbot"
        className="fixed bottom-6 right-6 z-[100] flex h-16 w-16 items-center justify-center rounded-full border-0 bg-gradient-to-br from-marigold to-[#ff6f1a] shadow-fab"
      >
        <svg viewBox="0 0 24 24" fill="none" className="h-[30px] w-[30px]" aria-hidden="true">
          <path
            d="M4 12a8 8 0 1 1 4.5 7.2L4 20l1-3.6A7.96 7.96 0 0 1 4 12Z"
            stroke="#fff"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="9" cy="12" r="1.2" fill="#fff" />
          <circle cx="12" cy="12" r="1.2" fill="#fff" />
          <circle cx="15" cy="12" r="1.2" fill="#fff" />
        </svg>
        <span className="absolute -right-1 -top-1 rounded-full border-2 border-white bg-green-deep px-1.5 py-0.5 text-[0.65rem] font-extrabold text-white">
          EN/HI
        </span>
      </button>

      {open && (
        <div
          ref={panelRef}
          style={{
            left: position.x,
            top: position.y,
            width: `min(94vw, ${PANEL_WIDTH}px)`,
            height: `min(92vh, ${PANEL_HEIGHT}px)`,
          }}
          className="fixed z-[100] flex flex-col overflow-hidden rounded-[22px] border border-[#e3f3e9] bg-white shadow-chat"
        >
          <div
            onPointerDown={onDragStart}
            onPointerMove={onDragMove}
            onPointerUp={onDragEnd}
            onPointerCancel={onDragEnd}
            className={`flex touch-none select-none items-center gap-3 bg-green-deep px-[18px] py-4 text-white ${
              dragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            title="Drag to move"
          >
            <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-marigold text-[1.1rem]">
              🩺
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="m-0 font-display text-[0.98rem] font-bold">SehatDost</h4>
              <span className="text-[0.75rem] opacity-85">{copy.chatSubtitle}</span>
            </div>
            <span className="hidden text-[0.7rem] opacity-60 sm:inline" aria-hidden="true">
              ⋮⋮
            </span>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="border-0 bg-transparent text-[1.2rem] text-white opacity-80"
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div ref={bodyRef} className="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-green-paler p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[0.87rem] leading-[1.45] ${
                  message.role === 'user'
                    ? 'self-end rounded-br-sm bg-green-mid text-white'
                    : 'self-start rounded-bl-sm border border-[#e3f3e9] bg-white text-text-dark'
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
            ))}
            {isTyping && (
              <div className="max-w-[82%] self-start rounded-2xl rounded-bl-sm border border-[#e3f3e9] bg-white px-3.5 py-2.5 text-[0.87rem] text-text-muted opacity-70">
                {copy.chatTyping}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2 bg-green-paler px-4 pb-3">
            {chipTopics.map((chip) => (
              <button
                key={chip.en}
                type="button"
                className="rounded-full border border-green-mid bg-white px-3 py-1.5 text-[0.76rem] font-semibold text-green-deep"
                onClick={() => void sendMessage(language === 'hi' ? chip.hi : chip.en)}
              >
                {language === 'hi' ? chip.hi : chip.en}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-[#e3f3e9] bg-white p-3">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={copy.chatPlaceholder}
              disabled={isTyping}
              className="flex-1 rounded-xl border border-[#dce8e0] px-3 py-2.5 text-[0.88rem] outline-none focus:border-green-mid disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="rounded-xl border-0 bg-green-deep px-4 font-bold text-white disabled:opacity-40"
            >
              {copy.chatSend}
            </button>
          </form>
        </div>
      )}
    </>
  );
}
