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

// 竖屏字号（大号适配手机小屏）
// 核心原则：手机竖屏 1080px 宽，字号要占屏幕宽度 5-10%
// 标题类 > 60px，正文类 > 40px，最小字号 36px
export const FONT_SIZE = {
  hero: 80,        // 开场大标题（占屏幕宽 7.4%）
  title: 68,       // 场景标题（占屏幕宽 6.3%）
  subtitle: 56,    // 副标题
  body: 44,        // 正文
  label: 40,       // 标签文字
  caption: 36,     // 说明文字（最小字号，不小于此）
  mono: 36,        // 终端代码
  counter: 112,    // 计数器大数字
} as const;

// 竖屏间距（紧凑，减少留白）
// 核心原则：间距不超过字号的 1.5 倍，宁可挤一点也不能留白太多
export const SPACING = {
  xs: 10,
  sm: 16,
  md: 24,
  lg: 36,
  xl: 48,
  section: 36,     // 场景内区块间距（从 56 降到 36）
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
