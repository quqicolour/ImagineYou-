import { useState } from "react"
import { motion } from "framer-motion"
import { Download, Trash2, ImageIcon, Maximize2 } from "lucide-react"
import type { GeneratedImage } from "@/types"
import { SIZE_MAP } from "@/types"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { downloadImage, formatDate } from "@/lib/utils"

interface ImageCardProps {
  image: GeneratedImage
  index: number
  onDelete: (id: string) => void
}

export function ImageCard({ image, index, onDelete }: ImageCardProps) {
  const [loaded, setLoaded] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)
  const ratio = SIZE_MAP[image.size]?.ratio || '1/1'

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/80 backdrop-blur-sm shadow-sm hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-500"
      >
        {/* 图片区域 - 按实际比例 */}
        <div
          className="relative w-full overflow-hidden bg-muted/50 cursor-pointer"
          style={{ aspectRatio: ratio }}
          onClick={() => setPreviewOpen(true)}
        >
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Skeleton className="absolute inset-0 rounded-none" />
              <ImageIcon className="h-10 w-10 text-muted-foreground/30 animate-pulse" />
            </div>
          )}
          <img
            src={image.url}
            alt={image.prompt}
            className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setLoaded(true)}
            loading="lazy"
          />

          {/* 悬浮遮罩 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

          {/* 悬浮操作按钮 */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <Button
              size="icon"
              variant="secondary"
              className="bg-white/20 backdrop-blur-md text-white border-0 hover:bg-white/40 mr-2"
              onClick={(e) => {
                e.stopPropagation()
                setPreviewOpen(true)
              }}
            >
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>

          {/* 底部信息栏 */}
          <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="secondary"
                className="flex-1 bg-white/20 backdrop-blur-md text-white border-0 hover:bg-white/30 text-xs"
                onClick={(e) => {
                  e.stopPropagation()
                  downloadImage(image.url, `imagineyou-${image.id}.png`)
                }}
              >
                <Download className="mr-1 h-3.5 w-3.5" />
                下载
              </Button>
              <Button
                size="sm"
                variant="destructive"
                className="bg-red-500/70 backdrop-blur-md hover:bg-red-600/80 px-2"
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(image.id)
                }}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* 比例标签 */}
          <div className="absolute top-3 right-3">
            <span className="px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-md text-white text-[10px] font-medium">
              {image.size}
            </span>
          </div>
        </div>

        {/* 提示词信息 */}
        <div className="p-4">
          <p className="text-sm text-foreground/80 line-clamp-2 leading-relaxed">
            {image.prompt}
          </p>
          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground/60">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-500/60" />
              {image.quality === 'high' ? '高清' : '标准'}
            </span>
            <span>{formatDate(image.createdAt)}</span>
          </div>
        </div>
      </motion.div>

      {/* 大图预览 */}
      {previewOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setPreviewOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
            className="relative max-w-5xl max-h-[90vh] w-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={image.url}
              alt={image.prompt}
              className="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl"
            />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              <Button
                size="sm"
                className="bg-white/20 backdrop-blur-md text-white border-0 hover:bg-white/30"
                onClick={() => downloadImage(image.url, `imagineyou-${image.id}.png`)}
              >
                <Download className="mr-1 h-4 w-4" />
                下载图片
              </Button>
            </div>
          </motion.div>
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-4 right-4 text-white hover:bg-white/10"
            onClick={() => setPreviewOpen(false)}
          >
            <span className="text-2xl leading-none">&times;</span>
          </Button>
        </motion.div>
      )}
    </>
  )
}
