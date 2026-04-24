import { motion } from "framer-motion"
import { Sparkles, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface GenerateButtonProps {
  isGenerating: boolean
  progress: number
  disabled?: boolean
  onClick: () => void
}

export function GenerateButton({
  isGenerating,
  progress,
  disabled,
  onClick,
}: GenerateButtonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="relative"
    >
      {/* 光晕效果 */}
      <div className="absolute -inset-1 bg-gradient-to-r from-violet-500/30 via-fuchsia-500/30 to-pink-500/30 rounded-2xl blur-md opacity-0 hover:opacity-100 transition-opacity duration-300" />

      <Button
        size="lg"
        disabled={isGenerating || disabled}
        onClick={onClick}
        className="relative w-full h-14 text-lg font-semibold rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 hover:from-violet-600 hover:via-fuchsia-600 hover:to-pink-600 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/40 transition-all overflow-hidden border-0"
      >
        {isGenerating ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            生成中...
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-5 w-5" />
            生成图片
          </>
        )}

        {/* 进度条 */}
        {isGenerating && (
          <motion.div
            className="absolute bottom-0 left-0 h-1 bg-white/40 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* 闪烁动画 */}
        {!isGenerating && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer" />
        )}
      </Button>
    </motion.div>
  )
}
