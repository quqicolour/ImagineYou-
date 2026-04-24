import { motion } from "framer-motion"
import { Images, Sparkles } from "lucide-react"

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center justify-center py-24 text-center"
    >
      {/* 装饰性背景 */}
      <div className="relative">
        <div className="absolute inset-0 bg-violet-500/10 rounded-full blur-3xl scale-150" />
        <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/10">
          <Images className="h-12 w-12 text-violet-400/40" />
        </div>
      </div>

      <h3 className="mt-8 text-xl font-semibold text-foreground/80">
        还没有生成图片
      </h3>
      <p className="mt-3 max-w-sm text-sm text-muted-foreground/60 leading-relaxed">
        在上方输入创意描述，点击生成按钮，AI 将在星空中为你创造独一无二的视觉艺术
      </p>

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="mt-6"
      >
        <Sparkles className="h-5 w-5 text-violet-400/40" />
      </motion.div>
    </motion.div>
  )
}
