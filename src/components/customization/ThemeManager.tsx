import React, { useState, useEffect } from 'react';
import { Palette, Monitor, Sun, Moon, Flag, Sparkles, Zap, Eye, EyeOff } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { availableThemes, defaultTheme } from '../../themes';
import { applyTheme } from '../../themes/utils/themeHelpers';


const ThemeManager: React.FC = () => {
  const [selectedTheme, setSelectedTheme] = useLocalStorage('selected-theme', 'cyber-neon');
  const [customEffects, setCustomEffects] = useLocalStorage('custom-effects', {
    glow: true,
    animations: true,
    particles: true,
    gradients: true
  });

  const currentTheme = availableThemes.find(theme => theme.id === selectedTheme) || defaultTheme;

  useEffect(() => {
    const themeWithEffects = {
      ...currentTheme,
      effects: {
        ...currentTheme.effects,
        ...customEffects
      }
    };
    applyTheme(themeWithEffects as Theme);
  }, [selectedTheme, customEffects]);

  const canUseAdvancedEffects = (themeName: string) => {
    // Basic themes require premium for advanced effects
    const basicThemes = ['monochrome-pro', 'minimal-light'];
    if (basicThemes.includes(currentTheme.id)) {
      // In real app, check user's membership tier
      // For demo, allow all effects
      return true;
    }
    return true;
  };


  const toggleEffect = (effect: keyof typeof customEffects) => {
    if (!canUseAdvancedEffects(currentTheme.name) && effect !== 'glow') {
      // Show upgrade prompt for basic themes
      alert('Premium effects require Market Navigator tier or higher!');
      return;
    }
    
    setCustomEffects(prev => ({
      ...prev,
      [effect]: !prev[effect]
    }));
  };

  const getEffectLabel = (effect: string) => {
    switch (effect) {
      case 'glow':
        return currentTheme.id === 'cyber-neon' ? 'Neon Glow' :
               currentTheme.id === 'american-patriot' ? 'Patriotic Glow' :
               currentTheme.id === 'fantasy-dream' ? 'Soft Glow' :
               currentTheme.id === 'monochrome-pro' ? 'Subtle Glow' :
               'Glow Effects';
      case 'animations':
        return currentTheme.id === 'cyber-neon' ? 'Cyber Animations' :
               currentTheme.id === 'american-patriot' ? 'Star Explosions' :
               currentTheme.id === 'fantasy-dream' ? 'Color Waves' :
               currentTheme.id === 'monochrome-pro' ? 'Minimal Motion' :
               'Animations';
      case 'particles':
        return currentTheme.id === 'cyber-neon' ? 'Cyber Particles' :
               currentTheme.id === 'american-patriot' ? 'Flying Stars' :
               currentTheme.id === 'fantasy-dream' ? 'Dream Particles' :
               currentTheme.id === 'monochrome-pro' ? 'Subtle Dots' :
               'Particles';
      case 'gradients':
        return 'Gradients';
      default:
        return effect;
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Theme Customization</h2>
          <p className="text-gray-300 mt-1">Personalize your OmniInvest experience</p>
        </div>
        <div className="flex items-center space-x-2">
          <Palette className="h-5 w-5 text-blue-400" />
          <span className="text-sm text-blue-400">Premium Customization</span>
        </div>
      </div>

      {/* Theme Selection */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Choose Your Theme</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableThemes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => setSelectedTheme(theme.id)}
              className={`p-4 rounded-xl border transition-all duration-200 ${
                selectedTheme === theme.id
                  ? 'border-blue-400/50 bg-blue-500/10 scale-105'
                  : 'border-white/20 bg-white/5 hover:border-blue-400/30 hover:bg-white/10'
              }`}
            >
              <div className={`w-full h-16 rounded-lg bg-gradient-to-r ${theme.preview} mb-3`}></div>
              <h4 className="font-medium text-white mb-1">{theme.name}</h4>
              <p className="text-sm text-gray-300">{theme.description}</p>
              {selectedTheme === theme.id && (
                <div className="mt-2 px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs">
                  ACTIVE
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Effects Controls */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Visual Effects</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4 w-4 text-yellow-400" />
              <span className="text-white">
                {getEffectLabel('glow')}
              </span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={customEffects.glow}
                onChange={() => toggleEffect('glow')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
            <div className="flex items-center space-x-2">
              <Zap className="h-4 w-4 text-purple-400" />
              <span className="text-white">
                {getEffectLabel('animations')}
              </span>
              {['monochrome-pro', 'minimal-light'].includes(currentTheme.id) && (
                <span className="px-1 py-0.5 bg-yellow-500/20 text-yellow-400 rounded text-xs">
                  Premium
                </span>
              )}
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={customEffects.animations}
                onChange={() => toggleEffect('animations')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
            <div className="flex items-center space-x-2">
              <Eye className="h-4 w-4 text-green-400" />
              <span className="text-white">
                {getEffectLabel('particles')}
              </span>
              {['monochrome-pro', 'minimal-light'].includes(currentTheme.id) && (
                <span className="px-1 py-0.5 bg-yellow-500/20 text-yellow-400 rounded text-xs">
                  Premium
                </span>
              )}
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={customEffects.particles}
                onChange={() => toggleEffect('particles')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
            <div className="flex items-center space-x-2">
              <Monitor className="h-4 w-4 text-blue-400" />
              <span className="text-white">Gradients</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={customEffects.gradients}
                onChange={() => toggleEffect('gradients')}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>
        </div>
        
        {/* Background Animation Toggle */}
        {(currentTheme.id === 'american-patriot' || currentTheme.id === 'fantasy-dream') && (
          <div className="mt-4 p-4 bg-white/5 rounded-lg border border-cyan-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Monitor className="h-4 w-4 text-cyan-400" />
                <span className="text-white">
                  {currentTheme.id === 'american-patriot' ? 'Flag Ripple Background' : 'Color Wave Background'}
                </span>
                <span className="text-xs text-cyan-400/60">
                  {currentTheme.id === 'american-patriot' ? 'Subtle flag animation' : 'Gentle color waves'}
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={customEffects.animations}
                  onChange={() => toggleEffect('animations')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Theme Preview */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Live Preview</h3>
        <div className="p-6 rounded-lg" style={{ 
          background: currentTheme.colors.surface,
          border: `1px solid ${currentTheme.colors.primary}40`
        }}>
          <div className="flex items-center space-x-4 mb-4">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: currentTheme.colors.primary }}
            >
              <span className="font-bold" style={{ color: currentTheme.colors.background }}>
                TSLA
              </span>
            </div>
            <div>
              <h4 className="font-semibold" style={{ color: currentTheme.colors.text }}>
                Tesla Inc.
              </h4>
              <p style={{ color: currentTheme.colors.textSecondary }}>
                Sample investment card with your theme
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-white/5 rounded-lg">
              <div className="text-xl font-bold" style={{ color: currentTheme.colors.primary }}>
                $248.50
              </div>
              <div className="text-sm" style={{ color: currentTheme.colors.textSecondary }}>
                Current Price
              </div>
            </div>
            <div className="text-center p-3 bg-white/5 rounded-lg">
              <div className="text-xl font-bold" style={{ color: currentTheme.colors.secondary }}>
                +5.2%
              </div>
              <div className="text-sm" style={{ color: currentTheme.colors.textSecondary }}>
                24h Change
              </div>
            </div>
            <div className="text-center p-3 bg-white/5 rounded-lg">
              <div className="text-xl font-bold" style={{ color: currentTheme.colors.accent }}>
                94%
              </div>
              <div className="text-sm" style={{ color: currentTheme.colors.textSecondary }}>
                AI Rating
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeManager;