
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
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_m3qrupynUyECPbuWlfFs2inf2e3qePeC8CSX8-0WfL0KdNVTA5DISd4&s=10',
    alt: 'First image',
    className: 'test-image',
    containerClass: 'image-container-1',
  },
  {
    src: 'https://assets.vogue.com/photos/698031650fcca933a19dac99/master/w_2560%2Cc_limit/20260202_KL_GRAMMYS%252026_by%2520Greg%2520Noire_GN008185_PS-Edit.jpg',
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
