

export async function setBuiltof(): Promise<void> {
  const root = document.querySelector<HTMLElement>('#builtof')
  if (!root) throw new Error('Missing #builtof element')

  root.innerHTML = `
    <div class="built-of">
      <p style=" position: aboslute; font-size: 1.5rem; color: rgba(255, 255, 255, 0.8);"dito ako pakyu ka</p>
    </div>
  `

  const target = root.querySelector('.built-of')
  if (!target) return

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 }
  )

  observer.observe(target)
}