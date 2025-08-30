import { ThemePreset } from '../types';

export const trekCommand: ThemePreset = {
  id: 'trek-command',
  name: 'Trek Command',
  description: 'Starship bridge interface with LCARS styling',
  category: 'scifi',
  colors: {
    primary: '#ff9900',
    secondary: '#99ccff',
    accent: '#ff6666',
    background: '#000000',
    surface: 'rgba(255, 153, 0, 0.1)',
    text: '#ffffff',
    textSecondary: 'rgba(255, 255, 255, 0.8)'
  },
  effects: {
    glow: true,
    animations: true,
    particles: true,
    gradients: true
  },
  preview: 'from-orange-400 via-blue-300 to-red-400',
  customAnimations: {
    particles: 'trek-particle',
    backgroundEffect: 'trek-interface-background',
    glowClass: 'trek-glow'
  }
};