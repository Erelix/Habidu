import { useState, useCallback } from 'react'

export interface RouterState {
  pathname: string
  searchParams: URLSearchParams
}

export function useRouter(initialPathname: string = '/') {
  const [pathname, setPathname] = useState(initialPathname)

  const router = {
    pathname,
    searchParams: new URLSearchParams(),
    navigate: useCallback((path: string) => {
      setPathname(path)
      window.history.pushState(null, '', path)
    }, []),
  }

  return router
}
