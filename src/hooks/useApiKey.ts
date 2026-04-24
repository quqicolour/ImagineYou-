import { useState, useCallback } from 'react'

const STORAGE_KEY = 'imagineyou_api_key'

export function useApiKey() {
  const [apiKey, setApiKeyState] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEY) || ''
  })

  const setApiKey = useCallback((key: string) => {
    if (key) {
      localStorage.setItem(STORAGE_KEY, key)
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
    setApiKeyState(key)
  }, [])

  const hasApiKey = apiKey.length > 0

  return { apiKey, setApiKey, hasApiKey }
}
