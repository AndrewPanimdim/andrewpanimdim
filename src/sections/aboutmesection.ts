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

const ABOUT_CARDS: AboutCard[] = [
  {
    id: 'about-background',
    title: "Hello, I'm Andrew Panimdim",
    description:
      'Bachelor of Science in Computer Science Major in Cyber Security and Forensics Student',
    detail:
      'I am currently a Second year BS Computer Science Major in Cybersecurity and Forensics Student at National University - Asia Pacific College in Magallanes Makati.',

    position: {
      column: '1 / -1',
      row: '1',
      width: '100%',
      minHeight: '280px',
    },

    InTransition: 'opacity: 0; transform: translateY(100px);',
    transition:
      'transition: opacity 1.2s ease-out, transform 1.9s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.3s ease, border-color 0.3s ease;',
  },

  {
    id: 'about-interests',
    title: 'My Hobbies',
    description: 'Technology, problem-solving, basketball, and music.',
    detail:
      'outside of being a tech student, i am a coffee and music enthusiast, i like math and being physically active, though my math skills are not impressive, but i do find learning math fun and interesting. in my free time i play basketball, spendtime with friends, and try to work on projects that genuinely interests me',

    position: {
      column: '1 / -1',
      row: '1',
      width: '100%',
      minHeight: '230px',
    },

    InTransition: 'opacity: 0; transform: translateX(-150px);',
    transition:
      'transition: opacity 1s ease-out, transform 1s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.3s ease, border-color 0.3s ease;',
  },
]

const SHOW_WHEN_VISIBLE = 0.2
const BOTTOM_MARGIN = '12%'

export function setAboutMeSection(): () => void {
  const rootElement = document.getElementById('aboutMeSection')
  const moreAMElement = document.getElementById('moreAM')

  if (!(rootElement instanceof HTMLElement)) {
    console.error('About Me section element not found.')
    return () => {}
  }

  if (!(moreAMElement instanceof HTMLElement)) {
    console.error('MoreAM section element not found.')
    return () => {}
  }

  const root: HTMLElement = rootElement
  const moreAM: HTMLElement = moreAMElement

  moreAM.before(root)


  // WHICH CARDS SHOW WHERE (use the ids from ABOUT_CARDS)
  const SIDE_IDS = ['about-background'] // next to the heading
  const BELOW_IDS = ['about-interests'] // full row below the heading and the card above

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

  // SECTION CONTENT
  root.innerHTML = `
    <div class="aboutme-layout">

      <header class="aboutme-heading">
        <h1 id="aboutmeheading">
          Hello, <br> I'm Andrew
        </h1>
      </header>

      <div class="aboutme-grid">
        ${pick(SIDE_IDS).map(cardHtml).join('')}
      </div>

      <div class="aboutme-grid aboutme-below">
        ${pick(BELOW_IDS).map(cardHtml).join('')}
      </div>

    </div>
  `

  // ANIMATION ELEMENTS
  const cards = root.querySelectorAll<HTMLElement>('.aboutme-card')
  const heading = root.querySelector<HTMLElement>('.aboutme-heading')

  const animatedElements = [
    ...(heading ? [heading] : []),
    ...Array.from(cards),
  ]

  // INTERSECTION OBSERVER
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        } else {
          entry.target.classList.remove('visible')
        }
      })
    },
    {
      threshold: SHOW_WHEN_VISIBLE,
      rootMargin: `0px 0px -${BOTTOM_MARGIN} 0px`,
    },
  )

  animatedElements.forEach((element) => {
    observer.observe(element)
  })

  // CLEANUP
  return () => {
    observer.disconnect()
    root.replaceChildren()
  }
}