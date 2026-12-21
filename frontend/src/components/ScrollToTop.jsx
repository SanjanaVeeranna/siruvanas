import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Every page change starts at the top (unless the link points to an #anchor).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (hash) return
    // 'instant' skips the site's smooth-scroll, which would otherwise glide from wherever you were
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}
