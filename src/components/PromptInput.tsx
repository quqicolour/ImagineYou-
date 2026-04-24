import { Sparkles } from "lucide-react"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

interface PromptInputProps {
  value: string
  onChange: (value: string) => void
}

const quickTags = [
  { label: "赛博朋克", prompt: "赛博朋克风格的城市夜景，霓虹灯光，未来主义建筑，雨天街道，高清细节" },
  { label: "水彩画", prompt: "水彩画风格，柔和色彩，梦幻风景，晕染效果，艺术插画" },
  { label: "像素艺术", prompt: "像素艺术风格，复古游戏画面，8-bit 色彩，简洁可爱" },
  { label: "写实照片", prompt: "超写实照片风格，专业摄影，自然光线，极高细节，8K 画质" },
  { label: "二次元", prompt: "日系动漫风格，精美角色设计，柔和光影，高品质插画" },
  { label: "油画", prompt: "古典油画风格，厚重笔触，文艺复兴，暖色调，博物馆级画质" },
  { label: "极简主义", prompt: "极简主义设计，简洁线条，大量留白，现代美学，高级感" },
  { label: "科幻", prompt: "科幻场景，太空飞船，异星地表，宏大构图，电影级渲染" },
  { label: "水墨画", prompt: "中国水墨画风格，山水意境，黑白灰调，留白艺术，东方美学" },
  { label: "蒸汽波", prompt: "蒸汽波风格，粉色紫色渐变，复古电脑界面， palm tree，日落海滩" },
]

export function PromptInput({ value, onChange }: PromptInputProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-5"
    >
      {/* 输入框 */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-pink-500/20 rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 blur-sm" />
        <div className="relative">
          <Textarea
            placeholder="描述你想要生成的画面，越详细效果越好..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="min-h-[140px] text-base leading-relaxed rounded-2xl border-2 border-border/50 bg-background/60 backdrop-blur-sm px-5 py-4 focus:border-violet-500/40 focus:bg-background/80 transition-all resize-none shadow-sm"
          />
          <Sparkles className="absolute right-4 top-4 h-5 w-5 text-muted-foreground/30 group-focus-within:text-violet-400/60 transition-colors" />
        </div>
      </div>

      {/* 快速标签 */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground/60 uppercase tracking-wider">
          快速灵感
        </p>
        <div className="flex flex-wrap gap-2">
          {quickTags.map((tag, index) => (
            <motion.div
              key={tag.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.3 + index * 0.04 }}
            >
              <Badge
                variant="outline"
                className="cursor-pointer hover:bg-violet-500/10 hover:text-violet-500 hover:border-violet-500/30 dark:hover:text-violet-400 transition-all px-3 py-1.5 text-xs font-normal border-border/40"
                onClick={() => onChange(tag.prompt)}
              >
                {tag.label}
              </Badge>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
