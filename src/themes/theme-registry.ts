/**
 * Theme Registry
 *
 * Manages theme registration, discovery, and access.
 * Provides backward compatibility layer for existing switch statements.
 * Enhanced with comprehensive validation and error handling for Phase 5.
 */

import { ThemeConfig, ThemeRegistry, ThemeRegistryEntry, CSSRegistry } from './theme-config.interface';
import { BaseTheme, ThemeFactory } from './base-theme';
import { themeValidator, ValidationResult, DEFAULT_THEME_CONFIG } from './theme-validation';

// Import auto-discovered theme configurations
import { discoveredThemes, themeDiscoveryInfo } from './auto-discovered-themes';

/**
 * Central theme registry for managing all available themes
 */
export class ThemeRegistryManager {
  private static instance: ThemeRegistryManager;
  private themes: ThemeRegistry = {};
  private cssRegistry: CSSRegistry = {};
  private validationErrors: { [themeId: string]: ValidationResult } = {};
  private fallbackThemes: { [originalId: string]: string } = {};

  private constructor() {
    this.initializeThemes();
  }

  /**
   * Initialize and register all theme configurations with enhanced validation
   * Uses auto-discovery system to register all themes found in /src/themes/
   */
  private initializeThemes(): void {
    console.log(`Theme Registry: Initializing ${themeDiscoveryInfo.themeCount} auto-discovered themes`);
    console.log(`Discovery metadata:`, themeDiscoveryInfo);

    // Validate all themes at startup
    const startupValidation = themeValidator.validateThemesAtStartup(discoveredThemes);

    // Register valid themes
    startupValidation.valid.forEach(config => {
      this.registerTheme(config);
    });

    // Handle invalid themes with fallbacks
    startupValidation.invalid.forEach(({ config, result }) => {
      this.handleInvalidTheme(config, result);
    });

    // Log startup validation summary
    console.log(`Theme Registry: Startup validation complete:`, startupValidation.summary);
    console.log(`Theme Registry: Successfully registered ${Object.keys(this.themes).length} themes`);

    // Ensure default fallback theme is registered
    this.ensureDefaultFallbackTheme();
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
   * Register a theme configuration with comprehensive validation and error handling
   */
  public registerTheme(config: ThemeConfig): void {
    const configName = config.name || 'unknown theme';

    try {
      // Enhanced validation using the new validation system
      const validation = themeValidator.validateTheme(config, {
        strict: false,
        validateMetadata: true,
        developmentMode: process.env.NODE_ENV === 'development',
      });

      // Store validation results for debugging
      this.validationErrors[config.id] = validation;

      if (!validation.valid) {
        console.warn(`Theme Registry: Theme ${configName} failed validation:`, {
          errors: validation.errors,
          warnings: validation.warnings,
          severity: validation.severity,
        });
        return;
      }

      // Check for duplicate theme IDs
      if (this.themes[config.id]) {
        console.warn(`Theme Registry: Duplicate theme ID '${config.id}' for ${configName}, skipping registration`);
        return;
      }

      // Register the theme
      this.themes[config.id] = {
        config,
        cssLoaded: false,
      };

      // Log registration with validation summary
      if (validation.warnings.length > 0) {
        console.log(`Theme Registry: Registered theme '${config.name}' (${config.id}) with warnings:`, validation.warnings);
      } else {
        console.log(`Theme Registry: Registered theme '${config.name}' (${config.id})`);
      }
    } catch (error) {
      console.error(`Theme Registry: Critical error registering theme ${configName}:`, error);
      // Store critical error for debugging
      this.validationErrors[config.id] = {
        valid: false,
        errors: [`Critical registration error: ${error instanceof Error ? error.message : 'Unknown error'}`],
        warnings: [],
        severity: 'critical',
        metadata: {
          themeId: config.id,
          themeName: config.name,
          validationTime: new Date().toISOString(),
          category: 'registration-error',
        },
      };
    }
  }

  /**
   * Handle invalid theme with fallback creation
   */
  private handleInvalidTheme(config: Partial<ThemeConfig>, validationResult: ValidationResult): void {
    const configName = config.name || config.id || 'unknown theme';

    console.warn(`Theme Registry: Handling invalid theme ${configName}:`, {
      errors: validationResult.errors,
      warnings: validationResult.warnings,
      severity: validationResult.severity,
    });

    // Store validation errors for debugging
    if (config.id) {
      this.validationErrors[config.id] = validationResult;
    }

    // If the theme is not critically broken, try to create a fallback
    if (validationResult.severity !== 'critical' && config.id && config.name) {
      try {
        const fallbackConfig = this.createFallbackThemeConfig(config);
        const fallbackValidation = themeValidator.validateTheme(fallbackConfig);

        if (fallbackValidation.valid) {
          this.themes[fallbackConfig.id] = {
            config: fallbackConfig,
            cssLoaded: false,
          };

          // Track fallback relationship
          this.fallbackThemes[config.id] = fallbackConfig.id;

          console.log(`Theme Registry: Created fallback theme '${fallbackConfig.name}' for invalid theme '${configName}'`);
        } else {
          console.error(`Theme Registry: Failed to create valid fallback for theme '${configName}'`);
        }
      } catch (error) {
        console.error(`Theme Registry: Error creating fallback for theme '${configName}':`, error);
      }
    }
  }

  /**
   * Create fallback theme configuration
   */
  private createFallbackThemeConfig(originalConfig: Partial<ThemeConfig>): ThemeConfig {
    const fallbackConfig = { ...DEFAULT_THEME_CONFIG };

    // Preserve safe elements from original
    if (originalConfig.name && typeof originalConfig.name === 'string') {
      fallbackConfig.name = `${originalConfig.name} (Safe Mode)`;
    }

    if (originalConfig.id && typeof originalConfig.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(originalConfig.id)) {
      fallbackConfig.id = `${originalConfig.id}-safe`;
    }

    if (originalConfig.description) {
      fallbackConfig.description = `Safe fallback for: ${originalConfig.description}`;
    }

    if (originalConfig.author) {
      fallbackConfig.author = originalConfig.author;
    }

    return fallbackConfig;
  }

  /**
   * Ensure default fallback theme is always available
   */
  private ensureDefaultFallbackTheme(): void {
    const fallbackId = 'system-default-fallback';

    if (!this.themes[fallbackId]) {
      const fallbackConfig = { ...DEFAULT_THEME_CONFIG };
      fallbackConfig.id = fallbackId;
      fallbackConfig.name = 'System Default (Fallback)';
      fallbackConfig.description = 'System fallback theme for error recovery';

      this.themes[fallbackId] = {
        config: fallbackConfig,
        cssLoaded: false,
      };

      console.log('Theme Registry: Registered system default fallback theme');
    }
  }

  /**
   * Legacy validation method - now delegates to enhanced validation
   * @deprecated Use the enhanced validation system directly
   */
  private validateThemeConfiguration(config: ThemeConfig): { valid: boolean; error?: string } {
    const result = themeValidator.validateTheme(config, { strict: false });
    return {
      valid: result.valid,
      error: result.errors.length > 0 ? result.errors[0] : undefined,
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
   * Get theme by ID with enhanced error handling and fallback support
   */
  public getTheme(themeId: string): BaseTheme | null {
    try {
      const themeEntry = this.themes[themeId];
      if (!themeEntry) {
        console.warn(`Theme Registry: Theme '${themeId}' not found`);

        // Check if there's a fallback theme
        const fallbackId = this.getFallbackThemeId(themeId);
        if (fallbackId && this.themes[fallbackId]) {
          console.log(`Theme Registry: Using fallback theme '${fallbackId}' for '${themeId}'`);
          return this.createThemeInstance(this.themes[fallbackId]);
        }

        return null;
      }

      return this.createThemeInstance(themeEntry);
    } catch (error) {
      console.error(`Theme Registry: Error getting theme '${themeId}':`, error);
      return this.getSystemFallbackTheme();
    }
  }

  /**
   * Create theme instance with enhanced error handling
   */
  private createThemeInstance(themeEntry: ThemeRegistryEntry): BaseTheme | null {
    try {
      // Use the enhanced creation method with validation
      const { theme, warnings } = ThemeFactory.createThemeWithValidation(themeEntry.config, this.cssRegistry);

      if (warnings.length > 0) {
        console.warn(`Theme Registry: Warnings creating theme '${themeEntry.config.name}':`, warnings);
      }

      return theme;
    } catch (error) {
      console.error(`Theme Registry: Failed to create theme instance for '${themeEntry.config.name}':`, error);
      return this.getSystemFallbackTheme();
    }
  }

  /**
   * Get fallback theme ID for a given theme
   */
  private getFallbackThemeId(originalThemeId: string): string | null {
    return this.fallbackThemes[originalThemeId] || null;
  }

  /**
   * Get system fallback theme
   */
  private getSystemFallbackTheme(): BaseTheme | null {
    try {
      const fallbackId = 'system-default-fallback';
      const fallbackEntry = this.themes[fallbackId];

      if (fallbackEntry) {
        return ThemeFactory.createTheme(fallbackEntry.config, this.cssRegistry);
      }

      // Last resort: create a minimal theme on the fly
      console.warn('Theme Registry: Creating emergency fallback theme');
      return ThemeFactory.createTheme(DEFAULT_THEME_CONFIG, this.cssRegistry);
    } catch (error) {
      console.error('Theme Registry: Critical error - unable to create any fallback theme:', error);
      return null;
    }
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
   * Get theme ID from display name
   * @param displayName - The theme display name (e.g., "Things")
   * @returns The theme ID (e.g., "things") or null if not found
   */
  public getThemeIdFromName(displayName: string): string | null {
    const entry = Object.values(this.themes).find(entry => entry.config.name === displayName);
    return entry ? entry.config.id : null;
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
   * Get auto-discovery information
   */
  public getDiscoveryInfo(): typeof themeDiscoveryInfo {
    return themeDiscoveryInfo;
  }

  /**
   * Get comprehensive debug information including validation results
   */
  public getThemesDebugInfo(): {
    registered: string[];
    available: string[];
    discoveryTime: string;
    totalCount: number;
    validationErrors: { [themeId: string]: ValidationResult };
    fallbackMappings: { [originalId: string]: string };
    validationSummary: {
      totalValidated: number;
      validThemes: number;
      invalidThemes: number;
      themesWithWarnings: number;
      criticalErrors: number;
    };
  } {
    const validationSummary = {
      totalValidated: Object.keys(this.validationErrors).length,
      validThemes: Object.values(this.validationErrors).filter(r => r.valid).length,
      invalidThemes: Object.values(this.validationErrors).filter(r => !r.valid).length,
      themesWithWarnings: Object.values(this.validationErrors).filter(r => r.warnings.length > 0).length,
      criticalErrors: Object.values(this.validationErrors).filter(r => r.severity === 'critical').length,
    };

    return {
      registered: Object.keys(this.themes),
      available: themeDiscoveryInfo.themes.map(t => t.name),
      discoveryTime: themeDiscoveryInfo.discoveredAt,
      totalCount: themeDiscoveryInfo.themeCount,
      validationErrors: this.validationErrors,
      fallbackMappings: this.fallbackThemes,
      validationSummary,
    };
  }

  /**
   * Get validation results for a specific theme
   */
  public getThemeValidationResult(themeId: string): ValidationResult | null {
    return this.validationErrors[themeId] || null;
  }

  /**
   * Check if theme has validation errors
   */
  public hasValidationErrors(themeId: string): boolean {
    const result = this.validationErrors[themeId];
    return result ? !result.valid : false;
  }

  /**
   * Get all themes with validation issues
   */
  public getThemesWithIssues(): {
    themeId: string;
    themeName: string;
    validationResult: ValidationResult;
  }[] {
    return Object.entries(this.validationErrors)
      .filter(([_, result]) => !result.valid || result.warnings.length > 0)
      .map(([themeId, result]) => ({
        themeId,
        themeName: result.metadata?.themeName || 'Unknown',
        validationResult: result,
      }));
  }

  /**
   * Refresh themes from auto-discovery (for development)
   * Note: This requires a rebuild to pick up new themes
   */
  public refreshThemes(): void {
    console.log('Theme Registry: Refresh requested - rebuild required for new themes');
    console.log('Current discovery info:', this.getDiscoveryInfo());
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
   * Clear all themes and validation data (for testing)
   */
  public clear(): void {
    this.themes = {};
    this.cssRegistry = {};
    this.validationErrors = {};
    this.fallbackThemes = {};
  }
}

// Export singleton instance for easy access
export const themeRegistry = ThemeRegistryManager.getInstance();