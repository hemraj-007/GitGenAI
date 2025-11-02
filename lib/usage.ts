import { prisma } from './prisma'

export async function checkUsageLimit(
  userId: string,
  type: 'readme' | 'summary'
): Promise<{ allowed: boolean; current: number; limit: number }> {
  // Get user subscription
  const subscription = await prisma.subscription.findUnique({
    where: { userId },
  })

  const plan = subscription?.plan || 'free'
  const limits = {
    free: { readme: 3, summary: 3 },
    pro: { readme: Infinity, summary: Infinity },
  }

  const limit = limits[plan][type]

  if (limit === Infinity) {
    return { allowed: true, current: 0, limit: Infinity }
  }

  // Get current month usage
  const now = new Date()
  const currentMonth = now.getMonth() + 1
  const currentYear = now.getFullYear()

  const usage = await prisma.usage.findUnique({
    where: {
      userId_type_month_year: {
        userId,
        type,
        month: currentMonth,
        year: currentYear,
      },
    },
  })

  const current = usage?.count || 0

  return {
    allowed: current < limit,
    current,
    limit,
  }
}

export async function incrementUsage(
  userId: string,
  type: 'readme' | 'summary'
): Promise<void> {
  const now = new Date()
  const currentMonth = now.getMonth() + 1
  const currentYear = now.getFullYear()

  await prisma.usage.upsert({
    where: {
      userId_type_month_year: {
        userId,
        type,
        month: currentMonth,
        year: currentYear,
      },
    },
    update: {
      count: {
        increment: 1,
      },
    },
    create: {
      userId,
      type,
      month: currentMonth,
      year: currentYear,
      count: 1,
    },
  })
}

