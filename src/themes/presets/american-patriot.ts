import { ThemePreset } from '../types';

export const americanPatriot: ThemePreset = {
  id: 'american-patriot',
  name: 'American Patriot',
  description: 'Red, white, and blue patriotic theme',
  category: 'patriotic',
  colors: {
    primary: '#ff0000',
    secondary: '#0000ff',
    accent: '#ffffff',
    background: '#001122',
    surface: 'rgba(255, 0, 0, 0.1)',
    text: '#ffffff',
    textSecondary: 'rgba(255, 255, 255, 0.7)'
  },
  effects: {
    glow: true,
    animations: true,
    particles: true,
    gradients: true
  },
  preview: 'from-red-500 via-white to-blue-500',
  customAnimations: {
    particles: 'patriot-star',
    backgroundEffect: 'patriot-stripe',
    glowClass: 'patriot-glow'
  }
};