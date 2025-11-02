import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'
import { checkUsageLimit } from '@/lib/usage'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        subscription: true,
      },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const subscription = user.subscription
    const plan = subscription?.plan || 'free'

    const readmeUsage = await checkUsageLimit(user.id, 'readme')
    const summaryUsage = await checkUsageLimit(user.id, 'summary')

    return NextResponse.json({
      plan,
      usage: {
        readme: {
          current: readmeUsage.current,
          limit: readmeUsage.limit,
        },
        summary: {
          current: summaryUsage.current,
          limit: summaryUsage.limit,
        },
      },
      subscription: subscription
        ? {
            status: subscription.status,
            currentPeriodEnd: subscription.currentPeriodEnd,
          }
        : null,
    })
  } catch (error: any) {
    console.error('Usage fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch usage' },
      { status: 500 }
    )
  }
}

