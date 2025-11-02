# GitMicro - AI-Powered README Generator

Generate professional READMEs for your GitHub repositories with AI.

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **State Management**: Zustand
- **Database**: Prisma + PostgreSQL (Neon)
- **Authentication**: NextAuth.js
- **AI**: OpenAI API
- **Payments**: Stripe

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database (Neon recommended)
- OpenAI API key
- GitHub OAuth App credentials
- Stripe account (for payments)

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Fill in your `.env` file with:
- `DATABASE_URL`: Your Neon PostgreSQL connection string
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
- `GITHUB_CLIENT_ID` & `GITHUB_CLIENT_SECRET`: From GitHub OAuth App
- `OPENAI_API_KEY`: From OpenAI
- Stripe keys (for production)

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
/app
  /api          # API routes
  /generate     # README generator page
  /dashboard    # User dashboard
/components    # React components
/lib           # Utilities (Prisma, stores)
/prisma        # Database schema
```

## Features

- 🚀 AI-powered README generation
- 📊 GitHub repository analysis
- 💎 Beautiful liquid glass UI
- 📝 README history
- 💳 Subscription management
- 🆓 Free tier (3 READMEs/month)

## License

MIT

