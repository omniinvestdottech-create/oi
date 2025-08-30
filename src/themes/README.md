# OmniInvest Themes System
## Easy Theme Creation & Upload Guide

### 📁 Folder Structure
```
src/themes/
├── README.md (this file)
├── index.ts (theme registry)
├── types.ts (theme interfaces)
├── presets/
│   ├── cyber-neon.ts
│   ├── monochrome-pro.ts
│   ├── american-patriot.ts
│   └── [your-new-theme].ts
└── utils/
    └── themeHelpers.ts
```

### 🎨 How to Add New Themes

1. **Create new theme file** in `src/themes/presets/your-theme-name.ts`
2. **Copy the template** from any existing theme file
3. **Modify colors and effects** to your liking
4. **Add to registry** in `src/themes/index.ts`
5. **Done!** Theme appears in customization settings

### 📝 Theme File Template

```typescript
import { Theme } from '../types';

export const yourThemeName: Theme = {
  id: 'your-theme-id',
  name: 'Your Theme Name',
  description: 'Brief description of your theme',
  colors: {
    primary: '#your-primary-color',
    secondary: '#your-secondary-color',
    accent: '#your-accent-color',
    background: '#your-background-color',
    surface: 'rgba(your, surface, color, 0.1)',
    text: '#your-text-color',
    textSecondary: 'rgba(your, text, secondary, 0.7)'
  },
  effects: {
    glow: true,        // Enable/disable glow effects
    animations: true,  // Enable/disable animations
    particles: true,   // Enable/disable particle effects
    gradients: true    // Enable/disable gradients
  },
  preview: 'from-color-500 to-color-600' // Tailwind gradient for preview
};
```

### 🔧 Required Fields

**REQUIRED:**
- `id`: Unique identifier (kebab-case)
- `name`: Display name for users
- `description`: What the theme looks/feels like
- `colors.primary`: Main accent color
- `colors.background`: Background color
- `colors.text`: Main text color
- `preview`: Tailwind gradient class for preview

**OPTIONAL:**
- All other color fields (will use defaults)
- All effect settings (default to true)

### 🎯 Quick Upload Process

1. **Generate your theme** using AI or design tools
2. **Create file**: `src/themes/presets/my-theme.ts`
3. **Copy template** and fill in your colors
4. **Add one line** to `src/themes/index.ts`
5. **Theme is live!**

### 💡 Color Tips

- Use hex colors: `#ff0000` or `#f00`
- For rgba: `rgba(255, 0, 0, 0.1)`
- Test contrast for readability
- Primary color should be vibrant
- Background should be dark for cyber aesthetic

### 🚀 Examples

See existing themes in `/presets/` folder for inspiration:
- `cyber-neon.ts` - Futuristic cyan/magenta
- `monochrome-pro.ts` - Professional black/white
- `american-patriot.ts` - Red/white/blue patriotic

### ⚠️ Important Notes

- Theme files are TypeScript (.ts extension)
- Colors must be valid CSS color values
- Preview must be valid Tailwind gradient class
- Test your theme before uploading
- Keep descriptions under 50 characters