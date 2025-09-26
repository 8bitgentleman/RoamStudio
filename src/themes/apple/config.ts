import { ThemeConfig } from '../theme-config.interface';

/**
 * Apple Theme Configuration
 *
 * Inspired by Apple's design language, featuring clean typography,
 * subtle colors, and refined visual elements.
 */
export const config: ThemeConfig = {
  // Basic theme metadata
  name: 'Apple',
  id: 'apple',
  description: 'Inspired by Apple\'s design language with clean typography and subtle colors',
  author: 'RoamStudio',
  version: '1.0.0',

  // CSS file paths (relative to RoamStudio/inline folder)
  cssFiles: {
    common: 'apple-common.css',
    auto: 'apple-auto.css',
    dark: 'apple-dark.css',
    light: 'apple-light.css',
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
    color: 'accent',
    colorLightness: 600,
    style: 'none',
    fontSize: '0.9rem',
    background: 'accent',
    backgroundLightness: 100,
    radius: '6px',
    padding: '2px 6px',
  },

  // Date styling configuration
  date: {
    color: 'gray',
    colorLightness: 600,
    style: 'none',
    fontSize: '0.9rem',
    background: 'gray',
    backgroundLightness: 100,
    radius: '6px',
    padding: '2px 6px',
  },
};