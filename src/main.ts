
import './global.css'
import './css/aboutmesections.css'
import './css/experience.css'
import './css/moream.css'
import './css/projectssection.css'
import './css/home.css'

import './css/sections.css'


import './sections/terminal/terminal.css'
import './css/images.css'

import { initDeviceRedirect } from './sections/device.ts'

import { initTerminal } from './sections/terminal/terminal.ts'

//import { setupAboutMe } from './sections/aboutme.ts'
//aimport { setupFloat } from './sections/float.ts'
//import { setupHello } from './sections/hello.ts'

import { footer } from './sections/footer.ts'
import { initCurserTrack } from './sections/cursortrack.ts'
import { initTopNav } from './sections/topnav'
import { initGithubBadge } from './sections/githubbadge.ts'
import { initScrollDelay } from './sections/scrolldelay.ts'

import { setAboutMeSection } from './sections/aboutmesection.ts'
//import { setExperienceSection } from './sections/experiencesection.ts'
import { setmoreaboutme, setmoreaboutmeinfo, setmoreaboutmesubinfo, setmoreaboutmeinfoTWO } from './sections/moreAM.ts'//import { setupDivScrollAnimation } from './sections/backgroundanimationscroll.ts'




//import { setBuiltof } from './sections/builtof.ts'

import { initsectionone, initsectiontwo } from './sections/sections.ts'

//import { setupFlower } from './sections/flower'




// =========================
// APPLICATION INITIALIZATION
// =========================

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('Missing #app element in index.html')
}

// =========================
// HTML STRUCTURE
// =========================

app.innerHTML = `
  <main>

    <div id="hello">hello world</div>

    <div id="sectionone"></div>


    <div class="aboutme-page-layout">

      <section id="aboutMeSection"></section>

    </div>





    <div id="flower"></div>

    <div id="aboutme"></div>
  
    <div id="built-of"></div>

    <div id="github"></div>



      <div id="moream-heading">

        <section id="moream-info"></section>

        <section id="moream-subinfo"></section>

        <section id="moream-infoONE"></section>

        
        <section id="moream-infoTWO">info twooo</section>

      </div>



      <section id="moreAM"></section>

      <section id="experiencesection"></section>

    

      
    <div id="sectiontwo">SECTION TWO</div>
    


    <div id="name"></div>

    <div id="float" class="liquid-glass">float</div>



    

    <div id="footer"> foterrrerere</div>

  </main>
`

// =========================
// GENERAL SETUP
// =========================

//setupFloat()
//setupAboutMe()

initDeviceRedirect()

initsectionone()


initsectiontwo()


const cleanupTerminal = initTerminal()

initCurserTrack()



//setupHello()

//setupGitHubprofile(); on hold muna tong github profile fetching component


// Initialize navbar and retain its cleanup function.
const cleanupTopNav = initTopNav()

// Initialize scroll behavior.
initScrollDelay()

// =========================
// PORTFOLIO SECTIONS
// =========================

setAboutMeSection()
setmoreaboutmeinfo()
setmoreaboutmesubinfo()

const cleanupMoreAM = setmoreaboutme()

//setExperienceSection()
//setupFlower()

// =========================
// IMAGE COMPONENT
// =========================


// =========================
// OTHER COMPONENTS
// =========================

initGithubBadge()
//setupDivScrollAnimation()

//setBuiltof()

footer()

// =========================
// VITE HOT MODULE REPLACEMENT
// =========================

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    cleanupTopNav()
    cleanupMoreAM()
    cleanupTerminal()
  })
}