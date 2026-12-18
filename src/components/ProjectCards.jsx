import { useState } from 'react'
import ProjectCard from './ProjectCard'
import Gallery from './Gallery'
import './ProjectGrid.css'

// The card grid plus the gallery its cards open; shared by every work section
export default function ProjectCards({ projects }) {
  const [openProject, setOpenProject] = useState(null)

  return (
    <>
      <div className="project-grid">
        {projects.map(project => (
          <div
            key={project.id}
            className={`project-grid__item ${project.size ? `project-grid__item--${project.size}` : ''}`}
          >
            <ProjectCard project={project} onOpen={() => setOpenProject(project)} />
          </div>
        ))}
      </div>
      {openProject && (
        <Gallery project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </>
  )
}
