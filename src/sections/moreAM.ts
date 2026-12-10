
import { IMAGES, createImage } from './images'
import { initParallaxImages } from './parallax'

const GITHUB_USER = 'AndrewPanimdim'

interface Card {
  id: string
  projectId: string
  title: string
  gif: string
  repo?: string
  stack: string[]
}

const CARDS: Card[] = [
  {
    id: 'am-a',
    projectId: 'project-a',
    title: 'first year college practice',
    gif: 'a.gif',
    repo: 'practiceportfolio',
    stack: ['TypeScript', 'Vite', 'FastAPI'],
  },
  {
    id: 'am-b',
    projectId: 'project-b',
    title: 'grade 12 practice',
    gif: 'b.gif',
    repo: 'portfolio2',
    stack: ['Tech 1', 'Tech 2'],
  },
  {
    id: 'am-c',
    projectId: 'project-c',
    title: 'Data Structures and Algorithms Project',
    gif: 'nroutes.gif',
    repo: 'nroute',
    stack: ['Tech 1', 'Tech 2'],
  },
  {
    id: 'am-d',
    projectId: 'project-d',
    title: 'American Sign Language Reader',
    gif: 'asl.gif',
    repo: 'mini-ASL-reader-ML-',
    stack: ['Tech 1', 'Tech 2'],
  },
  {
    id: 'am-e',
    projectId: 'project-e',
    title: 'Appliance-Control',
    gif: 'a.gif',
    repo: 'appliance-control',
    stack: ['Tech 1', 'Tech 2'],
  },
]

const MAX_CHIPS = 4
const CACHE_MS = 60 * 60 * 1000
const SHOW_WHEN_VISIBLE = 0.2
const BOTTOM_MARGIN = '12%'

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
  })

  if (!res.ok) throw new Error(`GitHub answered ${res.status}`)

  return (await res.json()) as T
}

async function fetchStack(repo: string): Promise<string[]> {
  const key = `am-stack:${GITHUB_USER}/${repo}`

  try {
    const raw = localStorage.getItem(key)

    if (raw) {
      const cached = JSON.parse(raw) as {
        t: number
        stack: string[]
      }

      if (Date.now() - cached.t < CACHE_MS) {
        return cached.stack
      }
    }
  } catch {
    // Storage blocked or unreadable.
  }

  const api = `https://api.github.com/repos/${GITHUB_USER}/${repo}`

  const [info, langs] = await Promise.all([
    getJson<{ topics?: string[] }>(api),
    getJson<Record<string, number>>(`${api}/languages`),
  ])

  const languages = Object.entries(langs)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name]) => name)

  const unique = new Map<string, string>()

  for (const name of [...languages, ...(info.topics ?? [])]) {
    const lower = name.toLowerCase()

    if (!unique.has(lower)) {
      unique.set(lower, name)
    }
  }

  const stack = [...unique.values()].slice(0, MAX_CHIPS)

  try {
    localStorage.setItem(key, JSON.stringify({ t: Date.now(), stack }))
  } catch {
    // Storage blocked. Continue without caching.
  }

  return stack
}

// =========================
// STACK RENDERING
// =========================

function renderStack(list: HTMLElement, items: string[]): void {
  list.replaceChildren(
    ...items.slice(0, MAX_CHIPS).map((name) => {
      const li = document.createElement('li')
      li.textContent = name
      return li
    }),
  )
}

// =========================
// MORE ABOUT ME INFO
// =========================

export function setmoreaboutmeinfo(): void {
  const rootinfo = document.querySelector<HTMLElement>('#moream-info')

  if (!rootinfo) throw new Error('Missing #moream-info element')

  rootinfo.innerHTML = `
    <p>
      I like exploring and creating softwares, I am aspiring to persue career in Cybersecurity, Software Development and AI 
    </p>
  `
}

export function setmoreaboutmesubinfo(): void {
  const rootinfo = document.querySelector<HTMLElement>('#moream-subinfo')

  if (!rootinfo) throw new Error('Missing #moream-subinfo element')

  rootinfo.innerHTML = `
    <header class="moream-subinfo-heading">
      <h1>
        I enjoy building softwares.
      </h1>
    </header>
  `
}

export function setmoreaboutmeinfoONE(): void {
  const rootinfo = document.querySelector<HTMLElement>('#moream-infoONE')

  if (!rootinfo) throw new Error('Missing #moream-infoONE element')

  rootinfo.innerHTML = `
    <header class="moream-infoONE">
     
      <div> my experiences mainly revolves around personal projects and school works, but i guess my most prominent is a volunteering work for an Election in BARMM.     </div>

      </header>
  `
}

// =========================
// PROJECT CARDS
// =========================

export function setmoreaboutme(): () => void {

  // Automatically initialize info ONE.
  setmoreaboutmeinfoONE()

  const root = document.querySelector<HTMLElement>('#moreAM')

  if (!root) throw new Error('Missing #moreAM element')

  const base = import.meta.env.BASE_URL

  // =========================
  // MORE ABOUT ME IMAGES
  // =========================

  const imagesHtml = `
    <div class="moream-images">
      ${createImage(IMAGES[2])}
      ${createImage(IMAGES[3])}
    </div>
  `

  root.innerHTML = `
    ${imagesHtml}

    ${CARDS.map(
      (card) => `
        <a
          class="am-card am-project-link"
          id="${card.id}"
          href="${base}projects.html#${card.projectId}"
          aria-label="View ${card.title} project"
        >
          <div class="am-media">
            <img src="${base}gif/${card.gif}" alt="${card.title}" loading="lazy" />
            <span class="am-view-project">more</span>
          </div>

          <div class="am-info">
            <h2>${card.title}</h2>
            <ul class="am-stack"></ul>
          </div>
        </a>
      `,
    ).join('')}
  `

  // Initialize parallax for images inside #moreAM only.
  const cleanupParallax = initParallaxImages(root)

  let stopped = false

  // =========================
  // FETCH GITHUB STACKS
  // =========================

  for (const card of CARDS) {
    const list = root.querySelector<HTMLElement>(
      `#${card.id} .am-stack`,
    )

    if (!list) continue

    renderStack(list, card.stack)

    if (!card.repo) continue

    fetchStack(card.repo)
      .then((stack) => {
        if (!stopped && stack.length > 0) {
          renderStack(list, stack)
        }
      })
      .catch(() => {
        // Offline or rate-limited: keep fallback chips.
      })
  }

  // =========================
  // VISIBILITY OBSERVER
  // =========================

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle(
          'visible',
          entry.isIntersecting,
        )
      })
    },
    {
      threshold: SHOW_WHEN_VISIBLE,
      rootMargin: `0px 0px -${BOTTOM_MARGIN} 0px`,
    },
  )

  // =========================
  // SUBINFO HEADING OBSERVER
  // =========================

  const subinfoHeading = document.querySelector<HTMLElement>(
    '.moream-subinfo-heading',
  )

  const subinfoHeadingObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('visible', entry.isIntersecting)
      })
    },
    {
      threshold: 0,
      rootMargin: '0px 0px 400px 0px',
    },
  )

  if (subinfoHeading) {
    subinfoHeadingObserver.observe(subinfoHeading)
  }

  // Observe project cards.
  root.querySelectorAll<HTMLElement>('.am-card').forEach((card) => {
    observer.observe(card)
  })

  // Observe heading wrapper.
  const heading = document.querySelector<HTMLElement>('#moream-heading')
  if (heading) observer.observe(heading)

  // Observe main info.
  const info = document.querySelector<HTMLElement>('#moream-info')
  if (info) observer.observe(info)

  // Observe secondary info.
    // Observe secondary info.
  const subinfo = document.querySelector<HTMLElement>('#moream-subinfo')
  if (subinfo) observer.observe(subinfo)

  // Observe info ONE.
  const infoONE = document.querySelector<HTMLElement>('#moream-infoONE')
  if (infoONE) observer.observe(infoONE)

  // =========================
  // CLEANUP
  // =========================

  return () => {
    stopped = true
    observer.disconnect()
    subinfoHeadingObserver.disconnect()
    cleanupParallax()
    root.replaceChildren()
  }
}
