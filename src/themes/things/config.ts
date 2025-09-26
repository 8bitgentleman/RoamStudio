import { ThemeConfig } from '../theme-config.interface';

/**
 * Things Theme Configuration
 *
 * Inspired by the Things task manager, featuring green accent colors,
 * clean design, and minimal borders.
 */
export const config: ThemeConfig = {
  // Basic theme metadata
  name: 'Things',
  id: 'things',
  description: 'Inspired by the Things task manager with green accents and clean design',
  author: 'RoamStudio',
  version: '1.0.0',

  // CSS file paths (relative to RoamStudio/inline folder)
  cssFiles: {
    common: 'things-common.css',
    auto: 'things-auto.css',
    dark: 'things-dark.css',
    light: 'things-light.css',
  },

  // Page link styling configuration
  pageLink: {
    color: 'accent',
    colorLightness: 500,
    borderStyle: '0px solid',
  },

  // External link styling configuration
  externalLink: {
    color: 'gray',
    colorLightness: 700,
    style: '0px solid',
    weight: 'normal',
  },

  // Reference link styling configuration
  referenceLink: {
    color: 'gray',
    colorLightness: 700,
    style: '0px solid',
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
    color: 'accGreen',
    colorLightness: 900,
    style: 'none',
    fontSize: '0.9rem',
    background: 'accGreen',
    backgroundLightness: 700,
    radius: '15px',
    padding: '2px 8px',
  },

  // Date styling configuration
  date: {
    color: 'accGreen',
    colorLightness: 900,
    style: 'none',
    fontSize: '0.9rem',
    background: 'accGreen',
    backgroundLightness: 300,
    radius: '15px',
    padding: '2px 8px',
  },
};