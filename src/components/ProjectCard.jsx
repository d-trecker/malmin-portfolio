import { useState } from 'react'
import { projectPhotos } from '../data/projects'
import './ProjectCard.css'

export default function ProjectCard({ project, onOpen }) {
  const [imgError, setImgError] = useState(false)
  const count = projectPhotos(project).length

  return (
    <button
      type="button"
      className="card"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${project.title}: open gallery`}
    >
      <span className="card__image-wrap">
        {!imgError ? (
          <img
            src={project.cover}
            alt=""
            className="card__image"
            style={{
              objectFit: project.fit,
              objectPosition: project.coverPosition,
              background: project.coverBg,
            }}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="card__placeholder">
            <span>{project.title.charAt(0)}</span>
          </span>
        )}
        <span className="card__overlay">
          <span className="card__overlay-content">
            {project.client && <span className="card__client">{project.client}</span>}
            <span className="card__title">{project.title}</span>
            {project.role && <span className="card__role">{project.role}</span>}
            {project.description && (
              <span className="card__description">{project.description}</span>
            )}
            {project.credit && (
              <span className="card__credit">{project.credit}</span>
            )}
            <span className="card__more">
              {count > 1 ? `View ${count} ${project.noun ?? 'photos'}` : 'View larger'}
            </span>
          </span>
        </span>
      </span>
    </button>
  )
}
