import { useEffect, useState } from "react"

export function useLS<T>(key: string, init: T) {
  const [v, setV] = useState<T>(() => {
    try {
      const s = localStorage.getItem("lsd:" + key)
      return s ? (JSON.parse(s) as T) : init
    } catch {
      return init
    }
  })
  useEffect(() => localStorage.setItem("lsd:" + key, JSON.stringify(v)), [key, v])
  return [v, setV] as const
}

export const fmt = (n: number) => String(n).replace(".", ",")
