import { useState, useCallback, useEffect } from 'react'
import type { GeneratedImage } from '@/types'

const STORAGE_KEY = 'imagineyou_history'
const MAX_HISTORY = 50

function loadHistory(): GeneratedImage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as GeneratedImage[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveHistory(history: GeneratedImage[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
}

export function useImageHistory() {
  const [history, setHistory] = useState<GeneratedImage[]>(loadHistory)

  useEffect(() => {
    saveHistory(history)
  }, [history])

  const addImages = useCallback((images: GeneratedImage[]) => {
    setHistory((prev) => {
      const updated = [...images, ...prev].slice(0, MAX_HISTORY)
      return updated
    })
  }, [])

  const deleteImage = useCallback((id: string) => {
    setHistory((prev) => prev.filter((img) => img.id !== id))
  }, [])

  const clearHistory = useCallback(() => {
    setHistory([])
  }, [])

  return { history, addImages, deleteImage, clearHistory }
}
