import { Sparkles } from "lucide-react"
import { ThemeToggle } from "./ThemeToggle"
import { ApiKeyDialog } from "./ApiKeyDialog"
import { motion } from "framer-motion"

interface HeaderProps {
  apiKey: string
  onSaveApiKey: (key: string) => void
}

export function Header({ apiKey, onSaveApiKey }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/60 backdrop-blur-2xl"
    >
      <div className="container flex h-16 items-center justify-between px-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/25"
          >
            <Sparkles className="h-5 w-5 text-white" />
          </motion.div>
          <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            ImagineYou
          </span>
        </div>
        <div className="flex items-center gap-1">
          <ApiKeyDialog apiKey={apiKey} onSave={onSaveApiKey} />
          <ThemeToggle />
        </div>
      </div>
    </motion.header>
  )
}
