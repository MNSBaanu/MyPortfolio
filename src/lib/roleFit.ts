import { experience, featuredProjectTitles, projects } from '../data/portfolio'
import { hasTerm, normalize, techTerms } from './portfolioAssistant'
import { usesTech } from './tech'

const aliases: Record<string, string[]> = {
  React: ['react.js', 'reactjs'],
  'Node.js': ['node', 'nodejs'],
  'Next.js': ['nextjs'],
  '.NET': ['.net core', 'dotnet', 'asp.net'],
  'C#': ['c sharp', 'csharp'],
  PostgreSQL: ['postgres'],
  'SQL Server': ['mssql', 'ms sql', 'microsoft sql server'],
  JavaScript: ['es6'],
  'Tailwind CSS': ['tailwind'],
  MongoDB: ['mongo'],
  'React Native': ['react-native'],
}

const otherTech = [
  'Angular', 'Vue', 'Svelte', 'Redux', 'GraphQL', 'Java', 'Spring Boot', 'Kotlin', 'SwiftUI', 'Flutter', 'Dart',
  'Python', 'Django', 'Flask', 'FastAPI', 'Golang', 'Rust', 'Ruby', 'Rails', 'PHP', 'Laravel', 'Scala', 'C++',
  'Kubernetes', 'Terraform', 'Ansible', 'Jenkins', 'Azure', 'GCP', 'Google Cloud', 'Kafka', 'RabbitMQ', 'Redis',
  'Elasticsearch', 'Oracle', 'DynamoDB', 'Cassandra', 'Jest', 'Cypress', 'Playwright', 'Selenium', 'Storybook',
  'Webpack', 'Figma', 'Power BI', 'Salesforce', 'TensorFlow', 'PyTorch', 'Pandas', 'Apache Spark', 'Hadoop',
]

const has = (text: string, term: string) => [term, ...(aliases[term] ?? [])].some((name) => hasTerm(text, normalize(name)))

const projectsUsing = (term: string) => projects.filter((project) => usesTech(project.tech, term) || project.tech.some((tech) => normalize(tech) === normalize(term)))

export type RoleFit = {
  score: number
  matched: { term: string; atWork: boolean; projects: string[] }[]
  gaps: string[]
  topProjects: string[]
  roles: string[]
}

export function analyzeRole(jobDescription: string): RoleFit | null {
  const text = normalize(jobDescription)
  const known = techTerms.filter((term) => has(text, term))
  const matchedTerms = known.filter((term) => !known.some((other) => other !== term && normalize(other).includes(normalize(term))))
  const knownNames = new Set(techTerms.map(normalize))
  const gaps = otherTech.filter((term) => !knownNames.has(normalize(term)) && has(text, term))
    .filter((term, _, all) => !all.some((other) => other !== term && normalize(other).includes(normalize(term))))
  if (!matchedTerms.length && !gaps.length) return null

  const matched = matchedTerms
    .map((term) => ({
      term,
      atWork: experience.slice(0, 2).some((job) => job.tech?.includes(term)),
      projects: projectsUsing(term).map((project) => project.title),
    }))
    .sort((a, b) => Number(b.atWork) - Number(a.atWork) || b.projects.length - a.projects.length)

  const hits = new Map<string, number>()
  matched.forEach(({ projects: titles }) => titles.forEach((title) => hits.set(title, (hits.get(title) ?? 0) + 1)))
  const featured = (title: string) => (featuredProjectTitles.includes(title) ? 1 : 0)
  const topProjects = [...hits.keys()].sort((a, b) => hits.get(b)! - hits.get(a)! || featured(b) - featured(a)).slice(0, 3)

  const roles = experience
    .filter((job) => job.tech?.some((tech) => matchedTerms.includes(tech)))
    .map((job) => `${job.title}, ${job.company.split(' - ')[0]} (${job.period})`)

  return {
    score: Math.round((matched.length / (matched.length + gaps.length)) * 100),
    matched,
    gaps,
    topProjects,
    roles,
  }
}

export type FitItem = { requirement: string; evidence: string }

export type FitReport = {
  source: 'ai' | 'keywords'
  score: number
  summary?: string
  strong: FitItem[]
  transferable: FitItem[]
  gaps: string[]
  projects: string[]
  roles: string[]
}

export function fromKeywords(fit: RoleFit): FitReport {
  return {
    source: 'keywords',
    score: fit.score,
    strong: fit.matched.map(({ term, atWork, projects: titles }) => ({
      requirement: term,
      evidence: [atWork && 'used at work', titles.length > 0 && titles.join(', ')].filter(Boolean).join('; ') || 'listed in skills',
    })),
    transferable: [],
    gaps: fit.gaps,
    projects: fit.topProjects,
    roles: fit.roles,
  }
}

const isItem = (value: unknown): value is FitItem =>
  typeof value === 'object' && value !== null && typeof (value as FitItem).requirement === 'string' && typeof (value as FitItem).evidence === 'string'
const strings = (value: unknown) => (Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [])

export function parseAiReport(reply: string): FitReport | null {
  try {
    const data = JSON.parse(reply)
    if (typeof data?.score !== 'number' || typeof data.summary !== 'string') return null
    const titles = new Set(projects.map((project) => project.title))
    return {
      source: 'ai',
      score: Math.max(0, Math.min(100, Math.round(data.score))),
      summary: data.summary,
      strong: (Array.isArray(data.strong) ? data.strong : []).filter(isItem).slice(0, 6),
      transferable: (Array.isArray(data.transferable) ? data.transferable : []).filter(isItem).slice(0, 4),
      gaps: strings(data.gaps).slice(0, 5),
      projects: strings(data.projects).filter((title) => titles.has(title)).slice(0, 3),
      roles: [],
    }
  } catch {
    return null
  }
}

export function reportText(report: FitReport, name: string) {
  const items = (list: FitItem[]) => list.map(({ requirement, evidence }) => `- ${requirement}: ${evidence}`)
  return [
    `${name}: ${report.score}% fit for this role`,
    ...(report.summary ? ['', report.summary] : []),
    ...(report.strong.length ? ['', 'Strong matches:', ...items(report.strong)] : []),
    ...(report.transferable.length ? ['', 'Partly covered:', ...items(report.transferable)] : []),
    ...(report.gaps.length ? ['', 'Not shown in the portfolio:', ...report.gaps.map((gap) => `- ${gap}`)] : []),
    ...(report.projects.length ? ['', `Most relevant projects: ${report.projects.join(', ')}`] : []),
    ...(report.roles.length ? ['', 'Relevant experience:', ...report.roles.map((role) => `- ${role}`)] : []),
    '',
    report.source === 'ai'
      ? 'AI assessment based on the portfolio. Confirm details directly with the candidate.'
      : 'Keyword check of technologies named in the description only, not experience level or responsibilities.',
  ].join('\n')
}
