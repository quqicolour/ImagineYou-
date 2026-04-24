import type { GenerationParams, GeneratedImage, ImageModel } from '@/types'
import { SIZE_MAP } from '@/types'
import { generateId } from './utils'

// 开发时通过 Vite 代理访问 OpenAI API
// 生产环境需用户自行配置反向代理或使用支持 CORS 的 API 网关
const API_BASE = '/api/openai'

function mapQualityForModel(quality: string, model: ImageModel): string {
  if (model === 'dall-e-3') {
    if (quality === 'high') return 'hd'
    return 'standard'
  }
  return quality
}

function getImageUrl(item: { url?: string; b64_json?: string }): string {
  if (item.url) return item.url
  if (item.b64_json) return `data:image/png;base64,${item.b64_json}`
  return ''
}

export async function generateImages(
  params: GenerationParams,
  apiKey: string
): Promise<GeneratedImage[]> {
  const apiSize = SIZE_MAP[params.size].apiSize
  const apiQuality = mapQualityForModel(params.quality, params.model)

  const body: Record<string, unknown> = {
    model: params.model,
    prompt: params.prompt,
    n: params.n,
    size: apiSize,
    quality: apiQuality,
  }

  // DALL-E 3 支持返回 URL，gpt-image 系列默认返回 base64
  if (params.model === 'dall-e-3') {
    body.response_format = 'url'
  }

  let response: Response
  try {
    response = await fetch(`${API_BASE}/images/generations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    })
  } catch (networkError) {
    const err = networkError instanceof Error ? networkError : new Error(String(networkError))
    // 检测 CORS / 网络阻断错误
    if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
      throw new Error(
        '网络请求被阻止。可能原因：\n1. OpenAI API 在您所在地区不可用\n2. 浏览器 CORS 限制（请使用 Vite 代理或后端转发）\n3. 网络连接问题'
      )
    }
    throw err
  }

  if (!response.ok) {
    let errorMessage = `请求失败: ${response.status}`
    try {
      const error = await response.json()
      if (error.error?.message) {
        errorMessage = error.error.message
      } else if (error.message) {
        errorMessage = error.message
      }
    } catch {
      // 响应体不是 JSON
      const text = await response.text().catch(() => '')
      if (text) errorMessage = text
    }
    throw new Error(errorMessage)
  }

  const data = await response.json()
  const now = Date.now()

  return data.data.map(
    (item: { url?: string; b64_json?: string; revised_prompt?: string }) => ({
      id: generateId(),
      url: getImageUrl(item),
      prompt: params.prompt,
      revisedPrompt: item.revised_prompt,
      size: params.size,
      quality: params.quality,
      model: params.model,
      createdAt: now,
    })
  )
}
