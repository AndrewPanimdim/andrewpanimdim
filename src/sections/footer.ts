export function footer(): void {
  const rootinfo = document.querySelector<HTMLElement>('#footer')

  if (!rootinfo) throw new Error('Missing #footer element')

  rootinfo.innerHTML = `
    <header class="moream-subinfo-heading">
      <h1>
        
      </h1>
    </header>
  `
}



