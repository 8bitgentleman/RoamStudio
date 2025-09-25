/**
 * Base Theme Class
 *
 * Provides common functionality for all themes including CSS loading,
 * configuration validation, and styling rule application.
 */

import { ThemeConfig, CSSRegistry } from './theme-config.interface';

/**
 * Base class for all themes with common functionality
 */
export class BaseTheme {
  protected config: ThemeConfig;
  protected cssRegistry: CSSRegistry;

  constructor(config: ThemeConfig, cssRegistry: CSSRegistry) {
    this.config = config;
    this.cssRegistry = cssRegistry;
    this.validateConfig();
  }

  /**
   * Validate theme configuration
   */
  private validateConfig(): void {
    const required = ['name', 'id', 'cssFiles', 'pageLink', 'externalLink'];
    for (const field of required) {
      if (!this.config[field as keyof ThemeConfig]) {
        throw new Error(`Theme ${this.config.name || 'unknown'} missing required field: ${field}`);
      }
    }

    // Validate CSS files structure
    const requiredCssFiles = ['common', 'auto', 'dark', 'light'];
    for (const cssFile of requiredCssFiles) {
      if (!this.config.cssFiles[cssFile as keyof typeof this.config.cssFiles]) {
        throw new Error(`Theme ${this.config.name} missing CSS file: ${cssFile}`);
      }
    }
  }

  /**
   * Get theme configuration
   */
  public getConfig(): ThemeConfig {
    return { ...this.config };
  }

  /**
   * Get theme ID
   */
  public getId(): string {
    return this.config.id;
  }

  /**
   * Get theme name
   */
  public getName(): string {
    return this.config.name;
  }

  /**
   * Get page link configuration
   */
  public getPageLinkConfig() {
    return {
      color: this.config.pageLink.color,
      colorLightness: this.config.pageLink.colorLightness,
      borderStyle: this.config.pageLink.borderStyle,
    };
  }

  /**
   * Get external link configuration
   */
  public getExternalLinkConfig() {
    return {
      color: this.config.externalLink.color,
      colorLightness: this.config.externalLink.colorLightness,
      style: this.config.externalLink.style,
      weight: this.config.externalLink.weight,
    };
  }

  /**
   * Get reference link configuration
   */
  public getReferenceLinkConfig() {
    return {
      color: this.config.referenceLink.color,
      colorLightness: this.config.referenceLink.colorLightness,
      style: this.config.referenceLink.style,
      weight: this.config.referenceLink.weight,
    };
  }

  /**
   * Get block link configuration
   */
  public getBlockLinkConfig() {
    return {
      color: this.config.blockLink.color,
      colorLightness: this.config.blockLink.colorLightness,
      style: this.config.blockLink.style,
      weight: this.config.blockLink.weight,
    };
  }

  /**
   * Get tag configuration
   */
  public getTagConfig() {
    return {
      color: this.config.tag.color,
      colorLightness: this.config.tag.colorLightness,
      style: this.config.tag.style,
      fontSize: this.config.tag.fontSize,
      background: this.config.tag.background,
      backgroundLightness: this.config.tag.backgroundLightness,
      radius: this.config.tag.radius,
      padding: this.config.tag.padding,
    };
  }

  /**
   * Get date configuration
   */
  public getDateConfig() {
    return {
      color: this.config.date.color,
      colorLightness: this.config.date.colorLightness,
      style: this.config.date.style,
      fontSize: this.config.date.fontSize,
      background: this.config.date.background,
      backgroundLightness: this.config.date.backgroundLightness,
      radius: this.config.date.radius,
      padding: this.config.date.padding,
    };
  }

  /**
   * Check if theme CSS is loaded
   */
  public isCSSLoaded(): boolean {
    const themeKeys = [
      `${this.config.id}-common`,
      `${this.config.id}-auto`,
      `${this.config.id}-dark`,
      `${this.config.id}-light`
    ];

    return themeKeys.every(key =>
      this.cssRegistry[key] && this.cssRegistry[key].length > 0
    );
  }

  /**
   * Get CSS for specific variant
   */
  public getCSS(variant: 'common' | 'auto' | 'dark' | 'light'): string {
    const key = `${this.config.id}-${variant}`;
    return this.cssRegistry[key] || '';
  }

  /**
   * Get all CSS variants for this theme
   */
  public getAllCSS(): { [key: string]: string } {
    return {
      [`${this.config.id}-common`]: this.getCSS('common'),
      [`${this.config.id}-auto`]: this.getCSS('auto'),
      [`${this.config.id}-dark`]: this.getCSS('dark'),
      [`${this.config.id}-light`]: this.getCSS('light'),
    };
  }

  /**
   * Apply theme-specific styling rules (replaces switch statements)
   */
  public applyStyleRules(settings: any): void {
    // This will be called instead of switch statements
    // Each theme's configuration will be applied automatically
  }
}

/**
 * Theme factory for creating theme instances
 */
export class ThemeFactory {
  /**
   * Create a theme instance from configuration
   */
  public static createTheme(config: ThemeConfig, cssRegistry: CSSRegistry): BaseTheme {
    return new BaseTheme(config, cssRegistry);
  }

  /**
   * Validate theme configuration before creation
   */
  public static validateThemeConfig(config: Partial<ThemeConfig>): config is ThemeConfig {
    try {
      const required = ['name', 'id', 'cssFiles', 'pageLink', 'externalLink'];
      for (const field of required) {
        if (!config[field as keyof ThemeConfig]) {
          return false;
        }
      }
      return true;
    } catch {
      return false;
    }
  }
}