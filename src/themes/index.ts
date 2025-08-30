// Theme registry - Add new themes here
import { ThemePreset } from './types';
import { cyberNeon } from './presets/cyber-neon';
import { monochromePro } from './presets/monochrome-pro';
import { americanPatriot } from './presets/american-patriot';
import { fantasyDream } from './presets/fantasy-dream';

// Export all available themes
export const availableThemes: ThemePreset[] = [
  cyberNeon,
  monochromePro,
  americanPatriot,
  fantasyDream,
  // Add new themes here - just import and add to array
];

// Helper to get theme by ID
export const getThemeById = (id: string): ThemePreset | undefined => {
  return availableThemes.find(theme => theme.id === id);
};

// Helper to get themes by category
export const getThemesByCategory = (category: string): ThemePreset[] => {
  return availableThemes.filter(theme => theme.category === category);
};

// Default theme
export const defaultTheme = cyberNeon;