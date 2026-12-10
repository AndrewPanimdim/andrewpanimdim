
type FileNode = {
  type: 'file'
  content: string
}

type DirectoryNode = {
  type: 'directory'
  children: Record<string, FSNode>
}

type FSNode = FileNode | DirectoryNode

const file = (content: string): FileNode => ({
  type: 'file',
  content
})

const directory = (children: Record<string, FSNode>): DirectoryNode => ({
  type: 'directory',
  children
})

// =====================================================
// VIRTUAL FILE SYSTEM
// =====================================================

const FILE_SYSTEM: DirectoryNode = directory({
  home: directory({
    andrew: directory({
      'aboutme.txt': file(
        'Hello, I am Andrew Panimdim.\n' +
        'A Computer Science student at National University - Asia Pacific College.\n' +
        'I enjoy building and learning about software.'
      ),

      'skills.txt': file(
        'Programming:\n' +
        '- JavaScript\n' +
        '- Python\n' +
        '- HTML / CSS\n\n' +
        'Interests:\n' +
        '- Basketball\n' +
        '- Coffee\n' +
        '- Music\n' +
        '- Cybersecurity\n' +
        '- Artificial Intelligence\n' +
        '- Web Development '
        
      ),

      'contact.txt': file(
        'GitHub: github.com/AndrewPanimdim\n' +
        'Portfolio: andrewpanimdim.vercel.app'
      ),

      projects: directory({
        'websitepractice.txt': file(
          'Websitepractice\n\n' +
          'A little website practice built to experiment and learn JavaScript, CSS/HTML .\n' +
          'Stack: TypeScript, Vite, HTML, CSS. \n' +
          '\nRepository: AndrewPanimdim/practicewebsite'
        ),

        'nroute.txt': file(
          'NRoute\n\n' +
          'A data structures and algorithms project that uses 3 algorithm to find the best path to a sequence of stops, mainly focusing on the application of pathfinding algorithms\n' +
          
          '\nStack:  Backend: Python (Flask, Flask-CORS) Frontend: HTML, CSS, JavaScript (Leaflet.js for maps) Routing/Geocoding: OSRM (router.project-osrm.org), Nominatim (OpenStreetMap) Deployment: Render (render.yaml) \n' +
          '\nRepository: AndrewPanimdim/nroute'

        ),

        'asl-reader.txt': file(
          'ASL Reader\n\n' +
          'A little experiment sign language recognition project that uses hand landmarks.\n' +
          '\nStack: Python and Machine Learning.' +
          '\nRepository: AndrewPanimdim/mini-ASL-reader-ML-'

        ),

        'Chat-Cache.txt': file(
          'Chat-cache\n\n' +
          'A little experiment inspired from omegle.\n' +
          '\nStack: JavaScript, CSS/HTML.' +
          '\nRepository: AndrewPanimdim/chat-cache'

        )

      })
    })
  })
})

const START_PATH = ['home', 'andrew']

// =====================================================
// FILE SYSTEM HELPERS
// =====================================================

function getDirectory(
  path: string[],
  root: DirectoryNode = FILE_SYSTEM
): DirectoryNode | undefined {
  let current = root

  for (const part of path) {
    const next = current.children[part]

    if (!next || next.type !== 'directory') {
      return undefined
    }

    current = next
  }

  return current
}

function resolvePath(
  currentPath: string[],
  target: string
): string[] | undefined {
  if (!target || target === '~') {
    return [...START_PATH]
  }

  const startingPath = target.startsWith('/')
    ? []
    : [...currentPath]

  const parts = target.split('/')
  const resolved = [...startingPath]

  for (const part of parts) {
    if (!part || part === '.') continue

    if (part === '~') {
      resolved.length = 0
      resolved.push(...START_PATH)
      continue
    }

    if (part === '..') {
      resolved.pop()
      continue
    }

    resolved.push(part)
  }

  return getDirectory(resolved) ? resolved : undefined
}

function resolveFile(
  currentPath: string[],
  target: string
): FSNode | undefined {
  if (!target) return undefined

  const parts = target.startsWith('/')
    ? target.split('/').filter(Boolean)
    : [...currentPath, ...target.split('/')]

  const resolved: string[] = []

  for (const part of parts) {
    if (!part || part === '.') continue

    if (part === '~') {
      resolved.length = 0
      resolved.push(...START_PATH)
      continue
    }

    if (part === '..') {
      resolved.pop()
      continue
    }

    resolved.push(part)
  }

  const name = resolved.pop()

  if (!name) return undefined

  const parent = getDirectory(resolved)

  return parent?.children[name]
}

function isFile(node: FSNode | undefined): node is FileNode {
  return node?.type === 'file'
}

function getPrompt(path: string[]): string {
  const location = path.join('/') || '/'
  return `andrew@portfolio:${location}$`
}

// =====================================================
// TERMINAL
// =====================================================

export function initTerminal(): () => void {
  const existing = document.querySelector('#portfolio-terminal')

  if (existing) return () => {}

  let currentPath = [...START_PATH]
  let history: string[] = []
  let historyIndex = 0

  let expanded = false
  let dragging = false

  // Tracks whether the terminal has ever been dragged.
  let hasBeenDragged = false

  let previousBounds: {
    left: number
    top: number
    width: number
    height: number
  } | null = null

  const terminal = document.createElement('section')
  terminal.id = 'portfolio-terminal'

  terminal.innerHTML = `
    <div class="terminal-header">
      <div class="terminal-title">
        <span class="terminal-indicator"></span>
        <span>andrew@portfolio: ~</span>
      </div>

      <div class="terminal-controls">
        <button type="button" class="terminal-expand" aria-label="Maximize" title="Maximize">□</button>
        <button type="button" class="terminal-close" aria-label="Close" title="Close">×</button>
      </div>
    </div>

    <div class="terminal-body">
      <div class="terminal-output"></div>

      <form class="terminal-input-line">
        <label class="terminal-prompt"></label>
        <input
          class="terminal-input"
          type="text"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          aria-label="Terminal command"
        />
      </form>
    </div>
  `

  // =====================================================
  // TERMINAL LAUNCHER
  // =====================================================

  const launcher = document.createElement('button')

  launcher.type = 'button'
  launcher.className = 'terminal-launcher'
  launcher.textContent = '>_ Terminal'
  launcher.setAttribute('aria-label', 'Open terminal')
  launcher.hidden = true

  document.body.append(terminal, launcher)

  // =====================================================
  // ELEMENT REFERENCES
  // =====================================================

  const header = terminal.querySelector<HTMLElement>('.terminal-header')!
  const body = terminal.querySelector<HTMLElement>('.terminal-body')!
  const output = terminal.querySelector<HTMLElement>('.terminal-output')!

  const form = terminal.querySelector<HTMLFormElement>('.terminal-input-line')!
  const input = terminal.querySelector<HTMLInputElement>('.terminal-input')!
  const prompt = terminal.querySelector<HTMLElement>('.terminal-prompt')!

  const expandButton = terminal.querySelector<HTMLButtonElement>(
    '.terminal-expand'
  )!

  const closeButton = terminal.querySelector<HTMLButtonElement>(
    '.terminal-close'
  )!

  // =====================================================
  // OUTPUT AND PROMPT
  // =====================================================

  function print(content: string, className = ''): void {
    const line = document.createElement('div')

    line.className = `terminal-line ${className}`
    line.textContent = content

    output.appendChild(line)
    body.scrollTop = body.scrollHeight
  }

  function updatePrompt(): void {
    prompt.textContent = getPrompt(currentPath)

    const title = header.querySelector('.terminal-title span:last-child')

    if (title) {
      title.textContent = `andrew@portfolio: ${currentPath.join('/')}`
    }
  }

  // =====================================================
  // WINDOW POSITION AND STATE
  // =====================================================

  function resetPosition(): void {
    terminal.classList.remove('expanded')

    expanded = false
    previousBounds = null

    terminal.style.left = '50%'
    terminal.style.top = '64px'
    terminal.style.right = 'auto'
    terminal.style.bottom = 'auto'
    terminal.style.width = ''
    terminal.style.height = ''
    terminal.style.transform = 'translateX(-50%)'

    expandButton.textContent = '□'
    expandButton.setAttribute('aria-label', 'Maximize')
    expandButton.title = 'Maximize'
  }

  function openTerminal(): void {
    resetPosition()

    terminal.classList.remove('terminal-hidden')
    launcher.hidden = true

    input.focus()
  }

  function closeTerminal(): void {
    dragging = false

    resetPosition()

    terminal.classList.add('terminal-hidden')
    launcher.hidden = false
  }

  // =====================================================
  // COMMAND EXECUTION
  // =====================================================

  function execute(rawCommand: string): void {
    const command = rawCommand.trim()

    if (!command) return

    history.push(command)
    historyIndex = history.length

    print(`${getPrompt(currentPath)} ${command}`, 'terminal-command')

    const [name, ...args] = command.split(/\s+/)
    const argument = args.join(' ')

    switch (name.toLowerCase()) {
      case 'help':
        print(
          'Available commands:\n' +
          '  help       Show available commands\n' +
          '  whoami     Show current user\n' +
          '  pwd        Show current directory\n' +
          '  ls         List files and folders\n' +
          '  cd         Change directory\n' +
          '  cat        Read a file\n' +
          '  clear      Clear terminal\n' +
          '  history    Show command history\n' +
          '  echo       Print text\n' +
          '  date       Show current date\n' +
          '  exit       Hide terminal'
        )
        break

      case 'whoami':
        print('hello, i am Andrew')
        break

      case 'pwd':
        print('/' + currentPath.join('/'))
        break

      case 'ls': {
        const target = argument
          ? resolvePath(currentPath, argument)
          : currentPath

        if (!target) {
          print(`ls: cannot access '${argument}': directory not found`, 'terminal-error')
          break
        }

        const dir = getDirectory(target)

        if (!dir) {
          print('ls: not a directory', 'terminal-error')
          break
        }

        const entries = Object.entries(dir.children)

        if (!entries.length) {
          print('(empty directory)')
          break
        }

        for (const [entryName, node] of entries) {
          print(
            node.type === 'directory'
              ? `${entryName}/`
              : entryName,

            node.type === 'directory'
              ? 'terminal-directory'
              : 'terminal-file'
          )
        }

        break
      }

      case 'cd': {
        const target = resolvePath(currentPath, argument)

        if (!target) {
          print(`cd: no such directory: ${argument}`, 'terminal-error')
          break
        }

        currentPath = target
        updatePrompt()

        break
      }

      case 'cat': {
        if (!argument) {
          print('Usage: cat filename', 'terminal-error')
          break
        }

        const node = resolveFile(currentPath, argument)

        if (!node) {
          print(`cat: ${argument}: file not found`, 'terminal-error')
          break
        }

        if (!isFile(node)) {
          print(`cat: ${argument}: is a directory`, 'terminal-error')
          break
        }

        print(node.content)

        break
      }

      case 'clear':
        output.replaceChildren()
        break

      case 'history':
        history.forEach((item, index) => {
          print(`${index + 1}  ${item}`)
        })
        break

      case 'echo':
        print(argument)
        break

      case 'date':
        print(new Date().toString())
        break

      case 'exit':
        closeTerminal()
        break

      default:
        print(
          `Permission denied: '${name}'.`,
          'terminal-error'
        )
    }
  }

  // =====================================================
  // INPUT
  // =====================================================

  form.addEventListener('submit', (event) => {
    event.preventDefault()

    const command = input.value

    input.value = ''

    execute(command)
    updatePrompt()

    if (!terminal.classList.contains('terminal-hidden')) {
      input.focus()
    }
  })

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault()

      if (historyIndex > 0) {
        historyIndex--
        input.value = history[historyIndex]
      }
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault()

      if (historyIndex < history.length - 1) {
        historyIndex++
        input.value = history[historyIndex]
      } else {
        historyIndex = history.length
        input.value = ''
      }
    }
  })

  // =====================================================
  // EXPAND / RESTORE / CLOSE
  // =====================================================

  expandButton.addEventListener('click', () => {
    if (!expanded) {
      const rect = terminal.getBoundingClientRect()

      previousBounds = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height
      }

      terminal.classList.add('expanded')

      terminal.style.left = ''
      terminal.style.top = ''
      terminal.style.right = ''
      terminal.style.bottom = ''
      terminal.style.width = ''
      terminal.style.height = ''
      terminal.style.transform = ''

      expanded = true

      expandButton.textContent = '❐'
      expandButton.setAttribute('aria-label', 'Restore')
      expandButton.title = 'Restore'
    } else {
      terminal.classList.remove('expanded')

      if (previousBounds) {
        terminal.style.left = `${previousBounds.left}px`
        terminal.style.top = `${previousBounds.top}px`
        terminal.style.right = 'auto'
        terminal.style.bottom = 'auto'

        terminal.style.width = `${previousBounds.width}px`
        terminal.style.height = `${previousBounds.height}px`

        terminal.style.transform = 'none'
      }

      expanded = false
      previousBounds = null

      expandButton.textContent = '□'
      expandButton.setAttribute('aria-label', 'Maximize')
      expandButton.title = 'Maximize'
    }

    input.focus()
  })

  closeButton.addEventListener('click', closeTerminal)

  launcher.addEventListener('click', openTerminal)

  // =====================================================
  // HIDE TERMINAL WHEN SCROLLING DOWN
  // ONLY IF IT HAS NEVER BEEN DRAGGED
  // =====================================================

  let lastScrollY = window.scrollY

 
  function handleScroll(): void {
    const currentScrollY = window.scrollY
    const scrollingDown = currentScrollY > lastScrollY

    const isAtTop = currentScrollY <= 5

    // Automatically show terminal when returning to hero section.
    if (isAtTop && !hasBeenDragged) {
      terminal.classList.remove('terminal-hidden')
      launcher.hidden = true
    }

    // Hide terminal when scrolling down if it has never been dragged.
    else if (
      scrollingDown &&
      !hasBeenDragged &&
      !expanded &&
      !terminal.classList.contains('terminal-hidden')
    ) {
      closeTerminal()
    }

    lastScrollY = currentScrollY
  }


  window.addEventListener('scroll', handleScroll, { passive: true })

  // =====================================================
  // DRAGGING
  // =====================================================

  let startX = 0
  let startY = 0

  let initialLeft = 0
  let initialTop = 0

  header.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || expanded) return

    if ((event.target as HTMLElement).closest('button')) {
      return
    }

    dragging = true

    const rect = terminal.getBoundingClientRect()

    startX = event.clientX
    startY = event.clientY

    initialLeft = rect.left
    initialTop = rect.top

    terminal.style.left = `${rect.left}px`
    terminal.style.top = `${rect.top}px`

    terminal.style.right = 'auto'
    terminal.style.bottom = 'auto'
    terminal.style.transform = 'none'

    header.setPointerCapture(event.pointerId)
  })

  header.addEventListener('pointermove', (event) => {
    if (!dragging) return

    const deltaX = event.clientX - startX
    const deltaY = event.clientY - startY

    // Remember if the terminal has ever been dragged.
    if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
      hasBeenDragged = true
    }

    const maxLeft = Math.max(
      0,
      window.innerWidth - terminal.offsetWidth
    )

    const maxTop = Math.max(
      0,
      window.innerHeight - terminal.offsetHeight
    )

    const left = Math.max(
      0,
      Math.min(
        maxLeft,
        initialLeft + deltaX
      )
    )

    const top = Math.max(
      0,
      Math.min(
        maxTop,
        initialTop + deltaY
      )
    )

    terminal.style.left = `${left}px`
    terminal.style.top = `${top}px`
  })

  function stopDragging(): void {
    dragging = false
  }

  header.addEventListener('pointerup', stopDragging)
  header.addEventListener('pointercancel', stopDragging)
  header.addEventListener('lostpointercapture', stopDragging)

  // =====================================================
  // RESPONSIVE WINDOW POSITION
  // =====================================================

  function handleResize(): void {
    if (
      expanded ||
      terminal.classList.contains('terminal-hidden')
    ) {
      return
    }

    if (
      terminal.style.left === '' ||
      terminal.style.left === '50%'
    ) {
      return
    }

    const maxLeft = Math.max(
      0,
      window.innerWidth - terminal.offsetWidth
    )

    const maxTop = Math.max(
      0,
      window.innerHeight - terminal.offsetHeight
    )

    const rect = terminal.getBoundingClientRect()

    const left = Math.min(
      maxLeft,
      Math.max(0, rect.left)
    )

    const top = Math.min(
      maxTop,
      Math.max(0, rect.top)
    )

    terminal.style.left = `${left}px`
    terminal.style.top = `${top}px`
  }

  window.addEventListener('resize', handleResize)

  // =====================================================
  // INITIALIZATION
  // =====================================================

  updatePrompt()

  print('Hello I\'m Andrew.')
  print('')
  print('Type "help" to see available commands.')
  print('')

  input.focus()

  const openTimeout = window.setTimeout(() => {
    if (
      terminal.isConnected &&
      !terminal.classList.contains('terminal-hidden')
    ) {
      input.focus()
    }
  }, 100)

  // =====================================================
  // CLEANUP
  // =====================================================

  return () => {
    window.clearTimeout(openTimeout)

    window.removeEventListener('resize', handleResize)
    window.removeEventListener('scroll', handleScroll)

    terminal.remove()
    launcher.remove()
  }
}
