import { LogoConfig, FontFamily } from './types';

export const DEFAULT_CONFIG: LogoConfig = {
  scale: 1,
  
  // FBC Colors
  ringColor: '#0A1E3C', // Deep Navy
  borderColor: '#D4AF37', // Gold
  borderWidth: 5,
  
  topText: 'FEDERAL BUREAU OF WEB',
  bottomText: 'UNITED STATE OF DEVELOPERS',
  fontFamily: 'Montserrat', // Clean sans-serif like the game
  textColor: '#FFFFFF',
  fontSize: 25,
  textTracking: 4,
  fontWeight: '700',
  
  separatorType: 'star',
  separatorColor: '#D4AF37',

  innerColor: '#8CAAB9', // Slate/Light Blue
  innerPattern: 'sunburst',
  innerPatternOpacity: 0.15,
  innerPatternColor: '#FFFFFF',
  
  customSymbolImage: null,
  centerSymbol: 'react',
  symbolColor: '#7B5E45', // Bronze/Gold to match seal aesthetic
  symbolScale: 1,
  symbolOffsetY: 0,
};

export const FONTS: { label: string; value: FontFamily }[] = [
  { label: 'Agency Sans (Montserrat)', value: 'Montserrat' },
  { label: 'Bureau Serif (Playfair)', value: 'Playfair Display' },
  { label: 'Geometric (Poppins)', value: 'Poppins' },
  { label: 'Brutalist (Inter)', value: 'Inter' },
  { label: 'Redacted (Roboto Mono)', value: 'Roboto Mono' },
  { label: 'Classic (Cinzel)', value: 'Cinzel' },
];

export const PRESET_THEMES = [
  { 
    name: 'Control', 
    ring: '#0A1E3C', 
    inner: '#8CAAB9', 
    border: '#D4AF37',
    text: '#FFFFFF',
    symbol: '#7B5E45',
    pattern: '#FFFFFF'
  },
  { 
    name: 'Ink & Paper', 
    ring: '#000000', 
    inner: '#FFFFFF', 
    border: '#000000',
    text: '#FFFFFF',
    symbol: '#000000',
    pattern: '#000000'
  },
  { 
    name: 'The Hiss', 
    ring: '#450a0a', 
    inner: '#200505', 
    border: '#ef4444', 
    text: '#fecaca', 
    symbol: '#ef4444', 
    pattern: '#ef4444'
  },
  { 
    name: 'Astral Plane', 
    ring: '#E5E5E5', 
    inner: '#FFFFFF', 
    border: '#000000', 
    text: '#000000', 
    symbol: '#000000', 
    pattern: '#000000'
  },
  { 
    name: 'Control Devil', // Makima
    ring: '#7f1d1d', // Dark Red Hair
    inner: '#fffbe6', // Pale Shirt/Skin
    border: '#eab308', // Yellow Eyes
    text: '#ffffff', 
    symbol: '#18181b', // Black Suit
    pattern: '#7f1d1d'
  },
  { 
    name: 'Limitless', // Gojo
    ring: '#020617', // Black Blindfold/Uniform
    inner: '#eff6ff', // White Hair/Infinity
    border: '#3b82f6', // Six Eyes Blue
    text: '#ffffff', 
    symbol: '#a855f7', // Hollow Purple
    pattern: '#3b82f6'
  },
  { 
    name: 'Shadow Monarch', // Solo Leveling
    ring: '#020617', 
    inner: '#1e1b4b', 
    border: '#6366f1', 
    text: '#c7d2fe', 
    symbol: '#818cf8', 
    pattern: '#6366f1'
  },
  { 
    name: 'Jujutsu High', // JJK Uniform
    ring: '#0f172a', 
    inner: '#334155', 
    border: '#ca8a04', 
    text: '#f8fafc', 
    symbol: '#ca8a04', 
    pattern: '#ca8a04'
  },
  { 
    name: 'King of Curses', // Sukuna
    ring: '#1a0505', 
    inner: '#450a0a', 
    border: '#dc2626', 
    text: '#fecaca', 
    symbol: '#ef4444', 
    pattern: '#dc2626'
  },
  { 
    name: 'The Dark Place', // Alan Wake
    ring: '#000000', 
    inner: '#09090b', 
    border: '#ffffff', 
    text: '#ffffff', 
    symbol: '#f97316', // Flare
    pattern: '#ffffff'
  },
  { 
    name: 'Public Safety', // Chainsaw Man (Suit)
    ring: '#18181b', 
    inner: '#ffffff', 
    border: '#000000', 
    text: '#ffffff', 
    symbol: '#18181b', 
    pattern: '#000000'
  },
  { 
    name: 'Pochita', // Chainsaw Man (Devil)
    ring: '#ea580c', 
    inner: '#292524', 
    border: '#a8a29e', 
    text: '#000000', 
    symbol: '#a8a29e', 
    pattern: '#ea580c'
  },
  { 
    name: 'Black Rock', 
    ring: '#27272a', 
    inner: '#3f3f46', 
    border: '#71717a', 
    text: '#fafafa', 
    symbol: '#e4e4e7', 
    pattern: '#fafafa'
  },
  { 
    name: 'Redaction', 
    ring: '#0F172A', 
    inner: '#1E293B', 
    border: '#94A3B8', 
    text: '#F8FAFC', 
    symbol: '#E2E8F0', 
    pattern: '#94A3B8'
  },
  { 
    name: 'Classified', 
    ring: '#1a1a1a', 
    inner: '#333333', 
    border: '#ffffff', 
    text: '#ffffff', 
    symbol: '#888888',
    pattern: '#ffffff'
  },
  { 
    name: 'Department', 
    ring: '#1e3a8a', 
    inner: '#f0f9ff', 
    border: '#fbbf24', 
    text: '#ffffff', 
    symbol: '#b45309',
    pattern: '#1e3a8a'
  },
  { 
    name: 'Maintenance', 
    ring: '#78350f', 
    inner: '#fffbeb', 
    border: '#92400e', 
    text: '#ffffff', 
    symbol: '#b45309',
    pattern: '#78350f'
  },
  { 
    name: 'Secure', 
    ring: '#2d2d2d', 
    inner: '#f5f5f5', 
    border: '#a3a3a3', 
    text: '#ffffff', 
    symbol: '#2d2d2d',
    pattern: '#2d2d2d'
  },
  { 
    name: 'Ranger', 
    ring: '#14532d', 
    inner: '#f0fdf4', 
    border: '#f59e0b', 
    text: '#ffffff', 
    symbol: '#14532d',
    pattern: '#14532d'
  },
  { 
    name: 'Neon', 
    ring: '#09090b', 
    inner: '#18181b', 
    border: '#22d3ee', 
    text: '#e879f9', 
    symbol: '#22d3ee',
    pattern: '#e879f9'
  },
  { 
    name: 'Blueprint', 
    ring: '#1e40af', 
    inner: '#1d4ed8', 
    border: '#ffffff', 
    text: '#ffffff', 
    symbol: '#ffffff',
    pattern: '#ffffff'
  },
  { 
    name: 'Warning', 
    ring: '#facc15', 
    inner: '#000000', 
    border: '#000000', 
    text: '#000000', 
    symbol: '#facc15',
    pattern: '#facc15'
  },
  { 
    name: 'Monolith', 
    ring: '#000000', 
    inner: '#0a0a0a', 
    border: '#333333', 
    text: '#666666', 
    symbol: '#333333',
    pattern: '#333333'
  },
  { 
    name: 'Abyss', 
    ring: '#0f172a', 
    inner: '#082f49', 
    border: '#38bdf8', 
    text: '#e0f2fe', 
    symbol: '#0ea5e9',
    pattern: '#38bdf8'
  },
  { 
    name: 'Imperial', 
    ring: '#4c1d95', 
    inner: '#f3e8ff', 
    border: '#fbbf24', 
    text: '#ffffff', 
    symbol: '#6b21a8',
    pattern: '#4c1d95'
  }
];