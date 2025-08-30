import { ThemePreset } from '../types';

export const techtrixConsole: ThemePreset = {
  id: 'techtrix-console',
  name: 'Techtrix Console',
  description: 'Digital rain and green terminal aesthetics',
  category: 'scifi',
  colors: {
    primary: '#00ff00',
    secondary: '#00cc00',
    accent: '#00ff88',
    background: '#000000',
    surface: 'rgba(0, 255, 0, 0.05)',
    text: '#00ff00',
    textSecondary: 'rgba(0, 255, 0, 0.7)'
  },
  effects: {
    glow: true,
    animations: true,
    particles: true,
    gradients: false
  },
  preview: 'from-green-500 via-green-400 to-green-600',
  customAnimations: {
    particles: 'matrix-rain',
    backgroundEffect: 'matrix-code-background',
    glowClass: 'matrix-glow'
  }
};