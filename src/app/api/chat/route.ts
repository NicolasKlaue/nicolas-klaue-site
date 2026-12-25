import { NextRequest } from "next/server";
import { chatModel } from "@/lib/chat-config";
import { twinSystemPrompt } from "@/lib/twin-persona";

export const runtime = "nodejs";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 2000;
const MAX_BODY_LENGTH = 100_000;
const MAX_ANSWER_TOKENS = 1000;
const TIMEOUT_MS = 45_000;

function fail(error: string, status: number) {
  return Response.json({ error }, { status });
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey || !chatModel) {
    return fail("The chat is switched off.", 503);
  }

  // Stops other websites from using this chat. Scripts can fake it: the real limits are the
  // spending limit on the key and the host's rate limit (see README).
  if (req.headers.get("origin")?.replace(/^https?:\/\//, "") !== req.headers.get("host")) {
    return fail("Only this website can use the chat.", 403);
  }

  let body: { messages?: ChatMessage[] };
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_LENGTH) return fail("Message too long.", 413);
    body = JSON.parse(text) ?? {};
  } catch {
    return fail("Invalid JSON body.", 400);
  }

  const incoming = Array.isArray(body.messages) ? body.messages : [];

  const sanitized: ChatMessage[] = incoming
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-MAX_MESSAGES)
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, MAX_MESSAGE_LENGTH),
    }));

  if (sanitized.length === 0) {
    return fail("No valid messages provided.", 400);
  }

  // Also ends the paid request when the visitor closes the page.
  const signal = AbortSignal.any([req.signal, AbortSignal.timeout(TIMEOUT_MS)]);

  async function callUpstream() {
    return fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": req.nextUrl.origin,
        "X-Title": "Nicolas Klaue Digital Twin",
      },
      body: JSON.stringify({
        model: chatModel,
        max_tokens: MAX_ANSWER_TOKENS,
        messages: [{ role: "system", content: twinSystemPrompt }, ...sanitized],
        stream: true,
        temperature: 0.4,
      }),
      signal,
    });
  }

  let upstream: Response | undefined;
  try {
    upstream = await callUpstream();
    if (upstream.status === 429) {
      await new Promise((r) => setTimeout(r, 1500));
      upstream = await callUpstream();
    }
  } catch {
    // no connection, or too slow: answered below
  }

  if (!upstream?.ok || !upstream.body) {
    // For the server's log only: 401 key, 402 credit, 404 model gone, 429 limit.
    console.error("Chat: OpenRouter answered", upstream?.status ?? "nothing");
    const friendly =
      upstream?.status === 429
        ? "Too many questions right now. Give it a few seconds and try again."
        : "I couldn't reach the model provider just now. Please try again in a moment.";
    return fail(friendly, 502);
  }

  const answer = upstream.body;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream({
    async start(controller) {
      const reader = answer.getReader();
      let buffer = "";

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const data = trimmed.slice(5).trim();
            if (data === "[DONE]") {
              controller.close();
              return;
            }
            try {
              const parsed = JSON.parse(data);
              const delta = parsed.choices?.[0]?.delta?.content;
              if (typeof delta === "string" && delta.length > 0) {
                controller.enqueue(encoder.encode(delta));
              }
            } catch {
              // ignore malformed SSE chunk
            }
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
