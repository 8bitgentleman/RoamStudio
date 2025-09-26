/**
 * Theme Registry
 *
 * Manages theme registration, discovery, and access.
 * Provides backward compatibility layer for existing switch statements.
 */

import { ThemeConfig, ThemeRegistry, ThemeRegistryEntry, CSSRegistry } from './theme-config.interface';
import { BaseTheme, ThemeFactory } from './base-theme';

// Import all theme configurations
import { config as quattroConfig } from './quattro/config';
import { config as craftConfig } from './craft/config';
import { config as thingsConfig } from './things/config';
import { config as appleConfig } from './apple/config';
import { config as bearConfig } from './bear/config';
import { config as lesswrongConfig } from './lesswrong/config';

/**
 * Central theme registry for managing all available themes
 */
export class ThemeRegistryManager {
  private static instance: ThemeRegistryManager;
  private themes: ThemeRegistry = {};
  private cssRegistry: CSSRegistry = {};

  private constructor() {
    this.initializeThemes();
  }

  /**
   * Initialize and register all theme configurations
   */
  private initializeThemes(): void {
    // Register all theme configurations
    this.registerTheme(quattroConfig);
    this.registerTheme(craftConfig);
    this.registerTheme(thingsConfig);
    this.registerTheme(appleConfig);
    this.registerTheme(bearConfig);
    this.registerTheme(lesswrongConfig);
  }

  /**
   * Get singleton instance
   */
  public static getInstance(): ThemeRegistryManager {
    if (!ThemeRegistryManager.instance) {
      ThemeRegistryManager.instance = new ThemeRegistryManager();
    }
    return ThemeRegistryManager.instance;
  }

  /**
   * Register a theme configuration
   */
  public registerTheme(config: ThemeConfig): void {
    const configName = config.name || 'unknown theme';
    if (!ThemeFactory.validateThemeConfig(config)) {
      console.warn(`Invalid theme configuration for ${configName}`);
      return;
    }

    this.themes[config.id] = {
      config,
      cssLoaded: false,
    };
  }

  /**
   * Register CSS for a theme
   */
  public registerThemeCSS(themeId: string, cssType: string, css: string): void {
    const key = `${themeId}-${cssType}`;
    this.cssRegistry[key] = css;

    // Mark theme as CSS loaded if all variants are present
    if (this.themes[themeId]) {
      const requiredCSS = ['common', 'auto', 'dark', 'light'];
      const allLoaded = requiredCSS.every(type =>
        this.cssRegistry[`${themeId}-${type}`] && this.cssRegistry[`${themeId}-${type}`].length > 0
      );
      this.themes[themeId].cssLoaded = allLoaded;
    }
  }

  /**
   * Get theme by ID
   */
  public getTheme(themeId: string): BaseTheme | null {
    const themeEntry = this.themes[themeId];
    if (!themeEntry) {
      return null;
    }

    return ThemeFactory.createTheme(themeEntry.config, this.cssRegistry);
  }

  /**
   * Get all registered theme IDs
   */
  public getThemeIds(): string[] {
    return Object.keys(this.themes);
  }

  /**
   * Get all theme names for UI dropdown
   */
  public getThemeNames(): string[] {
    return Object.values(this.themes).map(entry => entry.config.name);
  }

  /**
   * Get theme configurations for settings panel
   */
  public getThemeConfigs(): ThemeConfig[] {
    return Object.values(this.themes).map(entry => entry.config);
  }

  /**
   * Check if theme exists
   */
  public hasTheme(themeId: string): boolean {
    return themeId in this.themes;
  }

  /**
   * Check if theme CSS is loaded
   */
  public isThemeCSSLoaded(themeId: string): boolean {
    return this.themes[themeId]?.cssLoaded || false;
  }

  /**
   * Get CSS registry (for backward compatibility)
   */
  public getCSSRegistry(): CSSRegistry {
    return { ...this.cssRegistry };
  }

  /**
   * Set CSS registry (for backward compatibility)
   */
  public setCSSRegistry(cssRegistry: CSSRegistry): void {
    this.cssRegistry = { ...cssRegistry };

    // Update CSS loaded status for all themes
    Object.keys(this.themes).forEach(themeId => {
      const requiredCSS = ['common', 'auto', 'dark', 'light'];
      const allLoaded = requiredCSS.every(type =>
        this.cssRegistry[`${themeId}-${type}`] && this.cssRegistry[`${themeId}-${type}`].length > 0
      );
      this.themes[themeId].cssLoaded = allLoaded;
    });
  }

  /**
   * Backward compatibility: Get page link config for theme (replaces switch statements)
   */
  public getPageLinkConfig(themeId: string) {
    const theme = this.getTheme(themeId);
    if (!theme) {
      return { color: "accent", colorLightness: 600, borderStyle: "0px solid " };
    }
    return theme.getPageLinkConfig();
  }

  /**
   * Backward compatibility: Get external link config for theme
   */
  public getExternalLinkConfig(themeId: string) {
    const theme = this.getTheme(themeId);
    if (!theme) {
      return { color: "accent", colorLightness: 600, style: "normal", weight: "normal" };
    }
    return theme.getExternalLinkConfig();
  }

  /**
   * Backward compatibility: Get reference link config for theme
   */
  public getReferenceLinkConfig(themeId: string) {
    const theme = this.getTheme(themeId);
    if (!theme) {
      return { color: "accent", colorLightness: 600, style: "normal", weight: "normal" };
    }
    return theme.getReferenceLinkConfig();
  }

  /**
   * Backward compatibility: Get block link config for theme
   */
  public getBlockLinkConfig(themeId: string) {
    const theme = this.getTheme(themeId);
    if (!theme) {
      return { color: "accent", colorLightness: 600, style: "normal", weight: "normal" };
    }
    return theme.getBlockLinkConfig();
  }

  /**
   * Backward compatibility: Get tag config for theme
   */
  public getTagConfig(themeId: string) {
    const theme = this.getTheme(themeId);
    if (!theme) {
      return {
        color: "neutral",
        colorLightness: 600,
        style: "normal",
        fontSize: "Theme Default",
        background: "neutral",
        backgroundLightness: 100,
        radius: "Theme Default",
        padding: "Theme Default",
      };
    }
    return theme.getTagConfig();
  }

  /**
   * Backward compatibility: Get date config for theme
   */
  public getDateConfig(themeId: string) {
    const theme = this.getTheme(themeId);
    if (!theme) {
      return {
        color: "neutral",
        colorLightness: 600,
        style: "normal",
        fontSize: "Theme Default",
        background: "neutral",
        backgroundLightness: 100,
        radius: "Theme Default",
        padding: "Theme Default",
      };
    }
    return theme.getDateConfig();
  }

  /**
   * Clear all themes (for testing)
   */
  public clear(): void {
    this.themes = {};
    this.cssRegistry = {};
  }
}

// Export singleton instance for easy access
export const themeRegistry = ThemeRegistryManager.getInstance();