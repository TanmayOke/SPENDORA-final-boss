Version 1.0 | Owner: Tanmay | Status: Ready for build
1. Overview
Spendora is an AI-powered personal finance web app. Users log income and expenses, set monthly budgets and savings goals, view analytics, and receive plain-language insights from Gemini. It is built as a college SEPM project and a portfolio piece.
2. Problem statement
Students and early-career professionals track money in notes or spreadsheets, notice overspending only at month end, and get no guidance. Existing apps are cluttered, paywalled, or not built around Indian spending habits.
3. Target users
• Primary: Indian college students and first-job professionals, 18 to 30, comfortable with UPI and apps like Swiggy, Zomato and Uber.
• Secondary: Anyone who wants a simple, private expense tracker.
4. Goals and non-goals
Goals
• Add a transaction in under 10 seconds.
• Show the full monthly picture on one dashboard.
• Deliver 3 to 5 useful AI insights per month without manual analysis.
• Look and feel like a premium fintech product.
Non-goals (MVP) Bank or UPI sync, multi-user sharing, native mobile apps, investment tracking, payments, notifications by email or SMS.
5. User stories
• As a user, I can register and log in securely so my data is private.
• As a user, I can add an expense or income quickly so tracking does not feel like work.
• As a user, I can filter and search my transactions so I can find any entry.
• As a user, I can see my balance, income, expenses and savings rate for a month at a glance.
• As a user, I can set a budget per category and get warned before I overspend.
• As a user, I can create savings goals and contribute to them.
• As a user, I can see trends and top expenses so I understand my habits.
• As a user, I can get AI insights and ask questions about my spending in plain language.
• As a user, I can auto-suggest a category from a note so I type less.
6. Functional requirements
6.1 Authentication
• FR1: Register, login and logout with email and password.
• FR2: JWT stored in an httpOnly cookie; passwords hashed with bcrypt.
• FR3: Protected routes on both client and server; redirect unauthenticated users to login.
6.2 Transactions
• FR4: Create, read, update, delete a transaction with type, amount, category, date, note and payment method.
• FR5: Filter by type, category and date range; search by note; paginate.
• FR6: Default categories: Food, Transport, Shopping, Bills, Rent, Health, Education, Entertainment, Salary, Other.
6.3 Dashboard
• FR7: Stat cards for balance, income, expenses and savings rate for the selected month, with change versus last month.
• FR8: Spending-by-category donut, 6-month income vs expense chart, 5 recent transactions, budget progress and one AI insight.
6.4 Budgets and goals
• FR9: Monthly budget per category with progress; status On track, Near limit (80 percent), Over (100 percent).
• FR10: Savings goals with target, saved amount, deadline and progress; contribute action.
6.5 Analytics
• FR11: Monthly spending trend, category ranking, top 5 expenses, month-over-month comparison and daily spending heatmap.
6.6 AI features
• FR12: Suggest a category from a transaction note.
• FR13: Generate 3 to 5 monthly insights, each with a finding, a short explanation and one action.
• FR14: Chat that answers questions about the user's own spending.
• All Gemini calls happen on the server only. The API key and model name come from environment variables.
7. Screens
1.  Auth: split screen with Login and Register toggle.
2.  Dashboard: stat cards, charts, recent transactions, budget progress, AI insight card.
3.  Transactions: grouped table, filters, search, Add/Edit slide-over, delete confirmation.
4.  Budgets and Goals: two tabs with progress cards and modals.
5.  Analytics: trend, ranking, top expenses, comparison, heatmap.
6.  AI Insights: insight cards and Ask Spendora chat.
Visuals follow the Stitch exports in the design folder exactly.
8. Data models
• User: name, email (unique), passwordHash, currency (default INR), createdAt.
• Transaction: user, type (income or expense), amount, category, note, date, paymentMethod, createdAt. Index on user and date.
• Budget: user, category, month (YYYY-MM), limit. Unique on user, category, month.
• Goal: user, title, targetAmount, savedAmount, deadline, createdAt.
• InsightCache: user, month, insights array, generatedAt.
9. API surface
All responses use the shape { success, data, message }.
• POST /api/auth/register, /login, /logout; GET /api/auth/me
• GET, POST /api/transactions; PUT, DELETE /api/transactions/:id
• GET /api/dashboard/summary?month=YYYY-MM
• GET, POST /api/budgets; PUT, DELETE /api/budgets/:id
• GET, POST /api/goals; PUT, DELETE /api/goals/:id; PATCH /api/goals/:id/contribute
• GET /api/analytics/trends, /api/analytics/categories
• POST /api/ai/categorize, /api/ai/insights, /api/ai/chat
10. Non-functional requirements
• Performance: API under 500 ms excluding AI calls; skeleton loaders for AI.
• Security: Zod validation on every request, rate limiting on auth and AI routes, helmet, CORS with credentials, no secrets in the repo.
• AI privacy: send only aggregated totals to Gemini, never raw personal details.
• Responsive: works from 360px to 1440px; dark theme by default.
• Accessibility: WCAG AA contrast, labelled inputs, visible focus states, keyboard-friendly forms.
• Reliability: graceful error and empty states on every screen; AI failures fall back to a friendly message.
11. Tech stack
• Client: React, Vite, JavaScript, Tailwind, React Router, Redux Toolkit, Recharts, Framer Motion, Axios.
• Server: Node, Express, MongoDB with Mongoose, JWT cookies, bcrypt, Zod.
• AI: Gemini API through the backend.
• Tooling: Google Stitch for design, Antigravity for coding, Git for version control.
12. Milestones
1.  Scaffold the app and design tokens, build the app shell.
2.  Convert each Stitch screen to React with mock data.
3.  Auth.
4.  Transactions API, then wire Dashboard and Transactions to it.
5.  Budgets and goals.
6.  Analytics.
7.  AI features.
8.  Testing, seed data, polish, README and demo.
13. Acceptance criteria
• All 14 functional requirements work end to end with real data.
• UI matches the Stitch designs at 360, 768 and 1440 px.
• No console errors; Lighthouse accessibility above 90.
• Seed script creates a demo user with 3 months of realistic data.
• README explains setup, environment variables and API endpoints.
14. Risks and mitigations
• Stitch HTML is messy: have the agent refactor into small components instead of copying.
• AI cost or rate limits: cache insights per user per month and rate limit chat.
• Token limits while vibe coding: one phase per session with AGENTS.md and CHECKPOINT.md.
• Scope creep: anything outside section 6 waits until after the MVP demo.