# Golf Charity Subscription Platform ⛳️🏆

A premium full-stack lottery and competition platform where golf scores fund charities and subscribers win big.

## 🚀 Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Database**: Supabase (Auth, DB, RLS, Storage)
- **Payments**: Stripe (Subscriptions, Webhooks)
- **Email**: Resend (Transactional notifications)
- **Styling**: Tailwind CSS + Framer Motion
- **Icons**: Lucide React

## 🛠 Local Setup

1. **Clone & Install**
   ```bash
   git clone <repo-url>
   cd GolfCharity
   npm install
   ```

2. **Environment Variables**
   Create a `.env.local` file with the following:
   | Variable | Description | Source |
   |----------|-------------|--------|
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase API URL | Dashboard -> Settings -> API |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Anon Key | Dashboard -> Settings -> API |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase Service Role (Secret) | Dashboard -> Settings -> API |
   | `STRIPE_SECRET_KEY` | Stripe Secret Key | Stripe -> Developers -> API Keys |
   | `STRIPE_WEBHOOK_SECRET` | Stripe Webhook Sign-in Secret | Stripe CLI or Dashboard |
   | `RESEND_API_KEY` | Resend API Key | Resend -> API Keys |
   | `NEXT_PUBLIC_APP_URL` | Application URL (http://localhost:3000) | Local |

3. **Database Seeding**
   Initialize your database with test users and charities:
   ```bash
   npx ts-node scripts/seed.ts
   ```

4. **Run Development**
   ```bash
   npm run dev
   ```

## 🔐 Test Credentials
| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@test.com | Admin1234! |
| **Subscriber 1** | user1@test.com | User1234! |
| **Subscriber 2** | user2@test.com | User1234! |

## 🚢 Deployment (Vercel)

1. Connect your GitHub repository to Vercel.
2. Add all environment variables from `.env.local` to the Vercel project settings.
3. **Stripe Webhook**: Add a new Webhook endpoint in the Stripe Dashboard pointing to:
   `https://[your-vercel-domain]/api/webhooks/stripe`
   Select events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`.
4. Run the build:
   ```bash
   vercel deploy --prod
   ```

## 🏌️‍♂️ Key Features
- **Score Management**: Monthly entry of 5 golf scores with automated validation.
- **Lottery Engine**: Random and weighted draw algorithms for fair winning distribution.
- **Charity Ties**: Direct contribution percentage to selected charities.
- **Admin Suite**: Comprehensive draw management, winner verification, and analytics.
