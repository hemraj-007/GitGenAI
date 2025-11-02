# 🔐 Environment Variables Setup Guide

Complete step-by-step guide to get all your environment variables configured.

## Quick Start

1. Copy the example file:
   ```bash
   cp env.example .env
   ```

2. Follow the sections below to fill in each variable

---

## 1. 📊 Database (Neon PostgreSQL)

### Step 1: Create Neon Account
1. Go to [neon.tech](https://neon.tech)
2. Sign up with GitHub (easiest)
3. Create a new project

### Step 2: Get Connection String
1. In your Neon dashboard, click on your project
2. Look for **Connection String** or **Connection Details**
3. Copy the **PostgreSQL connection string**
   - It looks like: `postgresql://user:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require`
4. Paste it into `.env` as `DATABASE_URL`

**Example:**
```env
DATABASE_URL="postgresql://neondb_owner:AbCdEf123456@ep-cool-name-123456.us-east-2.aws.neon.tech/neondb?sslmode=require"
```

**Note:** Neon's free tier includes:
- 3 GB storage
- Auto-suspend after 5 minutes of inactivity (auto-wakes on request)

---

## 2. 🔑 NextAuth.js Configuration

### Generate Secret Key
Run this command in your terminal:
```bash
openssl rand -base64 32
```

Copy the output and add to `.env`:
```env
NEXTAUTH_SECRET="the-generated-string-here"
```

### Set NextAuth URL
- **Local development:** `http://localhost:3000`
- **Production:** Your actual domain (e.g., `https://gitmicro.vercel.app`)

```env
NEXTAUTH_URL="http://localhost:3000"
```

---

## 3. 🐙 GitHub OAuth App

### Step 1: Create OAuth App
1. Go to [GitHub Settings > Developer settings > OAuth Apps](https://github.com/settings/developers)
2. Click **"New OAuth App"**
3. Fill in:
   - **Application name:** `GitMicro` (or any name)
   - **Homepage URL:** `http://localhost:3000`
   - **Authorization callback URL:** `http://localhost:3000/api/auth/callback/github`
4. Click **"Register application"**

### Step 2: Get Credentials
1. You'll see **Client ID** - copy this
2. Click **"Generate a new client secret"** - copy the secret (⚠️ only shown once!)

Add to `.env`:
```env
GITHUB_CLIENT_ID="Iv1.8a61f9b7a8b1c2d3"
GITHUB_CLIENT_SECRET="a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"
```

### Optional: GitHub Personal Access Token
For higher API rate limits (5000 requests/hour vs 60/hour):
1. Go to [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
2. Click **"Generate new token (classic)"**
3. Give it a name like "GitMicro API"
4. Select scope: **`public_repo`** (for public repos)
5. Click **"Generate token"** and copy it
6. Add to `.env`:
```env
GITHUB_TOKEN="ghp_your_token_here"
```

---

## 4. 🤖 OpenAI API Key

### Step 1: Create OpenAI Account
1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up (can use Google account)
3. **Important:** Add a payment method (required even for testing)

### Step 2: Get API Key
1. Go to [API Keys](https://platform.openai.com/api-keys)
2. Click **"Create new secret key"**
3. Give it a name: "GitMicro"
4. Copy the key (⚠️ only shown once!)
5. Add to `.env`:
```env
OPENAI_API_KEY="sk-proj-AbCdEf123456..."
```

### Cost Estimates
- **GPT-4o-mini** (recommended): 
  - Input: ~$0.15 per 1M tokens
  - Output: ~$0.60 per 1M tokens
  - One README generation: ~$0.001-0.005
- **GPT-4**: Much more expensive (not recommended for MVP)

**Free tier users:** With 3 READMEs/month, cost per user is ~$0.003-0.015/month

### Step 3: Set Usage Limits (Optional but Recommended)
1. Go to [Usage Limits](https://platform.openai.com/account/billing/limits)
2. Set a hard limit (e.g., $10/month) to prevent surprises

---

## 5. 💳 Stripe (Optional - Only if adding Pro tier)

### Step 1: Create Stripe Account
1. Go to [stripe.com](https://stripe.com)
2. Sign up (use test mode for development)

### Step 2: Get API Keys
1. Go to [API Keys](https://dashboard.stripe.com/test/apikeys)
2. You'll see:
   - **Publishable key** (starts with `pk_test_`)
   - **Secret key** (starts with `sk_test_`)

Add to `.env`:
```env
STRIPE_SECRET_KEY="sk_test_51AbCdEf..."
STRIPE_PUBLISHABLE_KEY="pk_test_51AbCdEf..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_51AbCdEf..."  # Same as above
```

**Note:** For production, use live keys (starts with `sk_live_` and `pk_live_`)

---

## ✅ Verification Checklist

After setting up all variables:

- [ ] `DATABASE_URL` - Neon connection string
- [ ] `NEXTAUTH_SECRET` - Generated with openssl
- [ ] `NEXTAUTH_URL` - Set to localhost for dev
- [ ] `GITHUB_CLIENT_ID` - From GitHub OAuth app
- [ ] `GITHUB_CLIENT_SECRET` - From GitHub OAuth app
- [ ] `OPENAI_API_KEY` - From OpenAI dashboard
- [ ] Optional: `GITHUB_TOKEN` - For higher rate limits
- [ ] Optional: Stripe keys - Only if implementing payments

---

## 🧪 Test Your Setup

1. **Database:**
   ```bash
   npm run db:generate
   npm run db:push
   ```
   Should complete without errors.

2. **Start dev server:**
   ```bash
   npm run dev
   ```
   Should start on http://localhost:3000

3. **Test GitHub OAuth:**
   - Click "Sign In with GitHub"
   - Should redirect to GitHub and back

4. **Test README Generation:**
   - Sign in
   - Try generating a README for a public repo
   - Should work if all env vars are correct

---

## 🔒 Security Best Practices

1. **Never commit `.env` to Git** (already in `.gitignore`)
2. **Use different keys for dev/production**
3. **Rotate secrets regularly**
4. **Use environment variables in Vercel** (not hardcoded)
5. **Set OpenAI usage limits** to prevent unexpected charges

---

## 🚨 Troubleshooting

### Database Connection Error
- Verify `DATABASE_URL` is correct (no extra quotes)
- Check Neon dashboard to ensure project is active
- Wait a few seconds - Neon may be waking from sleep

### GitHub OAuth Not Working
- Verify callback URL matches exactly: `http://localhost:3000/api/auth/callback/github`
- Check `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` are correct
- Ensure `NEXTAUTH_URL` matches your dev URL

### OpenAI API Errors
- Verify API key is correct
- Check billing is set up on OpenAI account
- Check usage limits/quotas
- Try a simple test request in OpenAI playground

### TypeScript Errors About Env Vars
- Restart your TypeScript server/IDE
- Ensure `.env` file is in root directory
- Check for typos in variable names

---

## 📝 Final `.env` Example

Here's what your complete `.env` should look like:

```env
DATABASE_URL="postgresql://user:pass@ep-xxx.neon.tech/db?sslmode=require"
NEXTAUTH_SECRET="abc123xyz..."
NEXTAUTH_URL="http://localhost:3000"
GITHUB_CLIENT_ID="Iv1.8a61f9b7a8b1c2d3"
GITHUB_CLIENT_SECRET="a1b2c3d4e5f6..."
GITHUB_TOKEN="ghp_optional_token"
OPENAI_API_KEY="sk-proj-AbCdEf..."
STRIPE_SECRET_KEY="sk_test_optional"
STRIPE_PUBLISHABLE_KEY="pk_test_optional"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_optional"
```

---

## 🎉 You're Ready!

Once all environment variables are set, you can:
1. Initialize database: `npm run db:generate && npm run db:push`
2. Start dev server: `npm run dev`
3. Test the app!

Need help? Check the main [SETUP.md](./SETUP.md) file.

