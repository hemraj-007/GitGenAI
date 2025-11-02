import { Octokit } from 'octokit'

export async function fetchRepoData(repoUrl: string) {
  // Parse GitHub URL: https://github.com/owner/repo
  const match = repoUrl.match(/github\.com\/([^\/]+)\/([^\/]+)/)
  if (!match) {
    throw new Error('Invalid GitHub URL')
  }

  const [, owner, repo] = match
  const repoName = repo.replace(/\.git$/, '')

  // Initialize Octokit (public repos don't need auth, but GitHub may rate limit)
  const octokit = new Octokit({
    auth: process.env.GITHUB_TOKEN, // Optional: add GITHUB_TOKEN to .env for higher rate limits
  })

  try {
    // Fetch repo details
    const { data: repoData } = await octokit.rest.repos.get({
      owner,
      repo: repoName,
    })

    // Fetch repository contents (top-level files)
    const { data: contents } = await octokit.rest.repos.getContent({
      owner,
      repo: repoName,
      path: '',
    })

    // Fetch package.json if it exists (for dependencies, scripts, etc.)
    let packageJson = null
    try {
      const { data: pkg } = await octokit.rest.repos.getContent({
        owner,
        repo: repoName,
        path: 'package.json',
      })
      if ('content' in pkg) {
        packageJson = JSON.parse(
          Buffer.from(pkg.content, 'base64').toString()
        )
      }
    } catch {
      // package.json doesn't exist, that's okay
    }

    // Get file tree structure (limited to avoid huge repos)
    const files: string[] = []
    if (Array.isArray(contents)) {
      contents.slice(0, 50).forEach((item) => {
        if ('type' in item && item.type === 'file') {
          files.push(item.path)
        }
      })
    }

    return {
      name: repoData.name,
      description: repoData.description || '',
      owner: repoData.owner.login,
      language: repoData.language || '',
      stars: repoData.stargazers_count,
      forks: repoData.forks_count,
      topics: repoData.topics || [],
      createdAt: repoData.created_at,
      updatedAt: repoData.updated_at,
      defaultBranch: repoData.default_branch,
      packageJson,
      files: files.slice(0, 20), // Limit files to avoid token overflow
    }
  } catch (error: any) {
    if (error.status === 404) {
      throw new Error('Repository not found or is private')
    }
    throw new Error(`Failed to fetch repository: ${error.message}`)
  }
}

