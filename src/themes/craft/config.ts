import { ThemeConfig } from '../theme-config.interface';

/**
 * Craft Theme Configuration
 *
 * Inspired by the Craft app design, featuring bold accent colors,
 * rounded elements, and distinctive styling.
 */
export const config: ThemeConfig = {
  // Basic theme metadata
  name: 'Craft',
  id: 'craft',
  description: 'Inspired by the Craft app design with bold accents and rounded elements',
  author: 'RoamStudio',
  version: '1.0.0',

  // CSS file paths (relative to RoamStudio/inline folder)
  cssFiles: {
    common: 'craft-common.css',
    auto: 'craft-auto.css',
    dark: 'craft-dark.css',
    light: 'craft-light.css',
  },

  // Page link styling configuration
  pageLink: {
    color: 'gray',
    colorLightness: 900,
    borderStyle: '3px solid',
  },

  // External link styling configuration
  externalLink: {
    color: 'accent',
    colorLightness: 900,
    style: '3px solid',
    weight: 'normal',
  },

  // Reference link styling configuration
  referenceLink: {
    color: 'accent',
    colorLightness: 900,
    style: '3px solid',
    weight: 'normal',
  },

  // Block link styling configuration
  blockLink: {
    color: 'gray',
    colorLightness: 900,
    style: '1px dotted',
    weight: 'normal',
  },

  // Tag styling configuration
  tag: {
    color: 'gray',
    colorLightness: 600,
    style: 'none',
    fontSize: '0.9rem',
    background: 'gray',
    backgroundLightness: 150,
    radius: '15px',
    padding: '2px 8px',
  },

  // Date styling configuration
  date: {
    color: 'gray',
    colorLightness: 600,
    style: 'none',
    fontSize: '0.9rem',
    background: 'gray',
    backgroundLightness: 150,
    radius: '15px',
    padding: '2px 8px',
  },
};