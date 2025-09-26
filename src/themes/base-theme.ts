/**
 * Base Theme Class
 *
 * Provides common functionality for all themes including CSS loading,
 * configuration validation, and styling rule application.
 * Enhanced with comprehensive validation and error handling for Phase 5.
 */

import { ThemeConfig, CSSRegistry } from './theme-config.interface';
import { themeValidator, ValidationResult, DEFAULT_THEME_CONFIG } from './theme-validation';

/**
 * Base class for all themes with common functionality
 */
export class BaseTheme {
  protected config: ThemeConfig;
  protected cssRegistry: CSSRegistry;

  constructor(config: ThemeConfig, cssRegistry: CSSRegistry) {
    // Enhanced validation with fallback support
    const validationResult = this.enhancedValidateConfig(config);

    if (!validationResult.valid) {
      console.warn(`Theme ${config.name || config.id} failed validation, using fallback configuration`);
      this.config = this.createFallbackConfig(config);
    } else {
      this.config = config;
    }

    this.cssRegistry = cssRegistry;
  }

  /**
   * Enhanced theme configuration validation with comprehensive error handling
   */
  private enhancedValidateConfig(config: ThemeConfig): ValidationResult {
    try {
      // Use the enhanced validation system
      const result = themeValidator.validateTheme(config, {
        strict: false,
        validateMetadata: true,
        developmentMode: process.env.NODE_ENV === 'development',
      });

      // Log validation results for debugging
      if (!result.valid) {
        console.error(`Theme validation failed for ${config.name || config.id}:`, {
          errors: result.errors,
          warnings: result.warnings,
          severity: result.severity,
        });
      } else if (result.warnings.length > 0) {
        console.warn(`Theme validation warnings for ${config.name || config.id}:`, {
          warnings: result.warnings,
        });
      }

      return result;
    } catch (error) {
      console.error(`Critical error during theme validation for ${config.name || config.id}:`, error);
      return {
        valid: false,
        errors: [`Critical validation error: ${error instanceof Error ? error.message : 'Unknown error'}`],
        warnings: [],
        severity: 'critical',
        metadata: {
          themeId: config.id,
          themeName: config.name,
          validationTime: new Date().toISOString(),
          category: 'critical-error',
        },
      };
    }
  }

  /**
   * Create fallback configuration by merging with default theme
   */
  private createFallbackConfig(originalConfig: ThemeConfig): ThemeConfig {
    const fallbackConfig = { ...DEFAULT_THEME_CONFIG };

    // Preserve valid parts of the original configuration
    if (originalConfig.name && typeof originalConfig.name === 'string') {
      fallbackConfig.name = `${originalConfig.name} (Fallback)`;
    }

    if (originalConfig.id && typeof originalConfig.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(originalConfig.id)) {
      fallbackConfig.id = `${originalConfig.id}-fallback`;
    }

    if (originalConfig.description) {
      fallbackConfig.description = `Fallback for ${originalConfig.description}`;
    }

    // Try to preserve valid configuration sections
    this.mergeValidConfigSections(originalConfig, fallbackConfig);

    console.log(`Created fallback configuration for theme ${originalConfig.name || originalConfig.id}`);
    return fallbackConfig;
  }

  /**
   * Merge valid configuration sections from original to fallback
   */
  private mergeValidConfigSections(original: ThemeConfig, fallback: ThemeConfig): void {
    const configSections = ['pageLink', 'externalLink', 'referenceLink', 'blockLink', 'tag', 'date'];

    for (const section of configSections) {
      const originalSection = original[section as keyof ThemeConfig];
      if (originalSection && typeof originalSection === 'object') {
        try {
          // Validate individual section
          const sectionResult = this.validateConfigSection(originalSection, section);
          if (sectionResult.valid) {
            (fallback as any)[section] = { ...originalSection };
          }
        } catch (error) {
          console.warn(`Failed to merge ${section} section from original theme:`, error);
        }
      }
    }
  }

  /**
   * Validate individual configuration section
   */
  private validateConfigSection(section: any, sectionName: string): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!section || typeof section !== 'object') {
      errors.push(`${sectionName} must be an object`);
      return { valid: false, errors };
    }

    // Check required fields based on section type
    const requiredFields: { [key: string]: string[] } = {
      pageLink: ['color', 'colorLightness', 'borderStyle'],
      externalLink: ['color', 'colorLightness', 'style', 'weight'],
      referenceLink: ['color', 'colorLightness', 'style', 'weight'],
      blockLink: ['color', 'colorLightness', 'style', 'weight'],
      tag: ['color', 'colorLightness', 'style', 'fontSize', 'background', 'backgroundLightness', 'radius', 'padding'],
      date: ['color', 'colorLightness', 'style', 'fontSize', 'background', 'backgroundLightness', 'radius', 'padding'],
    };

    const required = requiredFields[sectionName] || [];
    for (const field of required) {
      if (section[field] === undefined || section[field] === null) {
        errors.push(`Missing required field ${field} in ${sectionName}`);
      }
    }

    return { valid: errors.length === 0, errors };
  }

  /**
   * Legacy validation method for backward compatibility
   */
  private validateConfig(): void {
    // This method is now handled by enhancedValidateConfig in constructor
    // Kept for backward compatibility but functionality moved to constructor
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
   * Check if theme CSS is loaded with enhanced error handling
   */
  public isCSSLoaded(): boolean {
    try {
      const themeKeys = [
        `${this.config.id}-common`,
        `${this.config.id}-auto`,
        `${this.config.id}-dark`,
        `${this.config.id}-light`
      ];

      const loadedStatus = themeKeys.map(key => ({
        key,
        loaded: this.cssRegistry[key] && this.cssRegistry[key].length > 0
      }));

      const allLoaded = loadedStatus.every(status => status.loaded);

      if (!allLoaded) {
        const missingKeys = loadedStatus.filter(status => !status.loaded).map(status => status.key);
        console.warn(`Theme ${this.config.name} missing CSS for: ${missingKeys.join(', ')}`);
      }

      return allLoaded;
    } catch (error) {
      console.error(`Error checking CSS loaded status for theme ${this.config.name}:`, error);
      return false;
    }
  }

  /**
   * Get CSS for specific variant with error handling
   */
  public getCSS(variant: 'common' | 'auto' | 'dark' | 'light'): string {
    try {
      const key = `${this.config.id}-${variant}`;
      const css = this.cssRegistry[key];

      if (!css) {
        console.warn(`CSS not found for theme ${this.config.name}, variant ${variant}`);
        return '';
      }

      if (css.length === 0) {
        console.warn(`Empty CSS content for theme ${this.config.name}, variant ${variant}`);
      }

      return css;
    } catch (error) {
      console.error(`Error retrieving CSS for theme ${this.config.name}, variant ${variant}:`, error);
      return '';
    }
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
   * Create a theme instance from configuration (legacy method)
   * @deprecated Use createThemeWithValidation for enhanced error handling
   */
  public static createTheme(config: ThemeConfig, cssRegistry: CSSRegistry): BaseTheme {
    return new BaseTheme(config, cssRegistry);
  }

  /**
   * Enhanced theme configuration validation with comprehensive error handling
   */
  public static validateThemeConfig(config: Partial<ThemeConfig>): config is ThemeConfig {
    try {
      // Use the enhanced validation system
      const result = themeValidator.validateTheme(config, {
        strict: false,
        skipFileSystem: true,
      });

      return result.valid;
    } catch (error) {
      console.error('Critical error during theme validation:', error);
      return false;
    }
  }

  /**
   * Enhanced theme creation with validation and fallback
   */
  public static createThemeWithValidation(
    config: Partial<ThemeConfig>,
    cssRegistry: CSSRegistry
  ): { theme: BaseTheme; warnings: string[] } {
    const warnings: string[] = [];

    try {
      // Validate configuration
      const validationResult = themeValidator.validateTheme(config, {
        strict: false,
        validateMetadata: true,
        developmentMode: process.env.NODE_ENV === 'development',
      });

      if (!validationResult.valid) {
        warnings.push(`Theme validation failed: ${validationResult.errors.join(', ')}`);
        warnings.push('Using fallback configuration');

        // Create fallback theme
        const fallbackConfig = { ...DEFAULT_THEME_CONFIG };
        if (config.name) fallbackConfig.name = `${config.name} (Fallback)`;
        if (config.id) fallbackConfig.id = `${config.id}-fallback`;

        return {
          theme: new BaseTheme(fallbackConfig, cssRegistry),
          warnings
        };
      }

      // Add validation warnings
      warnings.push(...validationResult.warnings);

      return {
        theme: new BaseTheme(config as ThemeConfig, cssRegistry),
        warnings
      };
    } catch (error) {
      const errorMessage = `Critical error creating theme: ${error instanceof Error ? error.message : 'Unknown error'}`;
      warnings.push(errorMessage);
      console.error(errorMessage, error);

      // Return default fallback theme
      return {
        theme: new BaseTheme(DEFAULT_THEME_CONFIG, cssRegistry),
        warnings
      };
    }
  }
}