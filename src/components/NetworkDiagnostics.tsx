import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Activity, CheckCircle2, XCircle, Loader2, Wifi, KeyRound } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NetworkDiagnosticsProps {
  apiKey: string
}

type TestStatus = 'idle' | 'testing' | 'success' | 'error'

interface TestResult {
  proxy: { status: TestStatus; message: string }
  auth: { status: TestStatus; message: string }
}

export function NetworkDiagnostics({ apiKey }: NetworkDiagnosticsProps) {
  const [result, setResult] = useState<TestResult>({
    proxy: { status: 'idle', message: '点击测试网络连通性' },
    auth: { status: 'idle', message: '等待网络测试完成' },
  })
  const [isRunning, setIsRunning] = useState(false)

  const runTests = useCallback(async () => {
    setIsRunning(true)
    setResult({
      proxy: { status: 'testing', message: '正在测试代理连通性...' },
      auth: { status: 'idle', message: '等待网络测试完成' },
    })

    // 测试 1: 代理连通性（不带 auth）
    let proxyOk = false
    let proxyError = ''
    try {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 15000)
      const resp = await fetch('/api/openai/models', {
        signal: controller.signal,
      })
      clearTimeout(timeout)

      if (resp.status === 401) {
        // 401 = 网络通，只是没授权 — 这正是我们期望的
        proxyOk = true
      } else if (resp.ok) {
        proxyOk = true
      } else {
        proxyError = `HTTP ${resp.status}`
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      if (msg.includes('aborted') || msg.includes('timeout')) {
        proxyError = '请求超时（15秒），网络无法到达 OpenAI'
      } else if (msg.includes('Failed to fetch') || msg.includes('NetworkError')) {
        proxyError = '网络请求被阻止，可能原因：\n• 未使用 npm run dev 启动（Vite 代理未生效）\n• 中国大陆网络限制\n• 防火墙/代理配置问题'
      } else {
        proxyError = `网络错误: ${msg}`
      }
    }

    setResult(prev => ({
      ...prev,
      proxy: {
        status: proxyOk ? 'success' : 'error',
        message: proxyOk
          ? '代理连通正常 ✅ 可以访问 OpenAI API'
          : `代理连通失败 ❌\n${proxyError}`,
      },
    }))

    // 测试 2: API Key 有效性（只有网络通才测试）
    if (proxyOk && apiKey.trim()) {
      setResult(prev => ({
        ...prev,
        auth: { status: 'testing', message: '正在验证 API Key...' },
      }))

      let authOk = false
      let authError = ''
      try {
        const controller = new AbortController()
        const timeout = setTimeout(() => controller.abort(), 15000)
        const resp = await fetch('/api/openai/models', {
          headers: { Authorization: `Bearer ${apiKey.trim()}` },
          signal: controller.signal,
        })
        clearTimeout(timeout)

        if (resp.ok) {
          authOk = true
        } else if (resp.status === 401) {
          authError = 'API Key 无效或已过期'
        } else {
          const data = await resp.json().catch(() => ({}))
          authError = data.error?.message || `HTTP ${resp.status}`
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        authError = `验证失败: ${msg}`
      }

      setResult(prev => ({
        ...prev,
        auth: {
          status: authOk ? 'success' : 'error',
          message: authOk
            ? 'API Key 有效 ✅'
            : `API Key 验证失败 ❌\n${authError}`,
        },
      }))
    } else if (!apiKey.trim()) {
      setResult(prev => ({
        ...prev,
        auth: { status: 'error', message: '未配置 API Key，跳过验证 ❌' },
      }))
    } else {
      setResult(prev => ({
        ...prev,
        auth: { status: 'error', message: '网络不通，跳过 API Key 验证 ❌' },
      }))
    }

    setIsRunning(false)
  }, [apiKey])

  const getStatusIcon = (status: TestStatus) => {
    switch (status) {
      case 'testing':
        return <Loader2 className="h-5 w-5 animate-spin text-primary" />
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-emerald-500" />
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return <Activity className="h-5 w-5 text-muted-foreground" />
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-medium">
          <Wifi className="h-4 w-4 text-primary" />
          网络诊断
        </div>
        <Button
          size="sm"
          variant="outline"
          disabled={isRunning}
          onClick={runTests}
          className="h-8 text-xs"
        >
          {isRunning ? (
            <>
              <Loader2 className="mr-1 h-3 w-3 animate-spin" />
              测试中...
            </>
          ) : (
            <>
              <Activity className="mr-1 h-3 w-3" />
              开始测试
            </>
          )}
        </Button>
      </div>

      <div className="space-y-2">
        {/* 代理连通性 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`proxy-${result.proxy.status}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className={`flex items-start gap-3 rounded-xl border p-3 text-xs ${
              result.proxy.status === 'success'
                ? 'border-emerald-500/20 bg-emerald-500/5'
                : result.proxy.status === 'error'
                ? 'border-red-500/20 bg-red-500/5'
                : 'border-border/40 bg-muted/30'
            }`}
          >
            <div className="mt-0.5 shrink-0">{getStatusIcon(result.proxy.status)}</div>
            <div className="space-y-0.5">
              <div className="font-medium flex items-center gap-1.5">
                <Wifi className="h-3 w-3" />
                OpenAI 网络连通性
              </div>
              <div className="text-muted-foreground whitespace-pre-line leading-relaxed">
                {result.proxy.message}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* API Key 验证 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`auth-${result.auth.status}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className={`flex items-start gap-3 rounded-xl border p-3 text-xs ${
              result.auth.status === 'success'
                ? 'border-emerald-500/20 bg-emerald-500/5'
                : result.auth.status === 'error'
                ? 'border-red-500/20 bg-red-500/5'
                : 'border-border/40 bg-muted/30'
            }`}
          >
            <div className="mt-0.5 shrink-0">{getStatusIcon(result.auth.status)}</div>
            <div className="space-y-0.5">
              <div className="font-medium flex items-center gap-1.5">
                <KeyRound className="h-3 w-3" />
                API Key 有效性
              </div>
              <div className="text-muted-foreground whitespace-pre-line leading-relaxed">
                {result.auth.message}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
