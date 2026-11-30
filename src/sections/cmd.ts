
import '../css/divscrollanimation.css'

export async function setCommandPrompt(): Promise<void> {
  const root = document.querySelector<HTMLElement>('#cmd')
  if (!root) throw new Error('Missing #cmd element')

  root.innerHTML = `
    <div class="scroll-fade-in">
      <p>CMDDDDD</p>
    </div>
  `

  const target = root.querySelector('.scroll-fade-in')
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