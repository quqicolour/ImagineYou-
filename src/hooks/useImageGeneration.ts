import { useState, useCallback } from 'react'
import type { GenerationParams, GeneratedImage } from '@/types'
import { generateImages } from '@/lib/openai'

export function useImageGeneration(apiKey: string) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)

  const generate = useCallback(
    async (params: GenerationParams): Promise<GeneratedImage[]> => {
      if (!apiKey) {
        setError('请先设置 OpenAI API Key')
        return []
      }
      if (!params.prompt.trim()) {
        setError('请输入提示词')
        return []
      }

      setIsGenerating(true)
      setError(null)
      setProgress(0)

      try {
        const interval = setInterval(() => {
          setProgress((p) => Math.min(p + Math.random() * 15, 90))
        }, 500)

        const images = await generateImages(params, apiKey)

        clearInterval(interval)
        setProgress(100)
        setTimeout(() => setProgress(0), 500)
        return images
      } catch (err) {
        const message = err instanceof Error ? err.message : '生成失败，请重试'
        setError(message)
        return []
      } finally {
        setIsGenerating(false)
      }
    },
    [apiKey]
  )

  return { generate, isGenerating, error, progress, setError }
}
