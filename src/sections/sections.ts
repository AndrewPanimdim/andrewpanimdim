import { setAboutMeSection } from './aboutmesection.ts'

export function initsectionone(): void {
  const container = document.getElementById('sectionone')
  if (!container) return

  container.innerHTML = `
  


  `

  setAboutMeSection()

}



export function initsectiontwo(): void {
  const container = document.getElementById('sectiontwo')
  if (!container) return

  container.innerHTML = `
  
  SECTION TWO TOOO
  
  `
}