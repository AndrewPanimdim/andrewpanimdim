
// =========================
// IMAGE DATA
// =========================

export interface ImageData {
  src: string
  alt: string
  className: string
  containerClass: string
}





export const IMAGES: ImageData[] = [
  {
    src: `${import.meta.env.BASE_URL}fitting-room.jpg`,
    alt: 'First image',
    className: 'test-image',
    containerClass: 'image-container-1',
  },
  {
    src: `${import.meta.env.BASE_URL}fts.jpg`,
    alt: 'Second image',
    className: 'test-image2',
    containerClass: 'image-container-2',
  },
  {
    src: `${import.meta.env.BASE_URL}presentation-3.jpg`,
    alt: 'Third image',
    className: 'test-image3',
    containerClass: 'image-container-3',
  },
  {
    src: `${import.meta.env.BASE_URL}barmm.jpg`,
    alt: 'Fourth image',
    className: 'test-image4',
    containerClass: 'image-container-4',
  },
]


// =========================
// IMAGE HTML GENERATOR
// =========================

export function createImage(image: ImageData): string {
  return `
    <div class="image-container ${image.containerClass}">
      <img
        src="${image.src}"
        alt="${image.alt}"
        class="${image.className}"
        data-parallax
      />
    </div>
  `
}

export function createImages(images: ImageData[]): string {
  return images.map(createImage).join('')
}
