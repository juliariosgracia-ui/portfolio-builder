# Folio — by Aerolab

A portfolio builder that helps candidates structure, write, and publish their work — powered by Claude, designed with Aerolab's aesthetic sensibility.

---

## Getting started locally

### 1. Install dependencies

```bash
npm install
```

### 2. Add your API key

Copy the example env file and add your Anthropic key:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and replace `sk-ant-...` with your real key from [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys).

```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deploying to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo
3. In **Environment Variables**, add:
   - Key: `ANTHROPIC_API_KEY`
   - Value: your key from the Anthropic console
4. Click **Deploy**

That's it. Candidates never see or need an API key — it lives securely on the server.

---

## Project structure

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts     ← API proxy — Anthropic key lives here
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── LandingScreen.tsx
│   ├── IntakeScreen.tsx     ← Chat interface, calls /api/chat
│   └── Logo.tsx             ← Aerolab kite mark + wordmark SVGs
└── lib/
    └── prompts.ts           ← All three AI agent system prompts
```

## AI agent roles

The tool uses three separate Claude prompts in sequence:

| Role | File | When |
|---|---|---|
| Intake Agent | `prompts.ts` → `INTAKE_PROMPT` | Live chat with candidate |
| Portfolio Architect | `prompts.ts` → `ARCHITECT_PROMPT` | After all projects collected |
| Copy Agent | `prompts.ts` → `COPY_PROMPT` | Writes all portfolio copy |

---

## Roadmap

- [ ] Supabase auth (accounts + saved portfolios)
- [ ] Behance / Dribbble URL scraping via Firecrawl
- [ ] LinkedIn data import (OAuth + ZIP export)
- [ ] Portfolio architect + copy agent wired into the flow
- [ ] Published portfolio template at `yourname.folio.aerolab.co`
- [ ] Analytics dashboard for Aerolab team
