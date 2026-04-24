import { useState, useCallback } from "react"
import { motion } from "framer-motion"
import { Toaster } from "./components/ui/toaster"
import { Header } from "./components/Header"
import { Starfield } from "./components/Starfield"
import { HeroSection } from "./components/HeroSection"
import { PromptInput } from "./components/PromptInput"
import { SettingsPanel } from "./components/SettingsPanel"
import { GenerateButton } from "./components/GenerateButton"
import { ImageGallery } from "./components/ImageGallery"
import { useApiKey } from "./hooks/useApiKey"
import { useImageHistory } from "./hooks/useImageHistory"
import { useImageGeneration } from "./hooks/useImageGeneration"
import type { ImageModel, ImageSize, ImageQuality } from "./types"

function App() {
  const { apiKey, setApiKey, hasApiKey } = useApiKey()
  const { history, addImages, deleteImage, clearHistory } = useImageHistory()
  const { generate, isGenerating, error, progress, setError } = useImageGeneration(apiKey)

  const [prompt, setPrompt] = useState("")
  const [model, setModel] = useState<ImageModel>("gpt-image-2")
  const [size, setSize] = useState<ImageSize>("1:1")
  const [quality, setQuality] = useState<ImageQuality>("auto")
  const [n, setN] = useState(1)

  const handleGenerate = useCallback(async () => {
    setError(null)
    if (!hasApiKey) {
      setError("请先点击右上角钥匙图标设置 OpenAI API Key")
      return
    }
    if (!prompt.trim()) {
      setError("请输入提示词")
      return
    }
    const images = await generate({ prompt, model, size, quality, n })
    if (images.length > 0) {
      addImages(images)
    }
  }, [prompt, model, size, quality, n, generate, addImages, hasApiKey, setError])

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased relative">
      {/* 动态星空背景 */}
      <Starfield />

      {/* 主内容 */}
      <div className="relative z-10">
        <Header apiKey={apiKey} onSaveApiKey={setApiKey} />

        <main className="pb-20">
          {/* Hero 区域 */}
          <HeroSection />

          {/* 生成控制面板 */}
          <section className="container max-w-3xl px-4 mx-auto">
            <div className="relative">
              {/* 面板背景 */}
              <div className="absolute -inset-4 bg-gradient-to-b from-violet-500/[0.03] to-transparent rounded-3xl" />

              <div className="relative space-y-6">
                <PromptInput value={prompt} onChange={setPrompt} />
                <SettingsPanel
                  model={model}
                  size={size}
                  quality={quality}
                  n={n}
                  onModelChange={setModel}
                  onSizeChange={setSize}
                  onQualityChange={setQuality}
                  onNChange={setN}
                />
                <GenerateButton
                  isGenerating={isGenerating}
                  progress={progress}
                  disabled={!prompt.trim()}
                  onClick={handleGenerate}
                />

                {/* 错误提示 */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-sm"
                  >
                    <div className="font-medium text-destructive mb-1">生成失败</div>
                    <div className="text-destructive/80 whitespace-pre-line">{error}</div>
                    {error.includes('CORS') || error.includes('网络') || error.includes('blocked') ? (
                      <div className="mt-3 text-xs text-destructive/60 space-y-1">
                        <p>💡 解决方法：</p>
                        <p>1. 确保使用 <code className="bg-destructive/10 px-1 py-0.5 rounded">npm run dev</code> 启动（Vite 代理已配置）</p>
                        <p>2. 如果在中国大陆，需要使用网络代理/VPN 访问 OpenAI API</p>
                        <p>3. 确认 API Key 有效且有足够余额</p>
                      </div>
                    ) : null}
                  </motion.div>
                )}
              </div>
            </div>
          </section>

          {/* 分隔线 */}
          {history.length > 0 && (
            <div className="container max-w-7xl px-4 mx-auto mt-16 mb-8">
              <div className="h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />
            </div>
          )}

          {/* 画廊区域 */}
          <section className="container px-4 mx-auto max-w-7xl">
            <ImageGallery
              images={history}
              onDelete={deleteImage}
              onClearAll={clearHistory}
            />
          </section>
        </main>

        {/* 页脚 */}
        <footer className="relative border-t border-border/30 py-8 text-center">
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent pointer-events-none" />
          <div className="relative">
            <p className="text-sm text-muted-foreground/50">
              ImagineYou — 使用 OpenAI 最新图像生成技术
            </p>
            <p className="text-xs text-muted-foreground/30 mt-1">
              在星空中创造属于你的视觉艺术
            </p>
          </div>
        </footer>
      </div>

      <Toaster />
    </div>
  )
}

export default App
