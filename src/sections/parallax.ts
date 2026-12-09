
export function initParallaxImages(
  scope: ParentNode = document,
): () => void {
  const images = scope.querySelectorAll<HTMLImageElement>(
    '[data-parallax]',
  )

  if (!images.length) return () => {}

  let ticking = false

  function updateParallax() {
    const windowHeight = window.innerHeight

    images.forEach((img) => {
      const container = img.closest<HTMLElement>('.image-container')
      if (!container) return

      const rect = container.getBoundingClientRect()

      if (rect.bottom > 0 && rect.top < windowHeight) {
        const centerProgress =
          (rect.top + rect.height / 2 - windowHeight / 2) /
          (windowHeight / 2)

        const maxTranslate = 75
        const translateY = centerProgress * -maxTranslate

        img.style.transform = `translateY(${translateY}px)`
      }
    })

    ticking = false
  }

  function onScroll() {
    if (ticking) return

    window.requestAnimationFrame(updateParallax)
    ticking = true
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)

  updateParallax()

  return () => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)

    images.forEach((img) => {
      img.style.transform = ''
    })
  }
}
