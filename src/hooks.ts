import { useEffect, useState } from 'react'

// Começa em false no servidor e no primeiro render do cliente, para a hidratação bater.
export function useMedia(query: string) {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])

  return matches
}

export const useReducedMotionSafe = () => useMedia('(prefers-reduced-motion: reduce)')
