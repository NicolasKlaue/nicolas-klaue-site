# Nicolás Klaue Ligués — Personal Site & Digital Twin

A personal portfolio site for **Nicolás Klaue Ligués**, Data Engineer & Analyst — built with Next.js, and featuring an AI **digital twin** you can chat with, working from his real career background (roles, projects, metrics) instead of a static "About Me" page.

**Live locally at:** `http://localhost:3000` · **Source:** this repo

---

## 📚 Course context

This project was built end-to-end as part of following the Udemy course
**[AI Coder: From Vibe Coder to Agentic Engineer](https://www.udemy.com/course/ai-coder-from-vibe-coder-to-agentic-engineer)**.

It doubles as a practical exercise in agentic, AI-assisted development: the entire site — layout, copy, styling, the chat feature, and its API — was scaffolded and iterated on with an AI coding agent (Claude Code) working directly from a PDF résumé and a short set of prompts, rather than hand-written from scratch.

---

## ✨ What's on the site

- **Hero** — name, role, and a one-line pitch pulled straight from the résumé.
- **About** — dual-degree background (Computer Engineering + Business Analytics, Data Science mention, Cum Laude), key stats, education, and certifications.
- **Career Journey** — an animated timeline through five roles: Swisscom → Kallysoft → Cleeven → Celonis → AKF Bank, each with real tools and quantified outcomes.
- **Capabilities** — skills grouped into Data Engineering, Machine Learning, Analytics & BI, and Platforms & Tools.
- **Featured Work** — thesis projects (LLM compute optimization, bio-inspired KNN, a computer-vision smart-kitchen app) plus a link out to GitHub for the full portfolio.
- **Digital Twin** *(the interesting part)* — a live chat widget where visitors can ask "Nicolás" about his experience, and get answers grounded in his actual résumé data, streamed in real time.
- **Contact** — email, LinkedIn, GitHub, location.

## 🤖 How the digital twin works

The chat isn't a generic chatbot — it's constrained to speak *as* Nicolás, using only facts from his résumé:

1. **Persona construction** ([`src/lib/twin-persona.ts`](src/lib/twin-persona.ts)) programmatically assembles a system prompt from structured résumé data ([`src/lib/data.ts`](src/lib/data.ts)) — work history, projects, skills, education — and instructs the model to answer in first person, in character, without inventing employers, tools, or metrics that aren't in the data.
2. **API route** ([`src/app/api/chat/route.ts`](src/app/api/chat/route.ts)) proxies chat requests to [OpenRouter](https://openrouter.ai), calling the model named in `CHAT_MODEL` with streaming enabled, and forwards the token stream straight back to the browser.
3. **Chat UI** ([`src/components/Chat.tsx`](src/components/Chat.tsx)) is a classic messenger-style interface — avatar, online/typing status, bubbles, starter prompts, auto-scroll — that renders the streamed response token by token.

### Guardrails that came out of iterating on it

Small free models are prone to confidently inventing plausible-sounding detail. Getting this right took a few passes:

- An explicit **"strict grounding" rule** in the system prompt: every tool, technology, employer, date, or number mentioned must appear verbatim in the résumé data — no invented cloud services, frameworks, or percentages, even when they'd sound plausible.
- **Lower temperature (0.4)** to reduce embellishment.
- A disambiguation note for a case the model kept getting subtly wrong (only one of the two degrees is "Cum Laude" — it kept applying the label to both).
- **Automatic retry + friendly error messages** for rate limits (HTTP 429), instead of surfacing a raw JSON error to visitors.

## 🛠 Tech stack

- **[Next.js 16](https://nextjs.org)** (App Router, Turbopack) + **React 19** + **TypeScript**
- **[Tailwind CSS v4](https://tailwindcss.com)** for styling (dark, "enterprise meets edgy" theme)
- **[Framer Motion](https://www.framer.com/motion/)** for scroll-triggered animations
- **[OpenRouter](https://openrouter.ai)** (model set in `CHAT_MODEL`) for the digital twin's responses

## 🚀 Getting started

```bash
npm install
cp .env.example .env.local   # add OPENROUTER_API_KEY and CHAT_MODEL; without them the chat stays hidden
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Description |
|---|---|
| `OPENROUTER_API_KEY` | API key from [openrouter.ai](https://openrouter.ai/keys), used server-side only by `/api/chat`. Never exposed to the client. |
| `CHAT_MODEL` | Model name from [openrouter.ai/models](https://openrouter.ai/models). The chat appears only when both variables are set. |

## 📁 Project structure

```
src/
├── app/
│   ├── api/chat/route.ts   # Streaming proxy to OpenRouter
│   ├── layout.tsx          # Fonts, metadata
│   └── page.tsx            # Assembles all sections
├── components/              # Nav, Hero, About, Journey, Skills, Projects, TwinChat, Chat, Contact, Footer
└── lib/
    ├── chat-config.ts       # Decides whether the chat is on
    ├── data.ts              # Structured résumé data (single source of truth)
    └── twin-persona.ts       # Builds the digital twin's system prompt from data.ts
```

## 📦 Deployment

Built for [Vercel](https://vercel.com): connect the repo and deploy. Without the two variables above, the site goes online without the chat.

Before switching the chat on:

1. Give the OpenRouter key a spending limit, and use a key only for this site.
2. In Vercel, add the key and `CHAT_MODEL` as environment variables, never in a file in the repo.
3. In Vercel's firewall, add a rate limit per visitor for `/api/chat`. The code itself only caps the length of questions and answers and refuses calls from other websites.
4. Redeploy: the page reads the variables when it is built.

## 📄 License

Personal project — feel free to fork for inspiration, but the content (résumé data, persona) is specific to Nicolás Klaue Ligués.
