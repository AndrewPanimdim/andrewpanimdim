const MOBILE_QUERY = '(max-width: 868px)'

const CV_URL = 'https://andrewpanimdim.vercel.app/api/cv/view'

export function initDeviceRedirect(): () => void {
  const mediaQuery = window.matchMedia(MOBILE_QUERY)

  function checkDevice(): void {
    if (mediaQuery.matches) {
      window.location.replace(CV_URL)
    }
  }

  checkDevice()

  mediaQuery.addEventListener('change', checkDevice)

  return () => {
    mediaQuery.removeEventListener('change', checkDevice)
  }
}