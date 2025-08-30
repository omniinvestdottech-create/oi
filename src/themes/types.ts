// Theme system type definitions

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
}

export interface ThemeEffects {
  glow: boolean;
  animations: boolean;
  particles: boolean;
  gradients: boolean;
}

export interface Theme {
  id: string;
  name: string;
  description: string;
  colors: ThemeColors;
  effects: ThemeEffects;
  preview: string; // Tailwind gradient class for preview
  customAnimations?: {
    particles?: string;
    backgroundEffect?: string;
    glowClass?: string;
  };
}

export interface ThemePreset extends Theme {
  category?: 'professional' | 'gaming' | 'patriotic' | 'nature' | 'luxury' | 'minimal';
  author?: string;
  version?: string;
}