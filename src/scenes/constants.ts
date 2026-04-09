// 全局常量
export const FPS = 30;

// 视频尺寸（竖屏）
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

// 颜色
export const COLORS = {
  bg: "#0f0f1a",
  bgLight: "#1a1a2e",
  bgCard: "#16213e",
  primary: "#4f8cff",
  accent: "#f97316",
  green: "#22c55e",
  red: "#ef4444",
  text: "#f1f5f9",
  textMuted: "#94a3b8",
  claudeCode: "#d97706",
  openClaw: "#3b82f6",
  divider: "#334155",
} as const;

// 字体
export const FONT = {
  sans: "'Noto Sans SC', 'SF Pro Text', 'Helvetica Neue', sans-serif",
  mono: "'Source Code Pro', 'SF Mono', monospace",
} as const;

// 竖屏字号（适配手机，偏大）
export const FONT_SIZE = {
  hero: 64,        // 开场大标题
  title: 52,       // 场景标题
  subtitle: 40,    // 副标题
  body: 36,        // 正文
  label: 32,       // 标签文字
  caption: 28,     // 说明文字
  mono: 28,        // 终端代码
  counter: 88,     // 计数器大数字
} as const;

// 竖屏间距
export const SPACING = {
  xs: 12,
  sm: 20,
  md: 32,
  lg: 48,
  xl: 64,
  section: 56,     // 场景内区块间距
} as const;

// 场景时长（帧数）
export const SCENE_DURATIONS = {
  S01: 5 * FPS,  // 5s
  S02: 6 * FPS,  // 6s
  S03: 10 * FPS, // 10s
  S04: 8 * FPS,  // 8s
  S05: 10 * FPS, // 10s
  S06: 12 * FPS, // 12s
  S07: 12 * FPS, // 12s
  S08: 12 * FPS, // 12s
  S09: 12 * FPS, // 12s
  S10: 12 * FPS, // 12s
  S11: 5 * FPS,  // 5s
} as const;

// 计算每个场景的起始帧
export const SCENE_STARTS: Record<string, number> = {};
let acc = 0;
for (const [key, dur] of Object.entries(SCENE_DURATIONS)) {
  SCENE_STARTS[key] = acc;
  acc += dur;
}

export const TOTAL_DURATION = acc; // 1:44 = 104s = 3120 frames
