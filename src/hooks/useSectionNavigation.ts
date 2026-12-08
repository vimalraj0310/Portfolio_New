import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useSmoothScroll } from './smoothScroll'

/**
 * Navigate to a home-page section. On the home page it smooth-scrolls in
 * place; from any other route it navigates to "/#section" and the
 * ScrollManager scrolls once the page renders.
 */
export function useSectionNavigation() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { scrollTo } = useSmoothScroll()

  return useCallback(
    (sectionId: string) => {
      const hash = sectionId === 'top' ? '' : `#${sectionId}`
      if (pathname === '/') {
        if (sectionId === 'top') scrollTo(0)
        else scrollTo(`#${sectionId}`)
        window.history.replaceState(window.history.state, '', `/${hash}`)
      } else {
        navigate(`/${hash}`)
      }
    },
    [pathname, navigate, scrollTo],
  )
}
