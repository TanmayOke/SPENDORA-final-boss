# Spendora — Agent Instructions (`AGENTS.md`)

Read this file and `CHECKPOINT.md` at the start of every session before making changes.

## 1. Project Overview
**Spendora** is an AI-powered personal finance web application built for Indian students and early-career professionals (`INR` / `₹`, Indian numbering format `en-IN`). Users log income and expenses, manage monthly budgets and savings goals, inspect spending analytics, and get plain-language insights via Gemini.

Source of truth for functional requirements, models, and API contracts: [`prd.md`](./prd.md).
Source of truth for visual design, colors, typography, and layout: [`design/DESIGN.md`](./design/DESIGN.md) and the screen exports in [`design/`](./design/).

## 2. Repository Structure
- `client/` — Vite + React (**JavaScript**, not TypeScript), Tailwind CSS, React Router, Redux Toolkit, Recharts, Framer Motion, Axios.
- `server/` — Node.js + Express, MongoDB + Mongoose, `dotenv`, `cors` (with `credentials: true`), `cookie-parser`, `helmet`, `bcrypt`, `jsonwebtoken`, `zod`, `express-rate-limit`.
- `design/` — Stitch design exports (`DESIGN.md`, `dashboard.html`/`.png`, `mobile-dashboard.html`/`.png`, `transactions.html`/`.png`, `budgets.html`/`.png`, `analytics.html`/`.png`, `ai-insights.html`/`.png`, `auth.html`/`.png`).
- `prd.md` — Product Requirements Document.
- `CHECKPOINT.md` — Current build phase, completed work, verification notes, and next steps.

## 3. Design & Frontend Rules
1. **Match the Stitch designs visually** at `360px` (mobile), `768px` (tablet), and `1440px` (desktop). Always inspect the corresponding `design/<screen>.png` and `design/<screen>.html` alongside `design/DESIGN.md`.
2. **Refactor, do not copy-paste HTML**: Break Stitch exports into small, reusable React components under `client/src/features/<feature>/` and shared UI primitives under `client/src/components/`.
3. **Use Tailwind design tokens** extracted from `design/DESIGN.md` (no arbitrary ad-hoc hex colors when a token exists):
   - Surfaces: `#0B0F14` (base canvas), `#121923` (panels/sidebar), `#161F2B` (elevated cards), `#1E293B` (highlight/hover), `rgba(255,255,255,0.07)` subtle border.
   - Accents: `#10B981` (primary emerald), `#F43F5E` (danger rose), `#F59E0B` (warning amber), `#8B5CF6` (AI violet).
   - Fonts: `Plus Jakarta Sans` (headings & tabular numbers with `tabular-nums`) and `Inter` (body & metadata).
4. **INR Localization**: Format currency in Indian Rupees (`₹`) using `en-IN` grouping (e.g., `₹1,24,500`).
5. **UX completeness**: Every async view must include skeleton/loading states, empty states, and friendly error states.
6. **Accessibility**: Labelled form inputs, visible focus rings, keyboard navigation for modals/drawers, and WCAG AA contrast.

## 4. Backend, Security & AI Rules
1. **Consistent API Envelope**: Every endpoint returns `{ success, data, message }`.
2. **Validation**: Validate all request bodies, query params, and route params using **Zod**.
3. **User Scoping**: Every database query and mutation for transactions, budgets, goals, analytics, and AI insights must filter by `req.user._id` from the verified auth middleware.
4. **Authentication**: Passwords hashed with `bcrypt`. JWT stored in an `httpOnly` cookie (`sameSite` and `secure` set appropriately by `NODE_ENV`). Apply rate limiting on auth routes.
5. **Default Categories**: `Food`, `Transport`, `Shopping`, `Bills`, `Rent`, `Health`, `Education`, `Entertainment`, `Salary`, `Other`.
6. **Data Models**:
   - `User`: `name`, `email` (unique), `passwordHash`, `currency` (default `INR`), `createdAt`.
   - `Transaction`: `user`, `type` (`income` | `expense`), `amount`, `category`, `note`, `date`, `paymentMethod`, `createdAt`. Index `{ user: 1, date: -1 }`.
   - `Budget`: `user`, `category`, `month` (`YYYY-MM`), `limit`. Unique index `{ user: 1, category: 1, month: 1 }`.
   - `Goal`: `user`, `title`, `targetAmount`, `savedAmount`, `deadline`, `createdAt`.
   - `InsightCache`: `user`, `month`, `insights`, `generatedAt`.
7. **AI Privacy & Reliability**:
   - All Gemini API calls happen on `server/` only, reading `GEMINI_API_KEY` and `GEMINI_MODEL` from `.env`.
   - Never send raw personal details; `/api/ai/insights` and `/api/ai/chat` must send only aggregated totals / compact spending summaries.
   - Apply timeouts, rate limiting, and graceful fallback messages if Gemini fails or times out.

## 5. Phase Workflow Rules
- Stay strictly within the scope of the requested phase. Do not implement future phases early.
- Never commit `.env` files, API keys, or credentials. Keep `server/.env.example` (and `client/.env.example` if needed) updated.
- Before ending a session, verify the app/tests build and run cleanly, then update `CHECKPOINT.md` with what was completed, verified, and what comes next.
