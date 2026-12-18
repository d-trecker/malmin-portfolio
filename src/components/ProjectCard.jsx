import { useState } from 'react'
import './ProjectCard.css'

export default function ProjectCard({ project }) {
  const [imgError, setImgError] = useState(false)

  return (
    <article className="card">
      <div className="card__image-wrap">
        {!imgError ? (
          <img
            src={project.cover}
            alt={project.title}
            className="card__image"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="card__placeholder">
            <span>{project.title.charAt(0)}</span>
          </div>
        )}
        <div className="card__overlay">
          <div className="card__overlay-content">
            <p className="card__client">{project.client}</p>
            <h3 className="card__title">{project.title}</h3>
            <p className="card__role">{project.role}</p>
            {project.description && (
              <p className="card__description">{project.description}</p>
            )}
            {project.credit && (
              <p className="card__credit">{project.credit}</p>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
