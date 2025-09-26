import { ThemeConfig } from '../theme-config.interface';

/**
 * Theme Configuration Template
 *
 * This is a comprehensive template for creating a new theme in RoamStudio.
 * Use this as a reference and starting point for your custom theme.
 *
 * @see ThemeConfig for full interface details
 */
export const themeConfig: ThemeConfig = {
  // Unique theme identifier (lowercase, no spaces)
  id: 'template-theme',

  // Human-readable theme name
  name: 'Template Theme',

  // Theme description (max 150 characters)
  description: 'A comprehensive template theme demonstrating best practices for RoamStudio theme development.',

  // Theme author information
  author: {
    name: 'Your Name',
    contact: 'your.email@example.com',
    website: 'https://yourwebsite.com'
  },

  // Theme versioning
  version: '1.0.0',

  // Color palette definitions
  colors: {
    primary: '#3498db',     // Main accent color
    secondary: '#2ecc71',   // Secondary accent color
    background: '#ffffff',  // Main background color
    text: '#333333',        // Primary text color

    // Extended color palette (optional)
    highlight: '#f1c40f',
    error: '#e74c3c',
    success: '#27ae60'
  },

  // Typography settings
  typography: {
    fontFamily: {
      primary: 'Inter, sans-serif',
      secondary: 'Roboto, sans-serif'
    },
    sizes: {
      small: '0.875rem',
      normal: '1rem',
      large: '1.25rem',
      heading: '1.5rem'
    }
  },

  // Layout and spacing configuration
  layout: {
    borderRadius: '8px',
    spacing: {
      xs: '0.5rem',
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem'
    }
  },

  // Optional theme-specific settings
  settings: {
    darkMode: true,        // Supports dark mode
    highContrast: false,   // High contrast mode flag
    customizableAccents: true  // Allows user color customization
  }
};

// Validate theme configuration
export function validateThemeConfig(config: ThemeConfig): boolean {
  // Basic validation checks
  if (!config.id || !config.name) {
    console.error('Theme must have an ID and name');
    return false;
  }

  // Additional validation rules can be added here
  if (config.id.includes(' ')) {
    console.error('Theme ID cannot contain spaces');
    return false;
  }

  return true;
}

// Optional: Export validation function for external use
export const isValidTheme = validateThemeConfig(themeConfig);