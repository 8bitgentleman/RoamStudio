import { ThemeConfig } from '../theme-config.interface';

/**
 * Quattro Theme Configuration
 *
 * Clean, modern theme with minimal design elements and neutral colors.
 * Features solid borders and consistent styling across all link types.
 */
export const config: ThemeConfig = {
  // Basic theme metadata
  name: 'Quattro',
  id: 'quattro',
  description: 'Clean, modern theme with minimal design elements and neutral colors',
  author: 'RoamStudio',
  version: '1.0.0',

  // CSS file paths (relative to RoamStudio/inline folder)
  cssFiles: {
    common: 'quattro-common.css',
    auto: 'quattro-auto.css',
    dark: 'quattro-dark.css',
    light: 'quattro-light.css',
  },

  // Page link styling configuration
  pageLink: {
    color: 'neutral',
    colorLightness: 900,
    borderStyle: '1px solid',
  },

  // External link styling configuration
  externalLink: {
    color: 'neutral',
    colorLightness: 900,
    style: '1px solid',
    weight: 'normal',
  },

  // Reference link styling configuration
  referenceLink: {
    color: 'gray',
    colorLightness: 900,
    style: '1px solid',
    weight: 'normal',
  },

  // Block link styling configuration
  blockLink: {
    color: 'neutral',
    colorLightness: 900,
    style: '1px dotted',
    weight: 'normal',
  },

  // Tag styling configuration
  tag: {
    color: 'neutral',
    colorLightness: 900,
    style: '1px solid',
    fontSize: '1rem',
    background: 'transparent',
    backgroundLightness: 100,
    radius: '0',
    padding: '0',
  },

  // Date styling configuration
  date: {
    color: 'neutral',
    colorLightness: 900,
    style: '1px solid',
    fontSize: '1rem',
    background: 'transparent',
    backgroundLightness: 100,
    radius: '0',
    padding: '0',
  },
};