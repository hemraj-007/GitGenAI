# 🗄️ Database Setup Guide

Follow these commands in order to set up your Prisma database.

## Prerequisites
- ✅ Neon database created
- ✅ `DATABASE_URL` added to `.env` file

## Commands to Run

### Step 1: Generate Prisma Client
```bash
npm run db:generate
```

**What this does:** Reads your `prisma/schema.prisma` and generates TypeScript types for your database models.

**Expected output:** Creates `node_modules/.prisma/client/` with auto-generated types.

---

### Step 2: Push Schema to Database
```bash
npm run db:push
```

**What this does:** Creates all tables in your Neon database based on your schema.

**Expected output:** 
```
✔ Generated Prisma Client
✔ Schema pushed to database
```

This creates these tables:
- `User` - User accounts (NextAuth)
- `Account` - OAuth provider accounts
- `Session` - User sessions
- `VerificationToken` - Email verification tokens
- `Subscription` - User subscriptions
- `Usage` - Monthly usage tracking
- `ReadmeHistory` - Generated README storage

---

### Step 3: Verify Database (Optional)
```bash
npm run db:studio
```

**What this does:** Opens Prisma Studio in your browser (usually `http://localhost:5555`)

**Use this to:**
- View your database tables
- See real-time data
- Manually insert/edit records
- Verify tables were created correctly

**To quit:** Press `Ctrl+C` in terminal

---

## Quick All-in-One Command

Run everything at once:
```bash
npm run db:generate && npm run db:push
```

---

## Troubleshooting

### Error: "Can't reach database server"
- Check your `DATABASE_URL` in `.env`
- Verify Neon project is active (it might be sleeping)
- Wait 10-30 seconds and try again

### Error: "Authentication failed"
- Double-check username/password in connection string
- Regenerate connection string from Neon dashboard

### Error: "Schema is empty"
- Make sure `prisma/schema.prisma` file exists
- Check for syntax errors in the schema file

### Tables already exist
If you run `db:push` multiple times, it's safe - Prisma will update existing tables or skip if already correct.

---

## Alternative: Using Prisma Migrate (Advanced)

If you prefer migrations over `db:push`:

```bash
# Create migration
npx prisma migrate dev --name init

# Apply migrations in production
npx prisma migrate deploy
```

**Note:** `db:push` is simpler for development. Use `migrate` for production deployments with version control.

---

## What Happens After Setup

Once database is ready, you can:

1. **Start the dev server:**
   ```bash
   npm run dev
   ```

2. **Sign in with GitHub** - Creates your first `User` record automatically

3. **Generate READMEs** - Starts tracking usage in `Usage` and `ReadmeHistory` tables

---

## Verify Setup

Check your database has tables:
```bash
npm run db:studio
```

Look for tables in the left sidebar:
- ✅ User
- ✅ Account  
- ✅ Session
- ✅ Subscription
- ✅ Usage
- ✅ ReadmeHistory

If you see all tables → Database is ready! 🎉

