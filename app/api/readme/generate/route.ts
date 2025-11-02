import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { fetchRepoData } from '@/lib/github'
import { generateREADME } from '@/lib/openai'
import { checkUsageLimit, incrementUsage } from '@/lib/usage'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    // 1. Check authentication
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 2. Get user from database
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { subscription: true },
    })

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    // 3. Parse request body
    const { repoUrl } = await req.json()
    if (!repoUrl) {
      return NextResponse.json({ error: 'Repository URL required' }, { status: 400 })
    }

    // 4. Check usage limits
    const usageCheck = await checkUsageLimit(user.id, 'readme')
    if (!usageCheck.allowed) {
      return NextResponse.json(
        {
          error: 'Usage limit exceeded',
          current: usageCheck.current,
          limit: usageCheck.limit,
        },
        { status: 403 }
      )
    }

    // 5. Fetch GitHub repo data
    const repoData = await fetchRepoData(repoUrl)

    // 6. Generate README with OpenAI
    const readmeContent = await generateREADME(repoData)

    // 7. Increment usage
    await incrementUsage(user.id, 'readme')

    // 8. Save to history (optional)
    await prisma.readmeHistory.create({
      data: {
        userId: user.id,
        repoUrl,
        repoName: repoData.name,
        readmeContent,
      },
    })

    // 9. Return generated README
    return NextResponse.json({
      readme: readmeContent,
      repoData: {
        name: repoData.name,
        owner: repoData.owner,
        description: repoData.description,
      },
      usage: {
        current: usageCheck.current + 1,
        limit: usageCheck.limit,
      },
    })
  } catch (error: any) {
    console.error('README generation error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate README' },
      { status: 500 }
    )
  }
}

