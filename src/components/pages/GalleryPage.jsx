import { useEffect, useRef, useState } from 'react'
import { Callout } from '../ui/Callout.jsx'
import { Container } from '../ui/Container.jsx'
import { Icon } from '../ui/Icon.jsx'
import { PageIntro } from '../ui/PageIntro.jsx'
import { findPhoto, photos, videos } from '../../data/media.js'
import './GalleryPage.css'

const introPhoto = findPhoto('fbn-community-photo-041.webp')

function VideoCard({ item }) {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <article className="video-card">
      {isPlaying ? (
        <video
          src={item.src}
          controls
          autoPlay
          playsInline
          aria-label={item.label}
        />
      ) : (
        <button
          className="video-card-preview"
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play ${item.fileName}`}
        >
          <span className="video-card-emblem"><Icon name="ball" size={40} /></span>
          <span className="video-card-play"><Icon name="play" size={22} /></span>
          <span className="video-card-hint">Play video</span>
        </button>
      )}
      <p>{item.label}<span>{item.fileName}</span></p>
    </article>
  )
}

function GalleryPage() {
  const [query, setQuery] = useState('')
  const [mediaType, setMediaType] = useState('all')
  const [selectedIndex, setSelectedIndex] = useState(null)
  const closeButton = useRef(null)
  const activeElement = useRef(null)

  const allMedia = [...photos, ...videos].sort((first, second) =>
    first.fileName.localeCompare(second.fileName, undefined, { numeric: true, sensitivity: 'base' }),
  )
  const filteredMedia = allMedia.filter((item) => (
    (mediaType === 'all' || item.type === mediaType)
    && `${item.fileName} ${item.label} ${item.type}`.toLowerCase().includes(query.trim().toLowerCase())
  ))
  const filteredPhotos = filteredMedia.filter((item) => item.type === 'photo')

  useEffect(() => {
    if (selectedIndex === null) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') setSelectedIndex(null)
      if (event.key === 'ArrowRight' && filteredPhotos.length > 0) {
        setSelectedIndex((index) => (index + 1) % filteredPhotos.length)
      }
      if (event.key === 'ArrowLeft' && filteredPhotos.length > 0) {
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

  function openPhoto(photo) {
    const index = filteredPhotos.findIndex((item) => item.id === photo.id)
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
        eyebrow="The FBNI media collection"
        title={<>Faith and football,<br />captured in moments.</>}
        copy="Explore photos and videos celebrating FBNI gatherings, football community activities and life together."
        image={introPhoto?.src}
      />
      <section className="gallery-section">
        <Container>
          <div className="gallery-toolbar">
            <div>
              <p className="section-eyebrow">Photo and video archive</p>
              <h2>{String(filteredMedia.length).padStart(3, '0')} <span>items</span></h2>
            </div>
            <label className="gallery-search">
              <Icon name="search" size={18} />
              <span className="visually-hidden">Search photos and videos</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="Search photos and videos"
                placeholder="Search by filename or media type"
              />
              {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><Icon name="close" size={16} /></button>}
            </label>
          </div>

          <div className="gallery-filters" role="group" aria-label="Filter media by type">
            {[
              { value: 'all', label: 'All media' },
              { value: 'photo', label: 'Photographs' },
              { value: 'video', label: 'Videos' },
            ].map((filter) => (
              <button
                key={filter.value}
                className={mediaType === filter.value ? 'gallery-filter-active' : ''}
                type="button"
                aria-pressed={mediaType === filter.value}
                onClick={() => setMediaType(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {filteredMedia.length > 0 ? (
            <div className="photo-grid">
              {filteredMedia.map((item, index) => (
                item.type === 'photo' ? (
                  <button
                    className={`photo-card${index % 11 === 0 ? ' photo-card-featured' : ''}`}
                    key={item.id}
                    type="button"
                    onClick={() => openPhoto(item)}
                    aria-label={`Open ${item.label}`}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading={index < 8 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                    <span className="photo-card-overlay">
                      <span>{item.label}</span>
                      <span className="photo-open-icon"><Icon name="external" size={16} /></span>
                    </span>
                  </button>
                ) : (
                  <VideoCard item={item} key={item.id} />
                )
              ))}
            </div>
          ) : (
            <div className="gallery-empty">
              <Icon name="search" size={25} />
              <p>No media matches your search.</p>
              {(query || mediaType !== 'all') && (
                <button type="button" onClick={() => { setQuery(''); setMediaType('all') }}>Show all media</button>
              )}
            </div>
          )}
          <p className="gallery-footnote">
            {photos.length} photographs and {videos.length} videos. Videos load only when played.
          </p>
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
