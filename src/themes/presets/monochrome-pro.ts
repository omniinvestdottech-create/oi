import { ThemePreset } from '../types';

export const monochromePro: ThemePreset = {
  id: 'monochrome-pro',
  name: 'Monochrome Pro',
  description: 'Clean black, white, and gray professional look',
  category: 'professional',
  colors: {
    primary: '#ffffff',
    secondary: '#888888',
    accent: '#cccccc',
    background: '#000000',
    surface: 'rgba(255, 255, 255, 0.05)',
    text: '#ffffff',
    textSecondary: 'rgba(255, 255, 255, 0.6)'
  },
  effects: {
    glow: false,
    animations: false,
    particles: false,
    gradients: false
  },
  preview: 'from-gray-900 to-gray-700',
  customAnimations: {
    particles: 'mono-dot',
    backgroundEffect: 'mono-line',
    glowClass: 'mono-glow'
  }
};