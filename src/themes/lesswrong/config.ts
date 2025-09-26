import { ThemeConfig } from '../theme-config.interface';

/**
 * LessWrong Theme Configuration
 *
 * Inspired by the LessWrong community website, featuring clean design,
 * high readability, and academic styling.
 */
export const config: ThemeConfig = {
  // Basic theme metadata
  name: 'LessWrong',
  id: 'lesswrong',
  description: 'Inspired by the LessWrong website with clean design and high readability',
  author: 'RoamStudio',
  version: '1.0.0',

  // CSS file paths (relative to RoamStudio/inline folder)
  cssFiles: {
    common: 'lesswrong-common.css',
    auto: 'lesswrong-auto.css',
    dark: 'lesswrong-dark.css',
    light: 'lesswrong-light.css',
  },

  // Page link styling configuration
  pageLink: {
    color: 'accent',
    colorLightness: 500,
    borderStyle: '1px solid',
  },

  // External link styling configuration
  externalLink: {
    color: 'accent',
    colorLightness: 500,
    style: '1px solid',
    weight: 'normal',
  },

  // Reference link styling configuration
  referenceLink: {
    color: 'gray',
    colorLightness: 600,
    style: '1px solid',
    weight: 'normal',
  },

  // Block link styling configuration
  blockLink: {
    color: 'gray',
    colorLightness: 700,
    style: '1px dotted',
    weight: 'normal',
  },

  // Tag styling configuration
  tag: {
    color: 'gray',
    colorLightness: 600,
    style: 'none',
    fontSize: '0.85rem',
    background: 'gray',
    backgroundLightness: 100,
    radius: '3px',
    padding: '2px 6px',
  },

  // Date styling configuration
  date: {
    color: 'gray',
    colorLightness: 500,
    style: 'none',
    fontSize: '0.9rem',
    background: 'transparent',
    backgroundLightness: 0,
    radius: '0',
    padding: '0',
  },
};