import { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  BrainCircuit,
  RotateCcw,
  ArrowUp,
  BadgeCheck,
} from 'lucide-react';
import {
  INITIAL_CHAT_MESSAGES,
  PROMPT_CHIPS,
  generateMockAiReply,
} from './mockAiData';

export default function AskSpendoraChat() {
  const [messages, setMessages] = useState(INITIAL_CHAT_MESSAGES);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const sendPrompt = (text) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    const nowLabel = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      time: nowLabel,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = generateMockAiReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: 'ai',
          text: reply.text,
          callout: reply.callout,
          bullets: reply.bullets,
          time: new Date().toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }),
        },
      ]);
      setTyping(false);
    }, 850);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendPrompt(input);
  };

  return (
    <aside className="lg:sticky lg:top-20 flex flex-col rounded-xl bg-surface-container border border-white/[0.08] shadow-xl overflow-hidden lg:h-[calc(100vh-6.5rem)] min-h-[560px]">
      {/* Assistant Header */}
      <div className="p-4 bg-surface-container-high border-b border-white/[0.06] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="relative shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-secondary-container to-primary-container flex items-center justify-center text-on-surface shadow-sm">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-surface-container-high" />
          </div>

          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-heading text-headline-md text-[17px] font-bold text-on-surface truncate">
                Ask Spendora
              </span>
              <span className="px-1.5 py-0.5 rounded bg-secondary-container/40 text-secondary text-[10px] font-heading font-semibold uppercase">
                AI LLM
              </span>
            </div>
            <span className="font-heading text-[11px] text-on-surface-variant truncate">
              Compact spending summary context
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setMessages(INITIAL_CHAT_MESSAGES);
            setTyping(false);
          }}
          title="Reset conversation"
          aria-label="Reset conversation"
          className="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Prompt Chips */}
      <div className="px-3 py-2.5 bg-surface-container-low border-b border-white/[0.05] flex items-center gap-1.5 overflow-x-auto">
        {PROMPT_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            disabled={typing}
            onClick={() => sendPrompt(chip)}
            className="shrink-0 px-2.5 py-1 rounded-full bg-surface-container hover:bg-surface-container-high border border-white/[0.06] text-on-surface font-heading text-xs transition-colors disabled:opacity-50"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 flex flex-col gap-4"
        aria-live="polite"
      >
        {messages.map((msg) =>
          msg.role === 'user' ? (
            <div key={msg.id} className="flex flex-col items-end gap-1 max-w-[88%] self-end">
              <div className="p-3 rounded-xl bg-surface-container-highest text-on-surface font-body text-body-md shadow-sm">
                {msg.text}
              </div>
              <span className="font-heading text-[11px] text-on-surface-variant">{msg.time}</span>
            </div>
          ) : (
            <div key={msg.id} className="flex items-start gap-2 max-w-[94%] self-start">
              <div className="w-6 h-6 rounded-lg bg-secondary-container/40 text-secondary flex items-center justify-center shrink-0 mt-1">
                <Sparkles className="w-3.5 h-3.5" />
              </div>

              <div className="flex flex-col gap-1">
                <div className="p-3.5 rounded-xl bg-surface-container-low border border-white/[0.05] text-on-surface shadow-sm flex flex-col gap-2">
                  <p className="font-body text-body-md leading-relaxed">{msg.text}</p>

                  {msg.callout && (
                    <div className="p-2.5 rounded-lg bg-tertiary-container/10 border border-tertiary/15 text-on-surface font-body text-xs leading-relaxed">
                      {msg.callout}
                    </div>
                  )}

                  {msg.bullets?.length > 0 && (
                    <ul className="font-body text-xs text-on-surface-variant list-disc pl-4 space-y-1">
                      {msg.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <span className="font-heading text-[11px] text-on-surface-variant pl-1">
                  {msg.time} • Spendora AI
                </span>
              </div>
            </div>
          )
        )}

        {/* Typing Indicator */}
        {typing && (
          <div className="flex items-start gap-2 self-start">
            <div className="w-6 h-6 rounded-lg bg-secondary-container/40 text-secondary flex items-center justify-center shrink-0 mt-1">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-white/[0.05] text-on-surface-variant font-heading text-label-sm flex items-center gap-2.5">
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce" />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce"
                  style={{ animationDelay: '150ms' }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full bg-secondary animate-bounce"
                  style={{ animationDelay: '300ms' }}
                />
              </div>
              <span>Analyzing spending summary...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-3.5 bg-surface-container-high border-t border-white/[0.06] flex flex-col gap-2">
        <form onSubmit={handleSubmit} className="relative flex items-center">
          <label htmlFor="ask-spendora-input" className="sr-only">
            Ask Spendora a question about your finances
          </label>
          <input
            id="ask-spendora-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything about your spending or goals..."
            className="w-full bg-surface-container-lowest border border-white/[0.07] text-on-surface placeholder:text-on-surface-variant/60 font-body text-body-md rounded-xl pl-3.5 pr-12 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            aria-label="Send message"
            className="absolute right-1.5 w-8 h-8 rounded-lg bg-secondary-container hover:bg-secondary text-on-surface hover:text-on-secondary disabled:opacity-45 flex items-center justify-center transition-all"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </form>

        <div className="flex items-center justify-between text-[11px] text-on-surface-variant/75 px-1 font-heading">
          <span className="flex items-center gap-1">
            <BadgeCheck className="w-3.5 h-3.5 text-primary" />
            <span>Aggregated summary only • Private</span>
          </span>
          <span>Mock mode</span>
        </div>
      </div>
    </aside>
  );
}
