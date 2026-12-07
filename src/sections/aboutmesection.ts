
import { IMAGES, createImage } from './images'
import { initParallaxImages } from './parallax'

// =========================
// ABOUT CARD INTERFACE
// =========================

interface AboutCard {
  id: string
  title: string
  description: string
  detail: string

  position: {
    column: string
    row: string
    width: string
    minHeight: string
  }

  InTransition: string
  transition: string
}

// =========================
// ABOUT CARD DATA
// =========================

const ABOUT_CARDS: AboutCard[] = [
  {
    id: 'about-background',
    title: "Hello, I'm Andrew Panimdim",
    description:
      'Bachelor of Science in Computer Science Major in Cyber Security and Forensics Student',
    detail:
      'I am currently a Second year BS Computer Science Major in Cybersecurity and Forensics at National University - Asia Pacific College in Magallanes Makati.',

    position: {
      column: '1 / -1',
      row: '1',
      width: '100%',
      minHeight: '280px',
    },

    InTransition: 'opacity: 0; transform: translateX(200px);',
    transition:
      'transition: opacity 1.2s ease-out, transform 1.9s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.3s ease, border-color 0.3s ease;',
  },

  {
    id: 'about-interests',
    title: 'My Hobbies',
    description: 'Technology, problem-solving, basketball, and music.',
    detail:
      'Outside of being a tech student, I am a coffee and music enthusiast. I like math and being physically active. Though my math skills are not impressive, I find learning math fun and interesting. In my free time, I play basketball, spend time with friends, and work on projects that genuinely interest me.',

    position: {
      column: '1 / -1',
      row: '1',
      width: '100%',
      minHeight: '230px',
    },

    InTransition: 'opacity: 0; transform: translateX(-200px);',
    transition:
      'transition: opacity 1s ease-out, transform 1s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.3s ease, border-color 0.3s ease;',
  },
]

// =========================
// VISIBILITY SETTINGS
// =========================

const SHOW_WHEN_VISIBLE = 0.1
const BOTTOM_MARGIN = '0.1%'

// =========================
// ABOUT ME INITIALIZATION
// =========================

export function setAboutMeSection(): () => void {
  const root = document.getElementById('aboutMeSection')

  if (!(root instanceof HTMLElement)) {
    console.error('About Me section element not found.')
    return () => {}
  }

  const pick = (ids: string[]) =>
    ABOUT_CARDS.filter((card) => ids.includes(card.id))

  const cardHtml = (card: AboutCard) => `
    <article
      class="aboutme-card"
      id="${card.id}"
      style="
        ${card.InTransition}
        ${card.transition}
        grid-column: ${card.position.column};
        grid-row: ${card.position.row};
        width: ${card.position.width};
        min-height: ${card.position.minHeight};
      "
    >
      <p class="aboutme-description">${card.detail}</p>
    </article>
  `

  // =========================
  // HTML STRUCTURE
  // =========================

  root.innerHTML = `
    <div class="aboutme-layout">

      <div class="aboutme-top">

        <header class="aboutme-heading">
          <h1 id="aboutmeheading">
            Hello, <br> I'm Andrew
          </h1>
        </header>

        <div class="aboutme-image-background">

          ${createImage(IMAGES[0])}

          <div class="aboutme-background">
            ${pick(['about-background']).map(cardHtml).join('')}
          </div>

        </div>

      </div>

      <div class="aboutme-student-row">

        <div class="aboutme-image-interests">

          ${createImage(IMAGES[1])}

          <div class="aboutme-interests">
            ${pick(['about-interests']).map(cardHtml).join('')}
          </div>

        </div>

        <header class="aboutme-student-heading">
          <h1></h1>
        </header>

      </div>

      <header class="aboutme-hobbyist-heading">
        <h1></h1>
      </header>

    </div>
  `

  // =========================
  // PARALLAX INITIALIZATION
  // =========================

  const cleanupParallax = initParallaxImages()

  // =========================
  // ANIMATION ELEMENTS
  // =========================

  const cards = root.querySelectorAll<HTMLElement>('.aboutme-card')

  const headings = root.querySelectorAll<HTMLElement>(
    '.aboutme-heading, .aboutme-student-heading, .aboutme-hobbyist-heading',
  )

  const animatedElements = [
    ...Array.from(headings),
    ...Array.from(cards),
  ]

  // =========================
  // MAIN HEADING OBSERVER
  // =========================

  const mainHeading = root.querySelector<HTMLElement>('.aboutme-heading')

  const headingObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('visible', entry.isIntersecting)
      })
    },
    {
      threshold: 0,
      rootMargin: '0px 0px 100px 0px',
    },
  )

  if (mainHeading) {
    headingObserver.observe(mainHeading)
  }

  // =========================
  // OTHER ELEMENTS OBSERVER
  // =========================

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('visible', entry.isIntersecting)
      })
    },
    {
      threshold: SHOW_WHEN_VISIBLE,
      rootMargin: `-${BOTTOM_MARGIN} 0px -${BOTTOM_MARGIN} 0px`,
    },
  )

  animatedElements
    .filter((element) => !element.classList.contains('aboutme-heading'))
    .forEach((element) => observer.observe(element))

  // =========================
  // CLEANUP
  // =========================

  return () => {
    observer.disconnect()
    headingObserver.disconnect()
    cleanupParallax()
    root.replaceChildren()
  }
}
