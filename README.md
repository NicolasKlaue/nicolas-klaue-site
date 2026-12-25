# Nicolás Klaué Ligués — Personal Site & Digital Twin

A personal portfolio site for **Nicolás Klaué Ligués**, Data Engineer & Analyst — built with Next.js, and featuring an AI **digital twin** you can chat with, trained on his real career background (roles, projects, metrics) instead of a static "About Me" page.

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
2. **API route** ([`src/app/api/chat/route.ts`](src/app/api/chat/route.ts)) proxies chat requests to [OpenRouter](https://openrouter.ai), calling the free **`openai/gpt-oss-20b:free`** model with streaming enabled, and forwards the token stream straight back to the browser.
3. **Chat UI** ([`src/components/Chat.tsx`](src/components/Chat.tsx)) is a classic messenger-style interface — avatar, online/typing status, bubbles, starter prompts, auto-scroll — that renders the streamed response token by token.

### Guardrails that came out of iterating on it

Small free models are prone to confidently inventing plausible-sounding detail. Getting this right took a few passes:

- An explicit **"strict grounding" rule** in the system prompt: every tool, technology, employer, date, or number mentioned must appear verbatim in the résumé data — no invented cloud services, frameworks, or percentages, even when they'd sound plausible.
- **Lower temperature (0.4)** to reduce embellishment.
- A disambiguation note for a case the model kept getting subtly wrong (only one of the two degrees is "Cum Laude" — it kept applying the label to both).
- **Automatic retry + friendly error messages** for the free model's rate limits (HTTP 429), instead of surfacing a raw JSON error to visitors.

## 🛠 Tech stack

- **[Next.js 16](https://nextjs.org)** (App Router, Turbopack) + **React 19** + **TypeScript**
- **[Tailwind CSS v4](https://tailwindcss.com)** for styling (dark, "enterprise meets edgy" theme)
- **[Framer Motion](https://www.framer.com/motion/)** for scroll-triggered animations
- **[OpenRouter](https://openrouter.ai)** (`openai/gpt-oss-20b:free`) for the digital twin's responses

## 🚀 Getting started

```bash
npm install
cp .env.example .env.local   # add your own OPENROUTER_API_KEY
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Description |
|---|---|
| `OPENROUTER_API_KEY` | API key from [openrouter.ai](https://openrouter.ai/keys), used server-side only by `/api/chat`. Never exposed to the client. |

## 📁 Project structure

```
src/
├── app/
│   ├── api/chat/route.ts   # Streaming proxy to OpenRouter
│   ├── layout.tsx          # Fonts, metadata
│   └── page.tsx            # Assembles all sections
├── components/              # Nav, Hero, About, Journey, Skills, Projects, TwinChat, Chat, Contact, Footer
└── lib/
    ├── data.ts              # Structured résumé data (single source of truth)
    └── twin-persona.ts       # Builds the digital twin's system prompt from data.ts
```

## 📦 Deployment

Built for zero-config deployment on [Vercel](https://vercel.com) — connect the repo, set `OPENROUTER_API_KEY` as an environment variable, and deploy. No other configuration required.

## 📄 License

Personal project — feel free to fork for inspiration, but the content (résumé data, persona) is specific to Nicolás Klaué Ligués.
