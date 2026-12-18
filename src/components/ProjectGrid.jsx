import { projects } from '../data/projects'
import ProjectCards from './ProjectCards'
import './ProjectGrid.css'

const apparel = projects.filter(p => p.category === 'apparel')

export default function ProjectGrid() {
  return (
    <section className="grid-section" id="apparel">
      <div className="grid-section__header">
        <span className="grid-section__label">Work</span>
        <h2 className="grid-section__title">Apparel Design</h2>
      </div>
      <ProjectCards projects={apparel} />
    </section>
  )
}
