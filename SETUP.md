# GitMicro Setup Guide

Complete setup instructions for GitMicro - AI-Powered README Generator.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Fill in the following variables:

#### Database (Neon Postgres)
1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project
3. Copy the connection string and add to `.env`:
```env
DATABASE_URL="postgresql://user:password@host.neon.tech/dbname?sslmode=require"
```

#### NextAuth
Generate a secret key:
```bash
openssl rand -base64 32
```

Add to `.env`:
```env
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-generated-secret-here"
```

#### GitHub OAuth
1. Go to [GitHub Settings > Developer settings > OAuth Apps](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in:
   - **Application name**: GitMicro
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Copy Client ID and Client Secret to `.env`:
```env
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"
```

#### OpenAI API
1. Go to [platform.openai.com](https://platform.openai.com)
2. Create an account and add billing
3. Go to API Keys and create a new key
4. Add to `.env`:
```env
OPENAI_API_KEY="sk-your-openai-api-key"
```

**Note**: You can start with GPT-4o-mini which is very cost-effective (~$0.15 per 1M input tokens, ~$0.60 per 1M output tokens).

#### Optional: GitHub Token (for higher rate limits)
```env
GITHUB_TOKEN="your-github-personal-access-token"
```

### 3. Set Up Database

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

## 📁 Project Structure

```
/app
  /api              # Next.js API routes
    /auth           # NextAuth authentication
    /readme         # README generation endpoints
    /user           # User/usage endpoints
  /generate         # README generator page
  /dashboard        # User dashboard
/components         # React components
/lib                # Utilities
  prisma.ts        # Prisma client
  github.ts        # GitHub API wrapper
  openai.ts        # OpenAI integration
  usage.ts         # Usage tracking
/store             # Zustand state management
/prisma            # Database schema
```

## 🧪 Testing the App

1. **Sign In**: Click "Sign In with GitHub" on the homepage
2. **Generate README**: 
   - Go to `/generate`
   - Paste a GitHub repo URL (e.g., `https://github.com/vercel/next.js`)
   - Click "Generate"
   - Wait for AI to analyze and generate README
3. **View Dashboard**: Check your usage at `/dashboard`

## 💳 Setting Up Stripe (For Pro Tier)

1. Create account at [stripe.com](https://stripe.com)
2. Get API keys from Dashboard
3. Add to `.env`:
```env
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
```
4. Set up webhook endpoint (when ready):
   - URL: `https://yourdomain.com/api/webhooks/stripe`
   - Events: `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`

## 🚢 Deployment (Vercel)

1. Push code to GitHub
2. Connect GitHub repo to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy! 🎉

**Important**: 
- Update `NEXTAUTH_URL` to your production URL
- Update GitHub OAuth callback URL to production URL
- Set up Neon database (production connection string)

## 🐛 Troubleshooting

### Database Connection Issues
- Verify `DATABASE_URL` is correct
- Check Neon dashboard for connection status
- Ensure database is not sleeping (Neon free tier auto-sleeps)

### GitHub OAuth Not Working
- Verify callback URL matches exactly
- Check `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` are correct
- Ensure `NEXTAUTH_URL` is set correctly

### OpenAI API Errors
- Check API key is valid
- Verify billing is set up on OpenAI account
- Check rate limits (free tier has limits)

### Prisma Issues
- Run `npm run db:generate` after schema changes
- Run `npm run db:push` to sync schema
- Use `npm run db:studio` to view database

## 📚 Next Steps

- [ ] Implement Stripe subscription flow
- [ ] Add private repo support (requires GitHub OAuth token storage)
- [ ] Create custom README templates
- [ ] Add README history page
- [ ] Implement API access for Pro users
- [ ] Add more AI prompts/options

## 🆘 Need Help?

- Check the [README.md](./README.md) for more info
- Review Next.js docs: [nextjs.org](https://nextjs.org)
- Prisma docs: [prisma.io/docs](https://prisma.io/docs)
- OpenAI API docs: [platform.openai.com/docs](https://platform.openai.com/docs)

