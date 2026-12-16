const photoFiles = import.meta.glob('../assets/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

const videoFiles = import.meta.glob('../assets/*.{mp4,webm,mov,m4v,avi,mkv}', {
  eager: true,
  import: 'default',
  query: '?url',
})

const sortByFileName = ([first], [second]) =>
  first.localeCompare(second, undefined, { numeric: true, sensitivity: 'base' })

const allPhotoEntries = Object.entries(photoFiles).sort(sortByFileName)

export const photos = allPhotoEntries.map(([path, src], index) => ({
  id: `photo-${index + 1}`,
  type: 'photo',
  src,
  fileName: path.split('/').pop(),
  label: `FBNI photo ${String(index + 1).padStart(3, '0')}`,
  alt: `Photograph ${index + 1} from the FBNI media collection`,
}))

export const videos = Object.entries(videoFiles)
  .sort(sortByFileName)
  .map(([path, src], index) => ({
    id: `video-${index + 1}`,
    type: 'video',
    src,
    fileName: path.split('/').pop(),
    label: `FBNI video ${String(index + 1).padStart(3, '0')}`,
  }))

export function findPhoto(fileName) {
  return photos.find((photo) => photo.fileName === fileName) ?? photos[0]
}
