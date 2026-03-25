<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,12,19,20,30&height=200&section=header&text=⛳️%20Golf%20Charity&fontSize=45&fontColor=fff&animation=fadeIn&fontAlignY=38&desc=Subscription%20%26%20Lottery%20Platform&descAlignY=58&descSize=20&descColor=4ADE80" width="100%"/>

</div>

<div align="center">

![Title](https://readme-typing-svg.herokuapp.com?font=Playfair+Display&weight=700&size=26&pause=999999&color=4ADE80&center=true&vCenter=true&width=800&height=60&lines=🏆+Where+Golf+Scores+Fund+Charities+%26+Winners+Win+Big&repeat=false)

![Subtitle](https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=500&size=16&pause=900&color=F0A500&center=true&vCenter=true&width=750&lines=⛳️+Monthly+Golf+Scores+→+Lottery+Draws+→+Charity+Impact;🏌️+Premium+Subscription+Platform+%7C+Stripe+Payments;🎰+Random+%26+Weighted+Draw+Algorithms+%7C+Fair+Wins;💚+Every+Entry+Funds+a+Charity+%7C+Play+for+Good)

<br/>

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white&labelColor=0d1117)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white&labelColor=0d1117)
![Stripe](https://img.shields.io/badge/Stripe-Payments-635BFF?style=for-the-badge&logo=stripe&logoColor=white&labelColor=0d1117)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white&labelColor=0d1117)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white&labelColor=0d1117)
![Framer](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=white&labelColor=0d1117)
![Resend](https://img.shields.io/badge/Resend-Email-000000?style=for-the-badge&logo=mail&logoColor=4ADE80&labelColor=0d1117)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-black?style=for-the-badge&logo=vercel&logoColor=white&labelColor=0d1117)

<br/>

![Status](https://img.shields.io/badge/Status-🟢_Live-4ADE80?style=flat-square&labelColor=0d1117)
![Build](https://img.shields.io/badge/Build-Passing-4ADE80?style=flat-square&labelColor=0d1117)
![Payments](https://img.shields.io/badge/Stripe-Integrated-635BFF?style=flat-square&labelColor=0d1117)
![Auth](https://img.shields.io/badge/Auth-Supabase_RLS-3ECF8E?style=flat-square&labelColor=0d1117)

<br/>

> ## *🏌️ "Play golf. Fund charities. Win prizes. Everyone wins."*

</div>

---

<div align="center">

![TOC](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=18&pause=999999&color=F0A500&center=true&vCenter=true&width=400&height=40&lines=📌+TABLE+OF+CONTENTS&repeat=false)

</div>

**[🔍 Overview](#-overview)** • **[🎯 How It Works](#-how-it-works)** • **[🌟 Features](#-key-features)** • **[🛠️ Tech Stack](#️-tech-stack)** • **[🏗️ Architecture](#️-system-architecture)** • **[⚙️ Local Setup](#️-local-setup)** • **[🔐 Test Credentials](#-test-credentials)** • **[🚢 Deployment](#-deployment)** • **[📡 API Routes](#-api-routes)** • **[🗺️ Roadmap](#️-roadmap)**

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=4ADE80&center=true&vCenter=true&width=400&height=40&lines=🔍+OVERVIEW&repeat=false)

</div>

**Golf Charity Subscription Platform** is a **premium full-stack web application** that combines the passion of golf with the power of giving. Subscribers submit their monthly golf scores, enter automated lottery draws, and **a percentage of every subscription directly funds real charities**.

```typescript
const platform = {
  concept    : "Golf scores → Lottery entries → Charity donations + Prizes",
  subscribers: "Golf enthusiasts who want to compete AND give back",
  charities  : "Real organizations receiving direct contribution percentages",
  engine     : "Random & weighted draw algorithms for provably fair results",
  payments   : "Stripe subscriptions with automated webhook handling",
  tagline    : "Where every swing counts — for you AND the world 🌍"
}
```

> **💡 Unique Value:** This isn't just a lottery. It's a **community-driven giving platform** disguised as a golf competition. Players compete, winners win, charities benefit — automatically.

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=F0A500&center=true&vCenter=true&width=400&height=40&lines=🎯+HOW+IT+WORKS&repeat=false)

</div>

```
🏌️ THE FULL PLAYER JOURNEY
══════════════════════════════════════════════════════════════════
  STEP 1  →  Player subscribes via Stripe
               💳 Monthly subscription activated
               📧 Welcome email via Resend

  STEP 2  →  Player submits 5 golf scores each month
               ⛳ Score entry with automated validation
               🎫 Each valid score = lottery ticket entry

  STEP 3  →  Monthly lottery draw runs automatically
               🎰 Random + weighted algorithm executes
               🏆 Winners selected fairly & transparently

  STEP 4  →  Winners notified, charities funded
               📧 Winner email notification sent
               💚 % of subscription goes to charity
               🎉 Prizes distributed

  REPEAT  →  Cycle begins again next month 🔄
══════════════════════════════════════════════════════════════════
```

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=635BFF&center=true&vCenter=true&width=400&height=40&lines=🌟+KEY+FEATURES&repeat=false)

</div>

<table>
<tr>
<td width="50%">

### ⛳ Score Management
```diff
+ Monthly entry of 5 golf scores
+ Automated score validation rules
+ Score history tracking per player
+ Handicap-aware entry system
+ Submission deadline enforcement
```

### 🎰 Lottery Engine
```diff
+ Pure random draw algorithm
+ Weighted draw (more scores = better odds)
+ Admin-controlled draw execution
+ Transparent result publishing
+ Winner verification system
```

</td>
<td width="50%">

### 💚 Charity Integration
```diff
+ Direct % contribution per subscription
+ Multiple charity selection
+ Real-time donation tracking
+ Charity impact dashboard
+ Annual giving reports
```

### 🛡️ Admin Suite
```diff
+ Full draw management panel
+ Winner verification & announcement
+ Subscriber management
+ Analytics & reporting dashboard
+ Stripe webhook monitoring
```

</td>
</tr>
</table>

### 💳 Payment System (Stripe)
```
Subscriber Signs Up
      ↓
Stripe Checkout Session Created
      ↓
Payment Processed → Webhook Fired → Supabase Updated
      ↓                    ↓
Subscription Active    Email Sent via Resend
      ↓
Monthly Renewal → Auto-debit → Continue Cycle ♻️
```

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=3ECF8E&center=true&vCenter=true&width=400&height=40&lines=🛠️+TECH+STACK&repeat=false)

</div>

```
┌─────────────────────────────────────────────────────────────────┐
│           ⛳️  GOLF CHARITY PLATFORM — TECH STACK  🏆            │
├──────────────────┬──────────────────────────────────────────────┤
│  🖥️ FRAMEWORK    │  Next.js 14  (App Router + Server Actions)   │
│                  │  TypeScript  (End-to-end type safety)        │
├──────────────────┼──────────────────────────────────────────────┤
│  🗄️ DATABASE     │  Supabase PostgreSQL  (Primary DB)           │
│                  │  Supabase Auth  (User management)            │
│                  │  Supabase RLS  (Row Level Security)          │
│                  │  Supabase Storage  (Assets & files)          │
├──────────────────┼──────────────────────────────────────────────┤
│  💳 PAYMENTS     │  Stripe  (Subscription billing)              │
│                  │  Stripe Webhooks  (Event processing)         │
│                  │  Stripe Customer Portal  (Self-service)      │
├──────────────────┼──────────────────────────────────────────────┤
│  📧 EMAIL        │  Resend  (Transactional notifications)       │
│                  │  React Email  (Email templates)              │
├──────────────────┼──────────────────────────────────────────────┤
│  🎨 STYLING      │  Tailwind CSS  (Utility-first styling)       │
│                  │  Framer Motion  (Animations & transitions)   │
│                  │  Lucide React  (Icon library)                │
├──────────────────┼──────────────────────────────────────────────┤
│  🚀 DEPLOYMENT   │  Vercel  (Hosting + CI/CD pipeline)          │
└──────────────────┴──────────────────────────────────────────────┘
```

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=F0A500&center=true&vCenter=true&width=400&height=40&lines=🏗️+SYSTEM+ARCHITECTURE&repeat=false)

</div>

```
                     ┌─────────────────────┐
                     │   👤 SUBSCRIBER     │
                     └──────────┬──────────┘
                                │
               ┌────────────────▼─────────────────┐
               │      NEXT.JS 14 APP ROUTER        │
               │   (Server Components + Actions)   │
               └───┬───────────┬──────────┬────────┘
                   │           │          │
        ┌──────────▼──┐  ┌─────▼────┐ ┌──▼──────────┐
        │  SUPABASE   │  │  STRIPE  │ │   RESEND    │
        │             │  │          │ │             │
        │ PostgreSQL  │  │ Checkout │ │ Welcome     │
        │ Auth + RLS  │  │ Webhooks │ │ Win Notify  │
        │ Storage     │  │ Billing  │ │ Receipts    │
        └──────┬──────┘  └────┬─────┘ └─────────────┘
               │              │
               │    ┌─────────▼──────────┐
               │    │  WEBHOOK HANDLER   │
               │    │  /api/webhooks/    │
               │    │  stripe            │
               │    └─────────┬──────────┘
               │              │
               └──────────────▼
                    ┌──────────────────┐
                    │  🎰 LOTTERY      │
                    │  ENGINE          │
                    │  (Cron Job)      │
                    │  Random Draw     │
                    │  Weighted Draw   │
                    └──────────────────┘
```

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=4ADE80&center=true&vCenter=true&width=400&height=40&lines=⚙️+LOCAL+SETUP&repeat=false)

</div>

### Prerequisites

```bash
node --version    # 18+ required
npm --version     # 9+ recommended
```

---

### 🟢 Step 1 — Clone & Install

```bash
# Clone the repository
git clone <repo-url>
cd GolfCharity

# Install all dependencies
npm install
```

---

### 🟡 Step 2 — Environment Variables

Create a `.env.local` file in the root directory:

```env
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 🗄️  SUPABASE
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NEXT_PUBLIC_SUPABASE_URL=          # Dashboard → Settings → API
NEXT_PUBLIC_SUPABASE_ANON_KEY=     # Dashboard → Settings → API
SUPABASE_SERVICE_ROLE_KEY=         # Dashboard → Settings → API (Secret)

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 💳  STRIPE
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
STRIPE_SECRET_KEY=                 # Stripe → Developers → API Keys
STRIPE_WEBHOOK_SECRET=             # Stripe CLI or Dashboard Webhook

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 📧  RESEND
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RESEND_API_KEY=                    # Resend → API Keys

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# 🌐  APP
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

### 🟣 Step 3 — Database Seeding

```bash
# Initialize DB with test users and charities
npx ts-node scripts/seed.ts
```

---

### 🔵 Step 4 — Stripe Webhook (Local)

```bash
# Install Stripe CLI, then forward webhooks locally
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

---

### 🚀 Step 5 — Run Development Server

```bash
npm run dev
# → http://localhost:3000
```

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=635BFF&center=true&vCenter=true&width=400&height=40&lines=🔐+TEST+CREDENTIALS&repeat=false)

</div>

> ⚠️ **For development/evaluation only. Never use in production.**

| Role | Email | Password | Access |
|------|-------|----------|--------|
| 👑 **Admin** | `admin@test.com` | `Admin1234!` | Full dashboard + draw management |
| 🏌️ **Subscriber 1** | `user1@test.com` | `User1234!` | Score entry + lottery |
| 🏌️ **Subscriber 2** | `user2@test.com` | `User1234!` | Score entry + lottery |

### 💳 Stripe Test Cards

```
✅ Success Payment   →  4242 4242 4242 4242
❌ Payment Declined  →  4000 0000 0000 0002
🔐 3D Secure Auth    →  4000 0025 0000 3155

Expiry: Any future date  |  CVV: Any 3 digits  |  ZIP: Any 5 digits
```

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=4ADE80&center=true&vCenter=true&width=400&height=40&lines=🚢+DEPLOYMENT&repeat=false)

</div>

### Deploy to Vercel

```bash
# Step 1 — Connect repo to Vercel
# Go to vercel.com → New Project → Import GitHub repo

# Step 2 — Add all env variables in Vercel dashboard
# Settings → Environment Variables → add all from .env.local

# Step 3 — Deploy
vercel deploy --prod
```

### ⚡ Stripe Webhook (Production)

```
1. Go to Stripe Dashboard → Developers → Webhooks
2. Click "Add Endpoint"
3. URL: https://[your-vercel-domain]/api/webhooks/stripe
4. Select these events:
   ✅ checkout.session.completed
   ✅ customer.subscription.updated
   ✅ customer.subscription.deleted
5. Copy the Signing Secret → Add as STRIPE_WEBHOOK_SECRET in Vercel
```

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=F0A500&center=true&vCenter=true&width=400&height=40&lines=📡+API+ROUTES&repeat=false)

</div>

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| `POST` | `/api/webhooks/stripe` | Stripe event handler | Webhook Secret |
| `POST` | `/api/scores/submit` | Submit monthly golf scores | Subscriber |
| `GET` | `/api/scores/history` | Fetch player score history | Subscriber |
| `POST` | `/api/draw/execute` | Run monthly lottery draw | Admin only |
| `GET` | `/api/draw/results` | Fetch draw results | Public |
| `GET` | `/api/charities` | List all charities | Public |
| `GET` | `/api/admin/analytics` | Platform analytics | Admin only |

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=3ECF8E&center=true&vCenter=true&width=400&height=40&lines=📁+PROJECT+STRUCTURE&repeat=false)

</div>

```
📦 GolfCharity/
│
├── 🌐 app/                          # Next.js App Router
│   ├── (auth)/                      # Auth pages (login, signup)
│   ├── (dashboard)/                 # Subscriber dashboard
│   │   ├── scores/                  # Score entry & history
│   │   ├── draws/                   # Lottery results
│   │   └── profile/                 # Subscription management
│   ├── admin/                       # Admin panel (protected)
│   │   ├── draws/                   # Draw management
│   │   ├── subscribers/             # User management
│   │   └── analytics/               # Platform stats
│   └── api/                         # API route handlers
│       ├── webhooks/stripe/         # Stripe webhook
│       ├── scores/                  # Score endpoints
│       └── draw/                    # Lottery endpoints
│
├── 🧩 components/                   # Reusable UI components
│   ├── ui/                          # Base components
│   ├── dashboard/                   # Dashboard widgets
│   └── admin/                       # Admin components
│
├── 📚 lib/                          # Core utilities
│   ├── supabase/                    # DB client & queries
│   ├── stripe/                      # Payment helpers
│   ├── lottery/                     # Draw algorithms
│   └── email/                       # Resend templates
│
├── 🗄️ scripts/
│   └── seed.ts                      # Database seeder
│
└── 📄 .env.local                    # Environment config
```

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=635BFF&center=true&vCenter=true&width=400&height=40&lines=🗺️+ROADMAP&repeat=false)

</div>

```
PHASE 1 — CORE PLATFORM       ████████████  100%  ✅
  ✅ Stripe Subscription Billing
  ✅ Supabase Auth + RLS Security
  ✅ Monthly Score Submission (5 scores)
  ✅ Random & Weighted Lottery Engine
  ✅ Admin Draw Management Panel
  ✅ Charity Contribution System
  ✅ Resend Email Notifications
  ✅ Vercel Deployment

PHASE 2 — ENHANCEMENTS        █████░░░░░░░   40%  🔄
  ✅ Stripe Customer Portal (self-service)
  🔄 Leaderboard & Rankings
  🔄 Score verification system
  🔲 PDF Winner Certificates
  🔲 Mobile-responsive PWA

PHASE 3 — ADVANCED            ░░░░░░░░░░░░    0%  📋
  🔲 Multiple subscription tiers
  🔲 Live draw streaming (WebSockets)
  🔲 Charity selection by subscribers
  🔲 Annual giving impact reports
  🔲 Referral & rewards program
```

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=4ADE80&center=true&vCenter=true&width=400&height=40&lines=📝+DEVELOPER+NOTES&repeat=false)

</div>

```diff
+ WEBHOOKS     → Always start Stripe CLI locally before testing payments
+ RLS          → Supabase Row Level Security enabled on all tables
+ SEED DATA    → Run seed.ts to get test users, charities & scores
+ DRAW ENGINE  → Located in lib/lottery/ — two algorithms available
+ ADMIN ROUTE  → /admin/* is protected — only admin@test.com can access
! STRIPE KEYS  → Never commit .env.local to GitHub
! SERVICE KEY  → SUPABASE_SERVICE_ROLE_KEY bypasses RLS — handle carefully
```

---

<div align="center">

![Section](https://readme-typing-svg.herokuapp.com?font=Share+Tech+Mono&size=20&pause=999999&color=F0A500&center=true&vCenter=true&width=400&height=40&lines=👨‍💻+AUTHOR&repeat=false)

**Ravi Kumar Keshari**
*CS & Data Analytics @ IIT Patna (2024–2028)*

[![Portfolio](https://img.shields.io/badge/🌐_Portfolio-Visit-4ADE80?style=for-the-badge&labelColor=0d1117)](https://www.ravimedical.in/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin&labelColor=0d1117)](https://linkedin.com/in/ravi-kumar-keshari-a37828347)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-white?style=for-the-badge&logo=github&labelColor=0d1117)](https://github.com/ravi-c029)
[![Gmail](https://img.shields.io/badge/Email-Contact-D14836?style=for-the-badge&logo=gmail&labelColor=0d1117)](mailto:ravi.keshari029@gmail.com)

<br/>

---

[![Visitor Count](https://visitcount.itsvg.in/api?id=ravi-c029-golf&label=Repo%20Views&color=6&icon=5&pretty=true)](https://visitcount.itsvg.in)

⭐ **If this project impressed you — star the repo!** ⭐

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,12,19,20,30&height=100&section=footer" width="100%"/>

</div>
