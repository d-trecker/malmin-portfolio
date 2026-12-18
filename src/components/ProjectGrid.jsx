import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import './ProjectGrid.css'

export default function ProjectGrid() {
  const apparel = projects.filter(p => p.category === 'apparel')

  return (
    <main className="grid-section" id="apparel">
      <div className="grid-section__header">
        <span className="grid-section__label">Work</span>
        <h2 className="grid-section__title">Apparel Design</h2>
      </div>
      <div className="project-grid">
        {apparel.map((project, i) => (
          <div
            key={project.id}
            className={`project-grid__item ${i === 0 ? 'project-grid__item--wide' : ''}`}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </main>
  )
}
