import { ThemePreset } from '../types';

export const fantasyDream: ThemePreset = {
  id: 'fantasy-dream',
  name: 'Fantasy Dream',
  description: 'Soft pastel colors with gentle wave animations',
  category: 'nature',
  colors: {
    primary: '#ff69b4',
    secondary: '#87ceeb',
    accent: '#dda0dd',
    background: '#0a0a0f',
    surface: 'rgba(255, 182, 193, 0.1)',
    text: '#ffffff',
    textSecondary: 'rgba(255, 255, 255, 0.7)'
  },
  effects: {
    glow: true,
    animations: true,
    particles: true,
    gradients: true
  },
  preview: 'from-pink-400 via-blue-300 to-purple-400',
  customAnimations: {
    particles: 'fantasy-particle',
    backgroundEffect: 'fantasy-wave-background',
    glowClass: 'fantasy-glow'
  }
};