import type { AppSettings } from '../types'

function hexToRgb(hex: string) {
  const clean = hex.replace('#', '')
  const bigint = parseInt(clean.length === 3
    ? clean.split('').map((c) => c + c).join('')
    : clean, 16)
  return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 }
}

function rgbToHex(r: number, g: number, b: number) {
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')
  return `#${c(r)}${c(g)}${c(b)}`
}

function mix(hex: string, target: number[], amount: number) {
  const { r, g, b } = hexToRgb(hex)
  return rgbToHex(
    r + (target[0] - r) * amount,
    g + (target[1] - g) * amount,
    b + (target[2] - b) * amount,
  )
}

/** Generates a 50-900 shade scale from a single base color. */
export function generateShades(base: string) {
  return {
    50: mix(base, [255, 255, 255], 0.92),
    100: mix(base, [255, 255, 255], 0.82),
    200: mix(base, [255, 255, 255], 0.64),
    300: mix(base, [255, 255, 255], 0.46),
    400: mix(base, [255, 255, 255], 0.24),
    500: base,
    600: mix(base, [0, 0, 0], 0.12),
    700: mix(base, [0, 0, 0], 0.26),
    800: mix(base, [0, 0, 0], 0.4),
    900: mix(base, [0, 0, 0], 0.55),
  }
}

export const LAYOUT_COLOR_PRESETS = [
  { label: 'Indaco', value: '#4f46e5' },
  { label: 'Blu', value: '#2563eb' },
  { label: 'Verde Salvia', value: '#4d7c62' },
  { label: 'Terracotta', value: '#c2582f' },
  { label: 'Grigio Legno', value: '#6b5a4a' },
  { label: 'Bordeaux', value: '#8a2c3b' },
  { label: 'Antracite', value: '#374151' },
  { label: 'Senape', value: '#b8860b' },
]

export const FONT_FAMILY_OPTIONS = [
  { label: 'Inter (default)', value: "'Inter', system-ui, -apple-system, Segoe UI, Roboto, sans-serif" },
  { label: 'Arial', value: "Arial, Helvetica, sans-serif" },
  { label: 'Georgia', value: "Georgia, 'Times New Roman', serif" },
  { label: 'Verdana', value: "Verdana, Geneva, sans-serif" },
  { label: 'Roboto Slab', value: "'Roboto Slab', serif" },
  { label: 'Courier New', value: "'Courier New', Courier, monospace" },
]

export const FONT_SIZE_OPTIONS = [12, 13, 14, 15, 16, 17, 18]

export function applyTheme(settings: AppSettings) {
  const root = document.documentElement
  const shades = generateShades(settings.layoutColor)
  Object.entries(shades).forEach(([k, v]) => {
    root.style.setProperty(`--brand-${k}`, v)
  })
  root.style.setProperty('--app-font-family', settings.fontFamily)
  root.style.setProperty('--app-font-size', `${settings.fontSize}px`)
}
