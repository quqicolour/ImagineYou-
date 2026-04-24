# ImagineYou

使用 OpenAI 最新图像生成技术（DALL·E 3 / GPT Image 1），将您的创意瞬间转化为 stunning 的视觉艺术作品。

## 特性

- **🎨 强大的 AI 图像生成** — 基于 OpenAI DALL·E 3 和 GPT Image 1 模型
- **⚡ 现代化 UI 设计** — 玻璃态效果、渐变色彩、流畅动画
- **🌓 多主题支持** — 浅色 / 深色 / 系统主题自动切换
- **🏷️ 快速风格标签** — 一键填入赛博朋克、水彩画、像素艺术等风格提示词
- **⚙️ 丰富的生成参数** — 支持调整模型、尺寸、质量和数量
- **📜 本地历史记录** — 自动保存生成记录到浏览器本地存储
- **💾 一键下载** — 轻松保存生成的图片到本地
- **🔐 安全隐私** — API Key 仅存储在本地浏览器，不会上传到任何服务器

## 技术栈

- React 19 + Vite 6 + TypeScript
- Tailwind CSS v4
- shadcn/ui 组件库
- Framer Motion 动画
- Lucide React 图标

## 快速开始

### 前置要求

- Node.js 18+
- OpenAI API Key ([获取地址](https://platform.openai.com/api-keys))

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 使用说明

1. 点击右上角 **钥匙图标** 设置您的 OpenAI API Key
2. 在输入框中描述您想要生成的图片内容
3. （可选）点击快速标签获取风格灵感
4. （可选）调整模型、尺寸、质量等参数
5. 点击 **生成图片** 按钮，等待 AI 创作完成
6. 在生成结果区域查看、下载或删除图片

## 项目结构

```
src/
├── components/          # UI 组件
│   ├── ui/             # shadcn/ui 基础组件
│   ├── Header.tsx      # 顶部导航栏
│   ├── HeroSection.tsx # 主视觉区域
│   ├── PromptInput.tsx # 提示词输入
│   ├── SettingsPanel.tsx # 参数设置面板
│   ├── GenerateButton.tsx # 生成按钮
│   ├── ImageCard.tsx   # 图片卡片
│   ├── ImageGallery.tsx # 图片画廊
│   ├── EmptyState.tsx  # 空状态
│   ├── ApiKeyDialog.tsx # API Key 设置弹窗
│   └── ThemeToggle.tsx # 主题切换
├── hooks/              # 自定义 Hooks
│   ├── useApiKey.ts
│   ├── useImageHistory.ts
│   ├── useImageGeneration.ts
│   └── use-toast.ts
├── lib/                # 工具库
│   ├── openai.ts       # OpenAI API 封装
│   └── utils.ts        # 工具函数
├── types/              # TypeScript 类型
│   └── index.ts
├── App.tsx             # 主应用组件
├── main.tsx            # 入口文件
└── index.css           # 全局样式
```

## 许可证

MIT
