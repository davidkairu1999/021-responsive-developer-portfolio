import { describe, expect, it } from 'vitest'
import { filterProjects, projects } from './data'

describe('project selection', () => {
  it('returns all projects in stable display order', () => { expect(filterProjects('All work', '')).toEqual(projects); expect(projects.map(project => project.id)).toEqual(['atlas', 'field', 'orbit']) })
  it('combines category and normalized text search', () => { expect(filterProjects('Interfaces', '  REACT  ').map(project => project.id)).toEqual(['atlas']); expect(filterProjects('Data tools', 'react')).toEqual([]) })
  it('matches titles, descriptions, categories and tags', () => { for (const query of ['Orbit', 'thought', 'Experiments', 'Prototyping']) expect(filterProjects('All work', query).map(project => project.id)).toEqual(['orbit']) })
  it('has an explicit empty result and does not mutate original content', () => { const before = JSON.stringify(projects); expect(filterProjects('All work', 'unfindable')).toEqual([]); expect(JSON.stringify(projects)).toBe(before) })
  it('has unique stable IDs and bundled descriptive imagery', () => { expect(new Set(projects.map(project => project.id)).size).toBe(projects.length); for (const project of projects) { expect(project.image).toMatch(/^[a-z]+\.svg$/); expect(project.imageAlt.length).toBeGreaterThan(40); expect(project.details).toContain('fictional') } })
})
