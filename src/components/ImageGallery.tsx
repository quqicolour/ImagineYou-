import { motion, AnimatePresence } from "framer-motion"
import { ImageCard } from "./ImageCard"
import { EmptyState } from "./EmptyState"
import type { GeneratedImage } from "@/types"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ImageGalleryProps {
  images: GeneratedImage[]
  onDelete: (id: string) => void
  onClearAll?: () => void
}

export function ImageGallery({ images, onDelete, onClearAll }: ImageGalleryProps) {
  if (images.length === 0) {
    return <EmptyState />
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="space-y-8"
    >
      {/* 标题栏 */}
      <div className="flex items-center justify-between border-b border-border/40 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1 rounded-full bg-gradient-to-b from-violet-500 to-fuchsia-500" />
          <div>
            <h2 className="text-2xl font-bold tracking-tight">生成结果</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              共 {images.length} 张作品
            </p>
          </div>
        </div>
        {onClearAll && images.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            onClick={onClearAll}
          >
            <Trash2 className="mr-1.5 h-4 w-4" />
            清空历史
          </Button>
        )}
      </div>

      {/* 图片网格 - 使用 masonry 风格的自适应布局 */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
        <AnimatePresence mode="popLayout">
          {images.map((image, index) => (
            <div key={image.id} className="break-inside-avoid">
              <ImageCard
                image={image}
                index={index}
                onDelete={onDelete}
              />
            </div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}
