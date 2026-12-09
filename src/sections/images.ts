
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
    src: 'https://github.com/AndrewPanimdim/andrewpanimdim/blob/main/public/fitting-room.jpg?raw=true',
    alt: 'First image',
    className: 'test-image',
    containerClass: 'image-container-1',
  },
  {
    src: '',
    alt: 'Second image',
    className: 'test-image2',
    containerClass: 'image-container-2',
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
