import { useEffect, useRef, useState } from 'react'
import { Callout } from '../ui/Callout.jsx'
import { Container } from '../ui/Container.jsx'
import { Icon } from '../ui/Icon.jsx'
import { PageIntro } from '../ui/PageIntro.jsx'
import { findPhoto, photos } from '../../data/media.js'
import './GalleryPage.css'

const introPhoto = findPhoto('IMG-20261201-WA0025.jpg')

function GalleryPage() {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(null)
  const closeButton = useRef(null)
  const activeElement = useRef(null)

  const filteredPhotos = photos.filter((photo) => (
    `${photo.fileName} ${photo.label}`.toLowerCase().includes(query.trim().toLowerCase())
  ))

  useEffect(() => {
    if (selectedIndex === null) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') setSelectedIndex(null)
      if (event.key === 'ArrowRight') {
        setSelectedIndex((index) => (index + 1) % filteredPhotos.length)
      }
      if (event.key === 'ArrowLeft') {
        setSelectedIndex((index) => (index - 1 + filteredPhotos.length) % filteredPhotos.length)
      }
    }

    document.body.classList.add('lightbox-open')
    window.addEventListener('keydown', handleKeyDown)
    closeButton.current?.focus()

    return () => {
      document.body.classList.remove('lightbox-open')
      window.removeEventListener('keydown', handleKeyDown)
      activeElement.current?.focus()
    }
  }, [selectedIndex, filteredPhotos.length])

  function openPhoto(index) {
    activeElement.current = document.activeElement
    setSelectedIndex(index)
  }

  function stepPhoto(direction) {
    setSelectedIndex((index) => (index + direction + filteredPhotos.length) % filteredPhotos.length)
  }

  const selectedPhoto = selectedIndex === null ? null : filteredPhotos[selectedIndex]

  return (
    <>
      <PageIntro
        eyebrow="The FBN photo collection"
        title={<>The game, through<br />our own eyes.</>}
        copy="A collection of moments from football and the community around it."
        image={introPhoto?.src}
      />
      <section className="gallery-section">
        <Container>
          <div className="gallery-toolbar">
            <div>
              <p className="section-eyebrow">Photo archive</p>
              <h2>{String(filteredPhotos.length).padStart(2, '0')} <span>photographs</span></h2>
            </div>
            <label className="gallery-search">
              <Icon name="search" size={18} />
              <span className="visually-hidden">Search photos</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search photos"
                placeholder="Search the collection"
              />
              {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><Icon name="close" size={16} /></button>}
            </label>
          </div>

          {filteredPhotos.length > 0 ? (
            <div className="photo-grid">
              {filteredPhotos.map((photo, index) => (
                <button
                  className={`photo-card${index % 11 === 0 ? ' photo-card-featured' : ''}`}
                  key={photo.id}
                  type="button"
                  onClick={() => openPhoto(index)}
                  aria-label={`Open ${photo.label}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading={index < 8 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <span className="photo-card-overlay">
                    <span>{photo.label}</span>
                    <span className="photo-open-icon"><Icon name="external" size={16} /></span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="gallery-empty">
              <Icon name="search" size={25} />
              <p>No photos match “{query}”.</p>
              <button type="button" onClick={() => setQuery('')}>Clear search</button>
            </div>
          )}
          <p className="gallery-footnote">Showing up to 100 photographs from the FBN media collection.</p>
        </Container>
      </section>

      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPhoto.label}, photo ${selectedIndex + 1} of ${filteredPhotos.length}`}
          onClick={() => setSelectedIndex(null)}
        >
          <button
            ref={closeButton}
            className="lightbox-control lightbox-close"
            type="button"
            aria-label="Close photo"
            onClick={() => setSelectedIndex(null)}
          >
            <Icon name="close" size={21} />
          </button>
          <button
            className="lightbox-control lightbox-previous"
            type="button"
            aria-label="Previous photo"
            onClick={(event) => { event.stopPropagation(); stepPhoto(-1) }}
          >
            <span aria-hidden="true">←</span>
          </button>
          <figure className="lightbox-photo" onClick={(event) => event.stopPropagation()}>
            <img src={selectedPhoto.src} alt={selectedPhoto.alt} />
            <figcaption>{selectedPhoto.label} <span>{String(selectedIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}</span></figcaption>
          </figure>
          <button
            className="lightbox-control lightbox-next"
            type="button"
            aria-label="Next photo"
            onClick={(event) => { event.stopPropagation(); stepPhoto(1) }}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
      <Callout />
    </>
  )
}

export default GalleryPage
