/**
 * Theme Configuration Interface
 *
 * Defines the structure for theme configurations to replace hardcoded switch statements.
 * Each theme will have a config.ts file implementing ThemeConfig interface.
 */

export interface ThemeConfig {
  // Basic theme metadata
  name: string;
  id: string;
  description?: string;
  author?: string;
  version?: string;

  // CSS file paths (relative to theme folder)
  cssFiles: {
    common: string;
    auto: string;
    dark: string;
    light: string;
  };

  // Page link styling configuration
  pageLink: {
    color: string;
    colorLightness: number;
    borderStyle: string;
  };

  // External link styling configuration
  externalLink: {
    color: string;
    colorLightness: number;
    style: string;
    weight: string;
  };

  // Reference link styling configuration
  referenceLink: {
    color: string;
    colorLightness: number;
    style: string;
    weight: string;
  };

  // Block link styling configuration
  blockLink: {
    color: string;
    colorLightness: number;
    style: string;
    weight: string;
  };

  // Tag styling configuration
  tag: {
    color: string;
    colorLightness: number;
    style: string;
    fontSize: string;
    background: string;
    backgroundLightness: number;
    radius: string;
    padding: string;
  };

  // Date styling configuration
  date: {
    color: string;
    colorLightness: number;
    style: string;
    fontSize: string;
    background: string;
    backgroundLightness: number;
    radius: string;
    padding: string;
  };
}

/**
 * Settings object type definition
 * Extracted from existing settings for type safety
 */
export interface Settings {
  "css-theme": string;
  "css-appearance": string;
  "css-font-family": string;
  "css-code-font-family": string;
  "css-heading-font-family": string;
  "css-heading-spacing": string;
  "css-heading-level1-color": string;
  "css-heading-level2-color": string;
  "css-heading-level3-color": string;
  "css-heading-level1-color-lightness": string;
  "css-heading-level2-color-lightness": string;
  "css-heading-level3-color-lightness": string;
  "css-heading-level1-size": string;
  "css-heading-level2-size": string;
  "css-heading-level3-size": string;
  "css-heading-level1-style": string;
  "css-heading-level2-style": string;
  "css-heading-level3-style": string;
  "css-heading-level1-weight": string;
  "css-heading-level2-weight": string;
  "css-heading-level3-weight": string;
  "css-font-size": string;
  "css-line-spacing": string;
  "css-code-font-size": string;
  "css-mobile-font-size": string;
  "css-external-link-color": string;
  "css-external-link-color-lightness": string;
  "css-external-link-style": string;
  "css-external-link-border-lightness": string;
  "css-external-link-weight": string;
  "css-page-link-color": string;
  "css-page-link-color-lightness": string;
  "css-page-link-style": string;
  "css-page-link-border-lightness": string;
  "css-page-link-weight": string;
  "css-reference-link-color": string;
  "css-reference-link-color-lightness": string;
  "css-reference-link-style": string;
  "css-reference-link-border-lightness": string;
  "css-reference-link-weight": string;
  "css-block-link-color": string;
  "css-block-link-color-lightness": string;
  "css-block-link-style": string;
  "css-block-link-border-lightness": string;
  "css-block-link-weight": string;
  "css-tag-color": string;
  "css-tag-color-lightness": string;
  "css-tag-style": string;
  "css-tag-font-size": string;
  "css-tag-background": string;
  "css-tag-background-lightness": string;
  "css-tag-radius": string;
  "css-tag-padding": string;
  "css-date-icon": boolean;
  "css-date-color": string;
  "css-date-color-lightness": string;
  "css-date-style": string;
  "css-date-font-size": string;
  "css-date-background": string;
  "css-date-background-lightness": string;
  "css-date-radius": string;
  "css-date-padding": string;
}

/**
 * Modules configuration type
 */
export interface ModulesConfig {
  "css-advanced-heading-spacing": boolean;
  "css-bullet-effects": boolean;
  "css-centered-search": boolean;
  "css-done": boolean;
  "css-dynamic-images": boolean;
  "css-dynamic-pdfs": boolean;
  "css-feather-icons": boolean;
  "css-hide-line-numbers": boolean;
  "css-hide-logo": boolean;
  "css-hide-shortcuts": boolean;
  "css-hide-sidebar-icons": boolean;
  "css-masonry": boolean;
  "css-logpage-minheight": boolean;
  "css-mobile-caret": boolean;
  "css-mobile-sidebar": boolean;
  "css-more-room": boolean;
  "css-no-animations": boolean;
  "css-subtle-controls": boolean;
  "css-non-breakable-dates": boolean;
  "css-topbar-borders": boolean;
  "css-sidebar-borders": boolean;
}

/**
 * CSS object type for theme CSS strings
 */
export interface CSSRegistry {
  [key: string]: string;
}

/**
 * Theme registry entry
 */
export interface ThemeRegistryEntry {
  config: ThemeConfig;
  cssLoaded: boolean;
}

/**
 * Complete theme registry
 */
export interface ThemeRegistry {
  [themeId: string]: ThemeRegistryEntry;
}