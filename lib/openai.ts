import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
})

interface RepoData {
  name: string
  description: string
  owner: string
  language: string
  stars: number
  forks: number
  topics: string[]
  packageJson: any
  files: string[]
}

export async function generateREADME(repoData: RepoData): Promise<string> {
  const systemPrompt = `You are an expert technical writer specializing in creating professional README.md files for GitHub repositories. 

Your READMEs should include:
1. Project title and brief description
2. Features list
3. Installation instructions
4. Usage examples with code snippets
5. Technology stack
6. Contributing guidelines
7. License information
8. Author/contact info

Make the README professional, clear, and comprehensive. Use proper markdown formatting with badges, emojis, and structured sections.`

  const userPrompt = `Generate a professional README.md for this GitHub repository:

Repository: ${repoData.owner}/${repoData.name}
Description: ${repoData.description || 'No description'}
Language: ${repoData.language || 'Unknown'}
Stars: ${repoData.stars}
Topics: ${repoData.topics.join(', ') || 'None'}

${repoData.packageJson ? `Package.json dependencies: ${JSON.stringify(Object.keys(repoData.packageJson.dependencies || {}))}` : ''}
${repoData.packageJson ? `Package.json scripts: ${JSON.stringify(repoData.packageJson.scripts || {})}` : ''}

Key files in repository:
${repoData.files.map((f) => `- ${f}`).join('\n')}

Generate a complete, production-ready README.md file.`

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    })

    const content = completion.choices[0]?.message?.content
    if (!content) {
      throw new Error('No content generated')
    }

    // Add attribution badge
    const attributionBadge = '\n\n---\n\n<p align="center">\n  <a href="https://gitmicro.com">\n    <img src="https://img.shields.io/badge/README%20generated%20with-GitMicro-blue?style=for-the-badge" alt="Generated with GitMicro" />\n  </a>\n</p>'

    return content + attributionBadge
  } catch (error: any) {
    throw new Error(`OpenAI API error: ${error.message}`)
  }
}

export async function generateRepoSummary(repoData: RepoData): Promise<string> {
  const prompt = `Provide a concise 2-3 sentence summary of this GitHub repository:

Repository: ${repoData.owner}/${repoData.name}
Description: ${repoData.description || 'No description'}
Language: ${repoData.language || 'Unknown'}
Topics: ${repoData.topics.join(', ') || 'None'}

${repoData.packageJson ? `Main dependencies: ${Object.keys(repoData.packageJson.dependencies || {}).slice(0, 10).join(', ')}` : ''}

Summary should explain what the project does and its main purpose.`

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 200,
    })

    return completion.choices[0]?.message?.content || 'No summary generated'
  } catch (error: any) {
    throw new Error(`OpenAI API error: ${error.message}`)
  }
}

