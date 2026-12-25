"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const STARTER_PROMPTS = [
  "What did you work on at Celonis?",
  "Tell me about your data engineering skills.",
  "What's the story behind your LLM compute thesis?",
];

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: uid(),
      role: "assistant",
      content:
        "Hey, I'm Nicolás's digital twin. Ask me about my work in data engineering, ML, or how I ended up consulting across banking, pharma, and enterprise ERP. What do you want to know?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isStreaming]);

  async function requestReply(history: Message[]) {
    setError(null);
    const assistantId = uid();
    setMessages([...history, { id: assistantId, role: "assistant", content: "" }]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.slice(-20).map((m) => ({ role: m.role, content: m.content })),
        }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({ error: "Something went wrong." }));
        throw new Error(data.error || `Request failed (${res.status})`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        const text = acc;
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: text } : m))
        );
      }

      if (!acc.trim()) {
        throw new Error("No response received — the model may be rate-limited. Try again.");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
      setMessages((prev) => prev.filter((m) => m.id !== assistantId));
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  }

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;
    setInput("");
    requestReply([...messages, { id: uid(), role: "user", content: trimmed }]);
  }

  function retryLast() {
    if (isStreaming) return;
    const withoutFailedAssistant = messages.filter((m) => m.content.length > 0 || m.role === "user");
    requestReply(withoutFailedAssistant);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="flex flex-col rounded-2xl border border-line bg-ink-2 overflow-hidden shadow-2xl shadow-black/40">
      <div className="flex items-center gap-3 border-b border-line px-5 py-4 bg-ink-3/60">
        <div className="relative h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center font-display text-sm text-ink">
          NK
          <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-ink-3" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-paper leading-tight">Nicolás&apos;s Digital Twin</p>
          <p className="text-xs text-muted font-mono leading-tight">
            {isStreaming ? "typing…" : "online"}
          </p>
        </div>
      </div>

      <div
        ref={scrollRef}
        role="log"
        aria-label="Chat messages"
        tabIndex={0}
        className="flex flex-col gap-3 px-4 py-5 h-[440px] md:h-[480px] overflow-y-auto"
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-accent text-ink rounded-br-sm"
                  : "bg-ink-3 text-paper rounded-bl-sm border border-line"
              }`}
            >
              {m.content.length > 0 ? (
                m.content
              ) : (
                <span className="inline-flex gap-1 py-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted animate-bounce [animation-delay:-0.3s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted animate-bounce [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted animate-bounce" />
                </span>
              )}
            </div>
          </div>
        ))}

        {error && (
          <div className="mx-auto max-w-[90%] flex flex-col items-center gap-2 rounded-xl border border-accent/40 bg-accent/10 px-4 py-3 text-xs text-accent text-center">
            <span>{error}</span>
            <button
              onClick={retryLast}
              className="rounded-full border border-accent/50 px-3 py-1 font-mono uppercase tracking-wider hover:bg-accent hover:text-ink transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {messages.length === 1 && !isStreaming && (
          <div className="flex flex-col gap-2 mt-2">
            {STARTER_PROMPTS.map((p) => (
              <button
                key={p}
                onClick={() => sendMessage(p)}
                className="text-left text-xs font-mono text-muted border border-line rounded-xl px-3 py-2 hover:border-accent hover:text-accent transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-line px-3 py-3 bg-ink-3/40"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Your message"
          maxLength={2000}
          placeholder="Message Nicolás's digital twin…"
          disabled={isStreaming}
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-paper placeholder:text-muted rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isStreaming || !input.trim()}
          className="shrink-0 rounded-full bg-accent px-4 py-2 text-sm font-medium text-ink hover:bg-paper transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </form>
    </div>
  );
}
