import { ThemePreset } from '../types';

export const cyberNeon: ThemePreset = {
  id: 'cyber-neon',
  name: 'Cyber Neon',
  description: 'Futuristic cyberpunk with glowing effects',
  category: 'gaming',
  colors: {
    primary: '#00ffff',
    secondary: '#ff00ff',
    accent: '#ffff00',
    background: '#000000',
    surface: 'rgba(0, 255, 255, 0.1)',
    text: '#ffffff',
    textSecondary: 'rgba(255, 255, 255, 0.7)'
  },
  effects: {
    glow: true,
    animations: true,
    particles: true,
    gradients: true
  },
  preview: 'from-cyan-500 to-purple-500',
  customAnimations: {
    particles: 'cyber-particle',
    backgroundEffect: 'cyber-grid-line',
    glowClass: 'neon-glow'
  }
};