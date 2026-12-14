# Kalapkaar-Productions
Website for Kalapkaar Productions

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy this Next.js app is with [Vercel](https://vercel.com):

1. Push your code to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the `Kalapkaar-Productions` repository.
3. Vercel auto-detects Next.js — no build configuration needed.
4. Add the environment variables below in **Project Settings → Environment Variables**, then deploy.

### Environment Variables

| Variable | Description |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string (e.g. MongoDB Atlas) |
| `NEXTAUTH_SECRET` | Random secret for NextAuth (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Production URL — Vercel sets this automatically |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth credentials |
| `GITHUB_ID` / `GITHUB_SECRET` | GitHub OAuth credentials |
| `ADMIN_PASSWORD` | Password for the admin login at `/addvacancies` |

After deploying, update the OAuth redirect URIs in Google Cloud Console and your GitHub OAuth app to include `https://<your-domain>/api/auth/callback/google` and `https://<your-domain>/api/auth/callback/github`.

### Self-hosting alternative

This app also runs on any Node.js host (Render, Railway, VPS):

```bash
npm ci
npm run build
npm start
```
