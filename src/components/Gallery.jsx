import { useEffect, useRef, useState } from 'react'
import { projectPhotos } from '../data/projects'
import './Gallery.css'

export default function Gallery({ project, onClose }) {
  const dialogRef = useRef(null)
  const [index, setIndex] = useState(0)
  const photos = projectPhotos(project)
  const photo = photos[index]
  const many = photos.length > 1

  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      dialog.close()
    }
  }, [])

  // Keep the current thumbnail in view when there are more than fit
  useEffect(() => {
    dialogRef.current
      .querySelector('.gallery__thumb--active')
      ?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [index])

  const step = by => setIndex(i => (i + by + photos.length) % photos.length)

  const onKeyDown = e => {
    // A focused video uses the arrow keys to seek
    if (!many || e.target.tagName === 'VIDEO') return
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  // Esc closes through onCancel; the close button goes through the same path
  const onCancel = e => {
    e.preventDefault()
    dialogRef.current.close()
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="gallery"
      aria-label={`${project.title} gallery`}
      onCancel={onCancel}
      onKeyDown={onKeyDown}
    >
      <button type="button" className="gallery__close" onClick={onCancel} aria-label="Close gallery">
        &times;
      </button>

      <div className="gallery__stage">
        {photo.video ? (
          <video
            key={photo.video}
            src={photo.video}
            poster={photo.src}
            aria-label={photo.alt}
            className="gallery__image"
            controls
            muted
            playsInline
            preload="none"
          />
        ) : (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt ?? (many ? `${project.title}, photo ${index + 1} of ${photos.length}` : project.title)}
            className="gallery__image"
          />
        )}
        {many && (
          <>
            <button type="button" className="gallery__arrow gallery__arrow--prev" onClick={() => step(-1)} aria-label="Previous photo">
              &#8249;
            </button>
            <button type="button" className="gallery__arrow gallery__arrow--next" onClick={() => step(1)} aria-label="Next photo">
              &#8250;
            </button>
          </>
        )}
      </div>

      <div className="gallery__footer">
        <div className="gallery__info">
          {project.client && <p className="gallery__client">{project.client}</p>}
          <h3 className="gallery__title">{project.title}</h3>
          {project.role && <p className="gallery__role">{project.role}</p>}
          {project.description && <p className="gallery__description">{project.description}</p>}
          {many && <p className="gallery__role">{index + 1} / {photos.length}</p>}
          {photo.credit && <p className="gallery__credit">{photo.credit}</p>}
        </div>
        {many && (
          <div className="gallery__thumbs">
            {photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                className={`gallery__thumb ${i === index ? 'gallery__thumb--active' : ''} ${p.video ? 'gallery__thumb--video' : ''}`}
                onClick={() => setIndex(i)}
                aria-label={p.video ? `Show video ${i + 1}` : `Show photo ${i + 1}`}
                aria-current={i === index}
              >
                <img src={p.thumb ?? p.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
    </dialog>
  )
}
