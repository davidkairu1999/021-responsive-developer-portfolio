export type Category = 'All work' | 'Interfaces' | 'Data tools' | 'Experiments'
export interface Project {
  id: string
  title: string
  category: Exclude<Category, 'All work'>
  summary: string
  details: string
  tags: string[]
  image: string
  imageAlt: string
  year: string
}

/** Fictional samples for this reusable template, not claims of shipped client work. */
export const projects: readonly Project[] = [
  { id: 'atlas', title: 'Atlas workspace', category: 'Interfaces', summary: 'A little more clarity for the work ahead.', details: 'A fictional team workspace concept exploring clear hierarchy, calm task lists and a compact weekly overview. The illustration is a bundled SVG, not a working product or client case study.', tags: ['React', 'TypeScript', 'Design systems'], image: 'atlas.svg', imageAlt: 'Illustrated indigo workspace with a weekly plan, task rows and a small progress chart', year: 'Concept / 2026' },
  { id: 'field', title: 'Field observations', category: 'Data tools', summary: 'Patterns in data, made approachable.', details: 'A fictional environmental dashboard concept exploring readable chart labels, resilient layouts and tabular alternatives. The sample artwork is illustrative and contains no actual environmental measurements.', tags: ['Data visualization', 'CSS Grid', 'Accessibility'], image: 'field.svg', imageAlt: 'Illustrated green data dashboard with a line chart and observation cards', year: 'Concept / 2026' },
  { id: 'orbit', title: 'Orbit notebook', category: 'Experiments', summary: 'Room for a thought to become an idea.', details: 'A fictional creative notebook concept exploring tactile composition and simple writing surfaces. This is a design sample with synthetic content; there is no notebook service behind this portfolio.', tags: ['Interaction design', 'Prototyping', 'Modern CSS'], image: 'orbit.svg', imageAlt: 'Illustrated coral notebook with stacked paper, a small sketch and geometric shapes', year: 'Concept / 2026' },
]

export const categories: readonly Category[] = ['All work', 'Interfaces', 'Data tools', 'Experiments']
export function filterProjects(category: Category, query: string): readonly Project[] {
  const normalized = query.trim().toLocaleLowerCase()
  return projects.filter(project => (category === 'All work' || project.category === category)
    && [project.title, project.summary, project.category, ...project.tags].join(' ').toLocaleLowerCase().includes(normalized))
}
