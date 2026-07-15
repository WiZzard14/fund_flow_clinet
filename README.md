# FundFlow Client

FundFlow is a responsive crowdfunding platform for Supporters, Creators, and Admins.

## Demo access

- Admin username: `admin@example.com`
- Admin password: `Admin123!` (replace before deployment)
- Live site URL: `https://YOUR-FUNDFLOW-SITE.vercel.app`

## Main features

- Animated three-slide crowdfunding homepage
- Top six funded campaigns
- Testimonial slider with user photos
- Firebase email/password registration and login
- Google sign-in
- Supporter and Creator role selection
- Persistent private routes after browser reload
- Role-based responsive dashboards
- Campaign discovery, search, categories, and sorting
- Campaign contribution and status tracking
- Stripe credit packages and payment history
- Creator campaigns, contribution review, and withdrawals
- Admin user, campaign, payout, and report management
- Floating database-backed notification centre
- imgBB profile and campaign image uploads

## Run locally

```bash
cp .env.example .env
npm install
npm run dev
```

The API URL is configured through `VITE_API_URL`. Update `VITE_CLIENT_REPO_URL` so the “Join as Developer” button opens your submitted GitHub repository.
