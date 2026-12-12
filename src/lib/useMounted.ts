import { useCallback, useEffect, useRef } from 'react'

/** Возвращает функцию, которая говорит, смонтирован ли ещё компонент. */
export function useMounted() {
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])
  return useCallback(() => mounted.current, [])
}
