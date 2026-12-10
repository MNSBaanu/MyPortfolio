import { Helmet } from 'react-helmet-async'
import { featuredProjectTitles, personalInfo, projectContext, projects } from '../../data/portfolio'
import { caseStudies, caseStudyPath } from '../../data/caseStudies'
import { linkHandler } from '../../lib/router'
import BriefSection from '../layout/BriefSection'

const backToWork = () => document.getElementById('work')?.scrollIntoView()

export default function ProjectPage({ title }: { title: string }) {
  const project = projects.find((item) => item.title === title)
  const study = caseStudies[title]
  if (!project || !study) return null

  const context = projectContext[title]
  const kind = context?.collaboration ?? (project.academic ? 'Academic project' : 'Personal project')
  const url = `${personalInfo.website}/projects/${study.slug}`
  const listed = featuredProjectTitles.filter((item) => caseStudies[item])
  const position = listed.indexOf(title)
  const prev = listed[(position - 1 + listed.length) % listed.length]
  const next = listed[(position + 1) % listed.length]
  const button = 'inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors'

  return (
    <>
      <Helmet>
        <title>{`${project.title} · ${personalInfo.name}`}</title>
        <meta name="description" content={study.problem} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={`${project.title} · ${personalInfo.name}`} />
        <meta property="og:description" content={study.problem} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${personalInfo.website}${project.images[0]}`} />
      </Helmet>

      <BriefSection
        id="case-study"
        title="Case study"
        heading={project.title}
        action={
          <a href="/" onClick={linkHandler('/', backToWork)} className={`${button} border border-stone-200 hover:border-stone-900 dark:border-neutral-800 dark:hover:border-neutral-300`}>
            All projects
          </a>
        }
      >
        <img
          src={project.images[0]}
          alt={`${project.title} cover`}
          width={960}
          height={540}
          className="aspect-video w-full rounded-2xl border border-stone-200 object-cover dark:border-neutral-800"
        />

        <dl className="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs text-stone-500 dark:text-neutral-400">Type</dt>
            <dd className="font-medium">{kind}</dd>
          </div>
          <div>
            <dt className="text-xs text-stone-500 dark:text-neutral-400">Period</dt>
            <dd className="font-medium">{project.period}</dd>
          </div>
          {context?.status && (
            <div>
              <dt className="text-xs text-stone-500 dark:text-neutral-400">Status</dt>
              <dd className="font-medium">{context.status}</dd>
            </div>
          )}
        </dl>

        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-700 dark:bg-neutral-800 dark:text-neutral-300">{tech}</li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.liveUrl !== '#' && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`${button} bg-stone-900 text-white hover:bg-stone-700 dark:bg-white dark:text-black dark:hover:bg-neutral-200`}>
              Live demo
            </a>
          )}
          {project.githubUrl !== '#' && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={`${button} border border-stone-200 hover:border-stone-900 dark:border-neutral-800 dark:hover:border-neutral-300`}>
              Code
            </a>
          )}
        </div>
        {project.liveUrl !== '#' && context?.liveNote && (
          <p className="mt-2 text-xs text-stone-500 dark:text-neutral-400">{context.liveNote}</p>
        )}

        <div className="mt-8 space-y-8 leading-relaxed">
          <section>
            <h3 className="text-lg font-semibold">The problem</h3>
            <p className="mt-2 text-stone-700 dark:text-neutral-300">{study.problem}</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold">What it does</h3>
            <ul className="mt-2 space-y-2 text-stone-700 dark:text-neutral-300">
              {study.features.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-3 h-px w-3 shrink-0 bg-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold">How it’s built</h3>
            <ul className="mt-2 space-y-2 text-stone-700 dark:text-neutral-300">
              {study.build.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-3 h-px w-3 shrink-0 bg-emerald-500" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {(study.role || context?.contribution) && (
            <section>
              <h3 className="text-lg font-semibold">My role</h3>
              <p className="mt-2 text-stone-700 dark:text-neutral-300">{study.role ?? context?.contribution}</p>
            </section>
          )}
        </div>

        {listed.length > 1 && (
          <nav aria-label="More case studies" className="mt-10 grid grid-cols-2 gap-3 border-t border-stone-200 pt-6 text-sm dark:border-neutral-800">
            <a href={caseStudyPath(prev)} onClick={linkHandler(caseStudyPath(prev)!)} className="rounded-xl border border-stone-200 px-4 py-3 hover:border-stone-900 dark:border-neutral-800 dark:hover:border-neutral-300">
              <span className="block text-xs text-stone-500 dark:text-neutral-400">Previous</span>
              <span className="font-medium">{prev}</span>
            </a>
            <a href={caseStudyPath(next)} onClick={linkHandler(caseStudyPath(next)!)} className="rounded-xl border border-stone-200 px-4 py-3 text-right hover:border-stone-900 dark:border-neutral-800 dark:hover:border-neutral-300">
              <span className="block text-xs text-stone-500 dark:text-neutral-400">Next</span>
              <span className="font-medium">{next}</span>
            </a>
          </nav>
        )}
      </BriefSection>
    </>
  )
}
