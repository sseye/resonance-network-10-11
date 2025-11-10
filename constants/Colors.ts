const palette = {
  charcoal: '#111827',
  slate: '#1f2937',
  mist: '#f8fafc',
  porcelain: '#e2e8f0',
  accent: '#2563eb',
  accentMuted: '#93c5fd',
  softBlack: '#0b1220',
};

export default {
  light: {
    text: palette.charcoal,
    background: palette.mist,
    tint: palette.accent,
    tabIconDefault: palette.porcelain,
    tabIconSelected: palette.accent,
  },
  dark: {
    text: '#f8fafc',
    background: palette.softBlack,
    tint: palette.accentMuted,
    tabIconDefault: '#475569',
    tabIconSelected: palette.accentMuted,
  },
};
