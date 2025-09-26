# RoamStudio Theme Development Guide

## Overview

This guide provides comprehensive instructions for creating a custom theme for RoamStudio. Our theme system is designed to be flexible, powerful, and easy to implement.

## Theme Structure

A typical RoamStudio theme consists of the following key files:

```
mytheme/
├── config.ts          # Theme configuration and metadata
├── styles/
│   ├── global.css     # Global styling and CSS variables
│   └── components.css # Component-specific styles
└── README.md          # Theme-specific documentation
```

## Theme Configuration (`config.ts`)

The `config.ts` file is the heart of your theme. It defines theme metadata, color palettes, typography, and layout settings.

### Required Fields

- `id`: Unique theme identifier (lowercase, no spaces)
- `name`: Human-readable theme name
- `description`: Brief theme description
- `colors`: Color palette definitions
- `typography`: Font and text sizing configurations

### Optional Fields

- `author`: Theme creator information
- `version`: Theme version
- `settings`: Theme-specific behavior flags

## Color System

### Best Practices

- Use semantic color names (e.g., `primary`, `secondary`)
- Define colors as CSS variables for flexibility
- Provide both light and dark mode color variants

### Example Color Configuration

```typescript
colors: {
  primary: '#3498db',
  secondary: '#2ecc71',
  background: '#ffffff',
  text: '#333333'
}
```

## Typography

- Use web-safe or web font alternatives
- Define font families and sizes in `config.ts`
- Implement responsive typography

## Styling Guidelines

1. Use CSS variables for consistent theming
2. Implement responsive design
3. Support dark mode
4. Ensure high contrast and accessibility

## Theme Validation

Themes undergo automatic validation:
- Unique ID required
- No spaces in ID
- All required fields must be present

## Testing Your Theme

1. Validate configuration
2. Test across different screen sizes
3. Verify dark/light mode transitions
4. Check component interactions

## Submission Process

1. Create your theme directory
2. Implement all required files
3. Run theme validation
4. Submit for review

## Common Pitfalls

- Avoid hardcoded colors
- Don't rely on specific screen sizes
- Ensure accessibility compliance
- Test thoroughly in multiple browsers

## Advanced Customization

- Use CSS custom properties
- Implement theme-specific JavaScript interactions
- Create modular, reusable styles

## Example Theme Creation

```bash
# Create theme directory
mkdir my-awesome-theme
cd my-awesome-theme

# Generate config and style files
touch config.ts
mkdir styles
touch styles/global.css styles/components.css
```

## Support

Questions? Contact our theme development team at themes@roamstudio.dev