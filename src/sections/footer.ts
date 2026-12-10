
export function footer(): () => void {
  const rootinfo = document.querySelector<HTMLElement>('#footer')

  if (!rootinfo) throw new Error('Missing #footer element')

  rootinfo.innerHTML = `
    <footer class="footer-content">
      <div class="footer-main">
        <h1 class="footer-heading">Let's build something meaningful.</h1>
        <p>
          Thanks for exploring my portfolio. I'm always learning,
          experimenting, and creating things that interest me.
        </p>
      </div>

      <div class="footer-links">
        <a href="https://github.com/AndrewPanimdim" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href="mailto:your-email@example.com">
          Email
        </a>

        <a href="https://andrewpanimdim.vercel.app/api/docs" target="_blank" rel="noopener noreferrer">
          API
        </a>
        
        <a href="https://ph.linkedin.com/in/andrewpanimdim" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        
        <a href="https://www.instagram.com/drw_pndm/" target="_blank" rel="noopener noreferrer">
          Instagram
        </a>

        <a href="https://andrewpanimdim.vercel.app/api/cv/view" target="_blank" rel="noopener noreferrer">
          CV
        </a>

      </div>

      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Andrew Panimdim</span>
        <span>Designed and built with curiosity.</span>
      </div>



    </footer>
  `

  const heading = rootinfo.querySelector<HTMLElement>('.footer-heading')

  if (!heading) throw new Error('Missing .footer-heading element')

  const observer = new IntersectionObserver(
    ([entry]) => {
      heading.classList.toggle('visible', entry.isIntersecting)
    },
    {
      threshold: 0.3,
    },
  )

  observer.observe(heading)

  return () => observer.disconnect()
}
