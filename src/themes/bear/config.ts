import { ThemeConfig } from '../theme-config.interface';

/**
 * Bear Theme Configuration
 *
 * Inspired by the Bear note-taking app, featuring warm colors,
 * comfortable typography, and a focus on readability.
 */
export const config: ThemeConfig = {
  // Basic theme metadata
  name: 'Bear',
  id: 'bear',
  description: 'Inspired by the Bear note-taking app with warm colors and comfortable typography',
  author: 'RoamStudio',
  version: '1.0.0',

  // CSS file paths (relative to RoamStudio/inline folder)
  cssFiles: {
    common: 'bear-common.css',
    auto: 'bear-auto.css',
    dark: 'bear-dark.css',
    light: 'bear-light.css',
  },

  // Page link styling configuration
  pageLink: {
    color: 'accent',
    colorLightness: 600,
    borderStyle: '1px solid',
  },

  // External link styling configuration
  externalLink: {
    color: 'accent',
    colorLightness: 600,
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
    colorLightness: 700,
    style: 'none',
    fontSize: '0.9rem',
    background: 'accent',
    backgroundLightness: 100,
    radius: '12px',
    padding: '3px 8px',
  },

  // Date styling configuration
  date: {
    color: 'gray',
    colorLightness: 600,
    style: 'none',
    fontSize: '0.9rem',
    background: 'gray',
    backgroundLightness: 100,
    radius: '12px',
    padding: '3px 8px',
  },
};