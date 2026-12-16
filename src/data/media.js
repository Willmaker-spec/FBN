const photoFiles = import.meta.glob('../assets/*.{jpg,jpeg}', {
  eager: true,
  import: 'default',
  query: '?url',
})

const sortByFileName = ([first], [second]) =>
  first.localeCompare(second, undefined, { numeric: true, sensitivity: 'base' })

const allPhotoEntries = Object.entries(photoFiles).sort(sortByFileName)
const priorityFiles = new Set([
  'IMG-20261201-WA0194.jpg',
  'IMG-20261202-WA0040.jpg',
  'IMG-20261201-WA0045.jpg',
  'IMG-20261201-WA0046.jpg',
])
const selectedEntries = [
  ...allPhotoEntries.filter(([path]) => priorityFiles.has(path.split('/').pop())),
  ...allPhotoEntries
    .filter(([path]) => !priorityFiles.has(path.split('/').pop()))
    .slice(0, 100 - priorityFiles.size),
].sort(sortByFileName)

export const photos = selectedEntries
  .sort(sortByFileName)
  .map(([path, src], index) => ({
    id: `photo-${index + 1}`,
    src,
    fileName: path.split('/').pop(),
    label: `FBN photo ${String(index + 1).padStart(2, '0')}`,
    alt: `Photograph ${index + 1} from the FBN media collection`,
  }))

export function findPhoto(fileName) {
  return photos.find((photo) => photo.fileName === fileName) ?? photos[0]
}
