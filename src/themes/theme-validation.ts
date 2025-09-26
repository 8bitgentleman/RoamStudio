/**
 * Enhanced Theme Validation System for Phase 5
 *
 * Provides comprehensive validation for theme configurations including:
 * - CSS file validation (for future file system support)
 * - Runtime error handling with graceful fallbacks
 * - Development warnings and debugging
 * - Startup validation
 * - Default theme fallback mechanisms
 */

import { ThemeConfig, CSSRegistry } from './theme-config.interface';

/**
 * Validation result interface
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  severity: 'critical' | 'high' | 'medium' | 'low';
  metadata?: {
    themeId?: string;
    themeName?: string;
    validationTime?: string;
    category?: string;
  };
}

/**
 * Enhanced validation options
 */
export interface ValidationOptions {
  checkCSSFiles?: boolean;
  validateMetadata?: boolean;
  strict?: boolean;
  developmentMode?: boolean;
  skipFileSystem?: boolean; // For current implementation without file system
}

/**
 * Default theme configuration for fallback
 */
export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  name: 'Default Fallback',
  id: 'default-fallback',
  description: 'Fallback theme used when primary theme fails validation',
  author: 'RoamStudio',
  version: '1.0.0',
  cssFiles: {
    common: 'default-common.css',
    auto: 'default-auto.css',
    dark: 'default-dark.css',
    light: 'default-light.css',
  },
  pageLink: {
    color: 'accent',
    colorLightness: 600,
    borderStyle: '0px solid ',
  },
  externalLink: {
    color: 'accent',
    colorLightness: 600,
    style: 'normal',
    weight: 'normal',
  },
  referenceLink: {
    color: 'accent',
    colorLightness: 600,
    style: 'normal',
    weight: 'normal',
  },
  blockLink: {
    color: 'accent',
    colorLightness: 600,
    style: 'normal',
    weight: 'normal',
  },
  tag: {
    color: 'neutral',
    colorLightness: 600,
    style: 'normal',
    fontSize: 'Theme Default',
    background: 'neutral',
    backgroundLightness: 100,
    radius: 'Theme Default',
    padding: 'Theme Default',
  },
  date: {
    color: 'neutral',
    colorLightness: 600,
    style: 'normal',
    fontSize: 'Theme Default',
    background: 'neutral',
    backgroundLightness: 100,
    radius: 'Theme Default',
    padding: 'Theme Default',
  },
};

/**
 * Enhanced Theme Validator Class
 */
export class ThemeValidator {
  private static instance: ThemeValidator;
  private validationHistory: ValidationResult[] = [];
  private developmentMode: boolean = false;

  private constructor() {
    this.developmentMode = process.env.NODE_ENV === 'development';
  }

  /**
   * Get singleton instance
   */
  public static getInstance(): ThemeValidator {
    if (!ThemeValidator.instance) {
      ThemeValidator.instance = new ThemeValidator();
    }
    return ThemeValidator.instance;
  }

  /**
   * Comprehensive theme validation
   */
  public validateTheme(
    config: Partial<ThemeConfig>,
    options: ValidationOptions = {}
  ): ValidationResult {
    const result: ValidationResult = {
      valid: true,
      errors: [],
      warnings: [],
      severity: 'low',
      metadata: {
        themeId: config.id,
        themeName: config.name,
        validationTime: new Date().toISOString(),
        category: 'theme-config',
      },
    };

    // Set default options
    const opts: Required<ValidationOptions> = {
      checkCSSFiles: false, // Disabled by default until file system is implemented
      validateMetadata: true,
      strict: false,
      developmentMode: this.developmentMode,
      skipFileSystem: true, // Current implementation without file system
      ...options,
    };

    // Basic structure validation
    this.validateBasicStructure(config, result, opts);

    // Required fields validation
    this.validateRequiredFields(config, result, opts);

    // ID format validation
    this.validateIdFormat(config, result, opts);

    // CSS files structure validation
    this.validateCSSFilesStructure(config, result, opts);

    // Configuration completeness validation
    this.validateConfigurationCompleteness(config, result, opts);

    // Metadata validation (optional)
    if (opts.validateMetadata) {
      this.validateMetadata(config, result, opts);
    }

    // CSS file existence validation (for future file system support)
    if (opts.checkCSSFiles && !opts.skipFileSystem) {
      this.validateCSSFiles(config, result, opts);
    }

    // Value range validation
    this.validateValueRanges(config, result, opts);

    // Determine final validation status
    this.finalizeValidationResult(result);

    // Store validation history
    this.validationHistory.push({ ...result });

    // Log validation results
    this.logValidationResult(result, opts);

    return result;
  }

  /**
   * Validate basic structure
   */
  private validateBasicStructure(
    config: Partial<ThemeConfig>,
    result: ValidationResult,
    options: Required<ValidationOptions>
  ): void {
    if (!config || typeof config !== 'object') {
      result.errors.push('Theme configuration must be a valid object');
      return;
    }

    if (Array.isArray(config)) {
      result.errors.push('Theme configuration cannot be an array');
    }
  }

  /**
   * Validate required fields
   */
  private validateRequiredFields(
    config: Partial<ThemeConfig>,
    result: ValidationResult,
    options: Required<ValidationOptions>
  ): void {
    const requiredFields = ['name', 'id', 'cssFiles', 'pageLink', 'externalLink'];

    for (const field of requiredFields) {
      if (!config[field as keyof ThemeConfig]) {
        result.errors.push(`Missing required field: ${field}`);
      }
    }

    // Strict mode additional requirements
    if (options.strict) {
      const strictRequiredFields = ['description', 'author', 'version'];
      for (const field of strictRequiredFields) {
        if (!config[field as keyof ThemeConfig]) {
          result.warnings.push(`Recommended field missing: ${field}`);
        }
      }
    }
  }

  /**
   * Validate ID format
   */
  private validateIdFormat(
    config: Partial<ThemeConfig>,
    result: ValidationResult,
    options: Required<ValidationOptions>
  ): void {
    if (!config.id) return;

    // ID format validation (alphanumeric, hyphen, underscore only)
    if (!/^[a-zA-Z0-9_-]+$/.test(config.id)) {
      result.errors.push('Theme ID contains invalid characters (only alphanumeric, hyphen, underscore allowed)');
    }

    // Length validation
    if (config.id.length < 2) {
      result.errors.push('Theme ID must be at least 2 characters long');
    }

    if (config.id.length > 50) {
      result.errors.push('Theme ID must be less than 50 characters long');
    }

    // Reserved IDs
    const reservedIds = ['default', 'system', 'admin', 'root', 'default-fallback'];
    if (reservedIds.includes(config.id.toLowerCase())) {
      result.errors.push(`Theme ID '${config.id}' is reserved and cannot be used`);
    }
  }

  /**
   * Validate CSS files structure
   */
  private validateCSSFilesStructure(
    config: Partial<ThemeConfig>,
    result: ValidationResult,
    options: Required<ValidationOptions>
  ): void {
    if (!config.cssFiles) {
      result.errors.push('Missing cssFiles configuration');
      return;
    }

    const requiredCssFiles = ['common', 'auto', 'dark', 'light'];
    for (const cssFile of requiredCssFiles) {
      if (!config.cssFiles[cssFile as keyof typeof config.cssFiles]) {
        result.errors.push(`Missing CSS file definition: ${cssFile}`);
      } else {
        // Validate CSS file name format
        const filename = config.cssFiles[cssFile as keyof typeof config.cssFiles];
        if (typeof filename !== 'string' || filename.trim().length === 0) {
          result.errors.push(`Invalid CSS file name for ${cssFile}: must be a non-empty string`);
        } else if (!filename.endsWith('.css')) {
          result.warnings.push(`CSS file '${filename}' for ${cssFile} should have .css extension`);
        }
      }
    }
  }

  /**
   * Validate configuration completeness
   */
  private validateConfigurationCompleteness(
    config: Partial<ThemeConfig>,
    result: ValidationResult,
    options: Required<ValidationOptions>
  ): void {
    const requiredConfigs = [
      'pageLink', 'externalLink', 'referenceLink',
      'blockLink', 'tag', 'date'
    ];

    for (const configKey of requiredConfigs) {
      if (!config[configKey as keyof ThemeConfig]) {
        result.errors.push(`Missing ${configKey} configuration`);
        continue;
      }

      // Validate specific configuration structures
      this.validateLinkConfiguration(
        config[configKey as keyof ThemeConfig] as any,
        configKey,
        result,
        options
      );
    }
  }

  /**
   * Validate link configuration structure
   */
  private validateLinkConfiguration(
    linkConfig: any,
    configType: string,
    result: ValidationResult,
    options: Required<ValidationOptions>
  ): void {
    if (!linkConfig || typeof linkConfig !== 'object') {
      result.errors.push(`Invalid ${configType} configuration: must be an object`);
      return;
    }

    // Common required fields for all link types
    const commonFields = ['color', 'colorLightness'];

    // Fields specific to certain types
    const typeSpecificFields: { [key: string]: string[] } = {
      pageLink: ['borderStyle'],
      externalLink: ['style', 'weight'],
      referenceLink: ['style', 'weight'],
      blockLink: ['style', 'weight'],
      tag: ['style', 'fontSize', 'background', 'backgroundLightness', 'radius', 'padding'],
      date: ['style', 'fontSize', 'background', 'backgroundLightness', 'radius', 'padding'],
    };

    const requiredFields = [...commonFields, ...(typeSpecificFields[configType] || [])];

    for (const field of requiredFields) {
      if (linkConfig[field] === undefined || linkConfig[field] === null) {
        result.errors.push(`Missing ${field} in ${configType} configuration`);
      }
    }
  }

  /**
   * Validate metadata fields
   */
  private validateMetadata(
    config: Partial<ThemeConfig>,
    result: ValidationResult,
    options: Required<ValidationOptions>
  ): void {
    // Name validation
    if (config.name && config.name.length > 100) {
      result.warnings.push('Theme name is very long (>100 characters)');
    }

    // Version validation
    if (config.version) {
      // Basic semver pattern check
      if (!/^\d+\.\d+\.\d+/.test(config.version)) {
        result.warnings.push('Version should follow semantic versioning (e.g., 1.0.0)');
      }
    }

    // Description validation
    if (config.description && config.description.length > 500) {
      result.warnings.push('Theme description is very long (>500 characters)');
    }
  }

  /**
   * Validate CSS files exist (for future file system support)
   */
  private validateCSSFiles(
    config: Partial<ThemeConfig>,
    result: ValidationResult,
    options: Required<ValidationOptions>
  ): void {
    // This will be implemented when file system support is added
    // For now, just add placeholder validation
    result.warnings.push('CSS file existence validation not yet implemented (file system support required)');
  }

  /**
   * Validate value ranges
   */
  private validateValueRanges(
    config: Partial<ThemeConfig>,
    result: ValidationResult,
    options: Required<ValidationOptions>
  ): void {
    // Validate color lightness values
    const lightnessFields = [
      'pageLink.colorLightness',
      'externalLink.colorLightness',
      'referenceLink.colorLightness',
      'blockLink.colorLightness',
      'tag.colorLightness',
      'tag.backgroundLightness',
      'date.colorLightness',
      'date.backgroundLightness',
    ];

    for (const fieldPath of lightnessFields) {
      const value = this.getNestedValue(config, fieldPath);
      if (typeof value === 'number' && (value < 0 || value > 1000)) {
        result.warnings.push(`${fieldPath} value ${value} is outside recommended range (0-1000)`);
      }
    }
  }

  /**
   * Get nested value from object using dot notation
   */
  private getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }

  /**
   * Finalize validation result
   */
  private finalizeValidationResult(result: ValidationResult): void {
    result.valid = result.errors.length === 0;

    // Determine severity
    if (result.errors.length > 0) {
      result.severity = result.errors.length > 3 ? 'critical' : 'high';
    } else if (result.warnings.length > 5) {
      result.severity = 'medium';
    } else {
      result.severity = 'low';
    }
  }

  /**
   * Log validation result
   */
  private logValidationResult(
    result: ValidationResult,
    options: Required<ValidationOptions>
  ): void {
    const themeName = result.metadata?.themeName || 'Unknown Theme';

    if (result.errors.length > 0) {
      console.error(`Theme Validation Failed: ${themeName}`, {
        errors: result.errors,
        warnings: result.warnings,
        severity: result.severity,
      });
    } else if (result.warnings.length > 0 && options.developmentMode) {
      console.warn(`Theme Validation Warnings: ${themeName}`, {
        warnings: result.warnings,
        severity: result.severity,
      });
    } else if (options.developmentMode) {
      console.log(`Theme Validation Passed: ${themeName}`, {
        severity: result.severity,
      });
    }
  }

  /**
   * Validate multiple themes at startup
   */
  public validateThemesAtStartup(themes: ThemeConfig[]): {
    valid: ThemeConfig[];
    invalid: Array<{ config: Partial<ThemeConfig>; result: ValidationResult }>;
    summary: {
      total: number;
      valid: number;
      invalid: number;
      warnings: number;
      critical: number;
    };
  } {
    console.log(`Starting theme validation for ${themes.length} themes...`);

    const valid: ThemeConfig[] = [];
    const invalid: Array<{ config: Partial<ThemeConfig>; result: ValidationResult }> = [];
    let totalWarnings = 0;
    let criticalErrors = 0;

    for (const theme of themes) {
      const result = this.validateTheme(theme, {
        strict: true,
        developmentMode: true,
        validateMetadata: true,
      });

      if (result.valid) {
        valid.push(theme);
      } else {
        invalid.push({ config: theme, result });
      }

      totalWarnings += result.warnings.length;
      if (result.severity === 'critical') {
        criticalErrors++;
      }
    }

    const summary = {
      total: themes.length,
      valid: valid.length,
      invalid: invalid.length,
      warnings: totalWarnings,
      critical: criticalErrors,
    };

    console.log('Theme validation summary:', summary);

    if (invalid.length > 0) {
      console.warn('Invalid themes detected:', invalid.map(i => i.config.name || i.config.id));
    }

    return { valid, invalid, summary };
  }

  /**
   * Get validation history for debugging
   */
  public getValidationHistory(): ValidationResult[] {
    return [...this.validationHistory];
  }

  /**
   * Clear validation history
   */
  public clearValidationHistory(): void {
    this.validationHistory = [];
  }

  /**
   * Get theme fallback configuration
   */
  public getDefaultThemeConfig(): ThemeConfig {
    return { ...DEFAULT_THEME_CONFIG };
  }

  /**
   * Check if theme is safe to load
   */
  public isThemeSafeToLoad(config: Partial<ThemeConfig>): boolean {
    const result = this.validateTheme(config, { strict: false });
    return result.valid && result.severity !== 'critical';
  }
}

/**
 * Convenience functions for external use
 */
export const themeValidator = ThemeValidator.getInstance();

/**
 * Quick validation function
 */
export function validateThemeConfig(
  config: Partial<ThemeConfig>,
  options?: ValidationOptions
): ValidationResult {
  return themeValidator.validateTheme(config, options);
}

/**
 * Safe theme loading with fallback
 */
export function validateAndFallback(
  config: Partial<ThemeConfig>
): ThemeConfig {
  const result = themeValidator.validateTheme(config);

  if (result.valid) {
    return config as ThemeConfig;
  }

  console.warn(`Theme ${config.name || config.id} failed validation, using fallback theme`);
  return themeValidator.getDefaultThemeConfig();
}