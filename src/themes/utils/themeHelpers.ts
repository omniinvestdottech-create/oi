// Theme utility functions

import { Theme } from '../types';

export const applyTheme = (theme: Theme): void => {
  const root = document.documentElement;
  
  // Apply CSS custom properties
  root.style.setProperty('--color-primary', theme.colors.primary);
  root.style.setProperty('--color-secondary', theme.colors.secondary);
  root.style.setProperty('--color-accent', theme.colors.accent);
  root.style.setProperty('--color-background', theme.colors.background);
  root.style.setProperty('--color-surface', theme.colors.surface);
  root.style.setProperty('--color-text', theme.colors.text);
  root.style.setProperty('--color-text-secondary', theme.colors.textSecondary);
  
  // Apply effect preferences
  root.classList.toggle('no-glow', !theme.effects.glow);
  root.classList.toggle('no-animations', !theme.effects.animations);
  root.classList.toggle('no-particles', !theme.effects.particles);
  root.classList.toggle('no-gradients', !theme.effects.gradients);
  
  // Apply theme class
  root.className = root.className.replace(/theme-\w+/g, '');
  root.classList.add(`theme-${theme.id}`);
  
  // Add custom animation particles if enabled
  if (theme.effects.particles && theme.customAnimations?.particles) {
    addThemeParticles(theme);
  }
  
  // Add background effects if enabled
  if (theme.effects.animations && theme.customAnimations?.backgroundEffect) {
    addBackgroundEffect(theme);
  }
};

const addThemeParticles = (theme: Theme): void => {
  // Remove existing particles
  document.querySelectorAll('.theme-particle').forEach(el => el.remove());
  
  if (!theme.customAnimations?.particles) return;
  
  // Add new particles based on theme
  const particleCount = theme.id === 'american-patriot' ? 8 : 
                       theme.id === 'cyber-neon' ? 12 : 
                       theme.id === 'fantasy-dream' ? 6 :
                       theme.id === 'monochrome-pro' ? 3 : 6;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = `theme-particle ${theme.customAnimations.particles}`;
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 4 + 's';
    
    if (theme.id === 'american-patriot' || theme.id === 'fantasy-dream') {
      particle.style.top = Math.random() * 100 + '%';
    }
    
    document.body.appendChild(particle);
  }
};

const addBackgroundEffect = (theme: Theme): void => {
  // Remove existing background effects
  document.querySelectorAll('.theme-background-effect').forEach(el => el.remove());
  
  if (!theme.customAnimations?.backgroundEffect) return;
  
  // Add background effect element
  const backgroundEffect = document.createElement('div');
  backgroundEffect.className = `theme-background-effect ${theme.customAnimations.backgroundEffect}`;
  
  // Performance optimization: use transform3d for GPU acceleration
  backgroundEffect.style.transform = 'translate3d(0, 0, 0)';
  backgroundEffect.style.backfaceVisibility = 'hidden';
  backgroundEffect.style.perspective = '1000px';
  
  document.body.appendChild(backgroundEffect);
};

export const validateTheme = (theme: Partial<Theme>): string[] => {
  const errors: string[] = [];
  
  if (!theme.id) errors.push('Theme ID is required');
  if (!theme.name) errors.push('Theme name is required');
  if (!theme.colors?.primary) errors.push('Primary color is required');
  if (!theme.colors?.background) errors.push('Background color is required');
  if (!theme.colors?.text) errors.push('Text color is required');
  if (!theme.preview) errors.push('Preview gradient is required');
  
  return errors;
};

export const generateThemePreview = (theme: Theme): string => {
  return `
    <div style="
      background: ${theme.colors.background};
      color: ${theme.colors.text};
      padding: 1rem;
      border-radius: 0.5rem;
      border: 1px solid ${theme.colors.primary};
    ">
      <h3 style="color: ${theme.colors.primary}; margin: 0 0 0.5rem 0;">
        ${theme.name}
      </h3>
      <p style="color: ${theme.colors.textSecondary}; margin: 0; font-size: 0.875rem;">
        ${theme.description}
      </p>
    </div>
  `;
};