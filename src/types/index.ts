export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  revisedPrompt?: string;
  size: ImageSize;
  quality: ImageQuality;
  model: ImageModel;
  createdAt: number;
}

export type ImageSize = '1:1' | '9:16' | '16:9' | '4:3' | '3:2' | '2:3';

export type ImageQuality = 'low' | 'medium' | 'high' | 'auto';

export type ImageModel = 'gpt-image-2' | 'gpt-image-1.5' | 'gpt-image-1' | 'dall-e-3';

export interface GenerationParams {
  prompt: string;
  model: ImageModel;
  size: ImageSize;
  quality: ImageQuality;
  n: number;
}

export interface QuickTag {
  label: string;
  icon: string;
  prompt: string;
}

// gpt-image-2 支持任意分辨率（约束：最大边<3840，两边16倍数，比例≤3:1，总像素65万~829万）
// 以下映射选择满足约束且比例精确的常用尺寸
export const SIZE_MAP: Record<ImageSize, { apiSize: string; ratio: string }> = {
  '1:1':   { apiSize: '1024x1024', ratio: '1/1' },
  '9:16':  { apiSize: '1008x1792', ratio: '9/16' },
  '16:9':  { apiSize: '1792x1008', ratio: '16/9' },
  '4:3':   { apiSize: '1024x768',  ratio: '4/3' },
  '3:2':   { apiSize: '1536x1024', ratio: '3/2' },
  '2:3':   { apiSize: '1024x1536', ratio: '2/3' },
};
