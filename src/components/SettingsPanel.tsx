import { motion } from "framer-motion"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { ImageModel, ImageSize, ImageQuality } from "@/types"

interface SettingsPanelProps {
  model: ImageModel
  size: ImageSize
  quality: ImageQuality
  n: number
  onModelChange: (model: ImageModel) => void
  onSizeChange: (size: ImageSize) => void
  onQualityChange: (quality: ImageQuality) => void
  onNChange: (n: number) => void
}

export function SettingsPanel({
  model,
  size,
  quality,
  n,
  onModelChange,
  onSizeChange,
  onQualityChange,
  onNChange,
}: SettingsPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="grid grid-cols-2 gap-4 md:grid-cols-4"
    >
      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">模型</Label>
        <Select value={model} onValueChange={(v) => onModelChange(v as ImageModel)}>
          <SelectTrigger className="rounded-xl h-11 bg-background/80 backdrop-blur-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="gpt-image-2">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-500" />
                GPT Image 2
              </span>
            </SelectItem>
            <SelectItem value="gpt-image-1.5">GPT Image 1.5</SelectItem>
            <SelectItem value="gpt-image-1">GPT Image 1</SelectItem>
            <SelectItem value="dall-e-3">DALL·E 3</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">比例</Label>
        <Select value={size} onValueChange={(v) => onSizeChange(v as ImageSize)}>
          <SelectTrigger className="rounded-xl h-11 bg-background/80 backdrop-blur-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1:1">
              <span className="flex items-center gap-2">
                <span className="inline-block w-3 h-3 border border-current rounded-sm" />
                1:1 正方形
              </span>
            </SelectItem>
            <SelectItem value="9:16">
              <span className="flex items-center gap-2">
                <span className="inline-block w-2 h-3.5 border border-current rounded-sm" />
                9:16 竖屏
              </span>
            </SelectItem>
            <SelectItem value="16:9">
              <span className="flex items-center gap-2">
                <span className="inline-block w-3.5 h-2 border border-current rounded-sm" />
                16:9 横屏
              </span>
            </SelectItem>
            <SelectItem value="4:3">
              <span className="flex items-center gap-2">
                <span className="inline-block w-3.5 h-2.5 border border-current rounded-sm" />
                4:3 标准
              </span>
            </SelectItem>
            <SelectItem value="3:2">
              <span className="flex items-center gap-2">
                <span className="inline-block w-3.5 h-2.5 border border-current rounded-sm" />
                3:2 照片
              </span>
            </SelectItem>
            <SelectItem value="2:3">
              <span className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-3.5 border border-current rounded-sm" />
                2:3 竖照
              </span>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">质量</Label>
        <Select value={quality} onValueChange={(v) => onQualityChange(v as ImageQuality)}>
          <SelectTrigger className="rounded-xl h-11 bg-background/80 backdrop-blur-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="auto">自动</SelectItem>
            <SelectItem value="high">高清</SelectItem>
            <SelectItem value="medium">标准</SelectItem>
            <SelectItem value="low">快速</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">数量 ({n})</Label>
        <Select
          value={String(n)}
          onValueChange={(v) => onNChange(Number(v))}
        >
          <SelectTrigger className="rounded-xl h-11 bg-background/80 backdrop-blur-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">1 张</SelectItem>
            <SelectItem value="2">2 张</SelectItem>
            <SelectItem value="3">3 张</SelectItem>
            <SelectItem value="4">4 张</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </motion.div>
  )
}
