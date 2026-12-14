import { useRef, useState } from 'react'
export default function Images({ photos, viewerId }) {
  const viewer = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const current = photos[currentIndex]

  function openPhoto(index) {
    setCurrentIndex(index)
    viewer.current.showModal()
  }

  function stepPhoto(offset) {
    setCurrentIndex((index) => (index + offset + photos.length) % photos.length)
  }

  function handleViewerKeys(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      stepPhoto(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return (
    <>
      <div className="photo-grid">
        {photos.map((photo, index) => (
          <button key={photo.id} className="photo-card" type="button" onClick={() => openPhoto(index)}>
            <span className="photo-card-image">
              <img
                src={photo.src}
                srcSet={photo.srcSet}
                sizes="(max-width: 540px) 90vw, (max-width: 780px) 45vw, 33vw"
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
              />
            </span>
            <span className="photo-card-caption">
              {photo.title}
              <span aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={viewer}
        className="photo-viewer"
        aria-labelledby={`${viewerId}-viewer-title`}
        onKeyDown={handleViewerKeys}
      >
        <div className="viewer-header">
          <p>{currentIndex + 1} of {photos.length}</p>
          <form method="dialog">
            <button type="submit" className="viewer-button" autoFocus>Close <span aria-hidden="true">×</span></button>
          </form>
        </div>
        <figure className="viewer-figure">
          <img src={current.src} alt={current.alt} width={current.width} height={current.height} loading="lazy" />
          <figcaption className="viewer-caption" aria-live="polite">
            <h3 id={`${viewerId}-viewer-title`}>{current.title}</h3>
          </figcaption>
        </figure>
        <div className="viewer-controls">
          <button className="viewer-button" type="button" onClick={() => stepPhoto(-1)}>
            <span aria-hidden="true">←</span> Previous
          </button>
          <button className="viewer-button" type="button" onClick={() => stepPhoto(1)}>
            Next <span aria-hidden="true">→</span>
          </button>
        </div>
        <details key={current.id} className="viewer-note">
          <summary>Behind this frame</summary>
          <p>{current.note}</p>
        </details>
      </dialog>
    </>
  )
}
