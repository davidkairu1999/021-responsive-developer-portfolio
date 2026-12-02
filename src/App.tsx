import { useEffect, useRef, useState } from 'react'
import { categories, filterProjects } from './data'
import type { Category } from './data'
import { readTheme, saveTheme } from './theme'
import type { Theme } from './theme'
import './styles.css'

const links = [{ href: '#work', label: 'Work' }, { href: '#about', label: 'About' }, { href: '#contact', label: 'Contact' }]

function SunIcon({ dark }: { dark: boolean }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">{dark ? <path d="M20 15.5A8.7 8.7 0 0 1 8.5 4a8.7 8.7 0 1 0 11.5 11.5Z" /> : <><circle cx="12" cy="12" r="4" /><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></>}</svg>
}

export default function App() {
  const [initial] = useState(readTheme)
  const [theme, setTheme] = useState<Theme>(initial.theme)
  const [warning, setWarning] = useState(initial.warning)
  const [menuOpen, setMenuOpen] = useState(false)
  const [category, setCategory] = useState<Category>('All work')
  const [query, setQuery] = useState('')
  const menuButton = useRef<HTMLButtonElement>(null)
  const visible = filterProjects(category, query)

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  useEffect(() => {
    function onEscape(event: KeyboardEvent) {
      if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus() }
    }
    document.addEventListener('keydown', onEscape)
    return () => document.removeEventListener('keydown', onEscape)
  }, [menuOpen])

  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    setWarning(saveTheme(next))
  }
  function resetFilters() { setCategory('All work'); setQuery('') }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="demo-banner">FICTIONAL PORTFOLIO TEMPLATE <span>Meet Mira Vale, a made-up developer.</span></div>
    <header className="site-header">
      <a href="#home" className="wordmark"><span className="monogram" aria-hidden="true">mv<span>.</span></span><span>Mira Vale<span className="wordmark-caption">Creative developer</span></span></a>
      <div className="header-controls">
        <button className="icon-button theme-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}><SunIcon dark={theme === 'dark'} /></button>
        <button ref={menuButton} className="menu-button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close menu' : 'Menu'}</button>
      </div>
      <nav id="primary-navigation" className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Main navigation">
        {links.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}
      </nav>
    </header>
    {warning && <p className="storage-warning" role="status">{warning}</p>}
    <main id="main" tabIndex={-1}>
      <section className="hero section-wrap" id="home" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="eyebrow"><span className="tiny-star" aria-hidden="true">✦</span> Thoughtful code. Human experiences.</p>
          <h1 id="hero-heading">Making the web<br />feel a little<br /><em>more human.</em></h1>
          <p className="hero-description">I’m Mira, a fictional developer at the intersection of design and engineering. This template gives thoughtful work a place to live.</p>
          <div className="hero-actions"><a className="button primary" href="#work">Explore the work</a><a className="text-link" href="#about">A little about me</a></div>
          <p className="hero-footnote">Built with care. Ready to make your own.</p>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-window"><div className="window-bar"><span /><span /><span /><p>ideas / made real</p></div><div className="code-art"><span className="code-muted">const experience = &#123;</span><span>&nbsp; clarity: <i>true</i>,</span><span>&nbsp; curiosity: <i>"always"</i>,</span><span>&nbsp; care: <i>100</i></span><span className="code-muted">&#125;</span></div><div className="window-bottom"><span className="art-pixel" /> Small details. Big difference.</div></div>
          <div className="floating-note"><span>DESIGN + CODE</span><strong>Better,<br />together.</strong><svg width="72" height="35" viewBox="0 0 72 35"><path d="M2 26Q22 5 39 23T70 9" fill="none" stroke="currentColor" strokeWidth="3" /></svg></div>
          <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">+</span>
          <span className="art-label">A work in thoughtful progress</span>
        </div>
      </section>
      <div className="principles section-wrap" aria-label="Design values"><span>Accessible by intention</span><span>Responsive by design</span><span>Curious by nature</span></div>
      <section className="work-section section-wrap" id="work" aria-labelledby="work-heading">
        <div className="section-heading"><div><p className="eyebrow">A few imagined possibilities</p><h2 id="work-heading">Selected work<span>.</span></h2></div><p>Fictional concepts. Real attention<br className="desktop-break" /> to the details.</p></div>
        <div className="filter-bar"><div className="filter-buttons" role="group" aria-label="Filter projects by category">{categories.map(item => <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="search-field"><span className="sr-only">Search projects</span><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18"><circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="m12 12 5 5" stroke="currentColor" strokeWidth="1.5" /></svg><input value={query} onChange={event => setQuery(event.target.value)} type="search" placeholder="Find a project" /></label></div>
        <p className="result-count" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'} shown</p>
        <div className="project-grid">{visible.map(project => <article className="project-card" key={project.id}>
          <img src={`${import.meta.env.BASE_URL}images/${project.image}`} alt={project.imageAlt} width="720" height="510" />
          <div className="project-body"><div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div><h3>{project.title}</h3><p>{project.summary}</p><ul className="tags" aria-label={`${project.title} technologies`}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul><details><summary>Explore {project.title}</summary><p>{project.details}</p></details></div>
        </article>)}</div>
        {visible.length === 0 && <div className="empty-state"><h3>No projects found</h3><p>Try another phrase or explore every category.</p><button className="button primary" onClick={resetFilters}>Reset filters</button></div>}
        {(category !== 'All work' || query) && visible.length > 0 && <button className="reset-link" onClick={resetFilters}>Reset filters</button>}
      </section>
      <section className="about-section" id="about" aria-labelledby="about-heading"><div className="section-wrap about-grid"><div><p className="eyebrow">The person behind the pixels</p><h2 id="about-heading">A curious mind.<br /><em>A considered approach.</em></h2><p className="about-intro">Good interfaces make complicated things feel simple. This fictional profile is a starting point for telling that story in your own words.</p><p>The example content below is illustrative. Replace it with your own verified background before sharing this template as a personal portfolio.</p><div className="signature" aria-label="Mira Vale">Mira Vale<span>FICTIONAL PROFILE</span></div></div>
        <div className="skills-panel"><h3>A practical toolkit</h3><p>Illustrative skills, ready to customize.</p><div className="skill-group"><h4>Build</h4><ul><li>React</li><li>TypeScript</li><li>Semantic HTML</li><li>Modern CSS</li></ul></div><div className="skill-group"><h4>Consider</h4><ul><li>Accessibility</li><li>Responsive design</li><li>Design systems</li><li>Interaction design</li></ul></div><div className="skill-group"><h4>Refine</h4><ul><li>Component testing</li><li>Browser testing</li><li>Git</li><li>Performance</li></ul></div></div>
      </div></section>
      <section className="journey section-wrap" aria-labelledby="journey-heading"><div className="section-heading"><div><p className="eyebrow">An example path</p><h2 id="journey-heading">Always learning<span>.</span></h2></div><p>Sample experience and education.<br className="desktop-break" /> No real affiliations or credentials.</p></div><div className="journey-grid"><div><h3>Experience</h3><article className="timeline-entry"><p className="timeline-date">Fictional role</p><h4>Creative developer</h4><p className="timeline-org">Example Studio · Sample employer</p><p>An illustrative role bringing interface ideas into reusable, accessible components. Replace with your actual responsibilities.</p></article><article className="timeline-entry"><p className="timeline-date">Fictional practice</p><h4>Independent explorations</h4><p className="timeline-org">Self-directed · Sample background</p><p>A placeholder for small experiments, lessons learned and the engineering decisions behind your work.</p></article></div><div><h3>Education</h3><article className="timeline-entry"><p className="timeline-date">Illustrative learning path</p><h4>Web engineering foundations</h4><p className="timeline-org">Example Learning Lab · Fictional program</p><p>A sample education entry for relevant coursework and practical study. This does not represent an earned qualification.</p></article><div className="learning-note"><span aria-hidden="true">✦</span><p>There’s always another question worth asking, and another detail worth getting right.</p></div></div></div></section>
      <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-heading"><div><p className="eyebrow">Good things start with a conversation</p><h2 id="contact-heading">Have something<br /><em>in mind?</em></h2><p>Make this space your invitation.<br />The contact below is fictional and cannot receive messages.</p></div><div className="contact-card"><span>EXAMPLE CONTACT ONLY</span><p className="contact-address">hello@example.invalid</p><p>No contact form, message delivery or real address is connected to this demonstration.</p><a className="text-link" href="#work">Revisit the work</a></div></section>
    </main>
    <footer className="site-footer section-wrap"><p><strong>Mira Vale.</strong> Fictional by design.</p><p>A reusable developer portfolio · Project 021</p><a href="#home">Back to top</a></footer>
  </>
}
