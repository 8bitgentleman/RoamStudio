/**
 * Theme Validation Utilities
 *
 * Utility functions for theme validation, debugging, and development.
 * Provides easy access to validation features for developers and debugging.
 */

import { themeValidator, ValidationResult } from './theme-validation';
import { themeRegistry } from './theme-registry';
import { runThemeValidationTests } from './theme-validation.test';
import { ThemeConfig } from './theme-config.interface';

/**
 * Development validation utilities
 */
export class ValidationUtils {
  /**
   * Validate current theme system status
   */
  public static validateCurrentSystem(): {
    status: 'healthy' | 'warning' | 'critical';
    summary: {
      totalThemes: number;
      validThemes: number;
      invalidThemes: number;
      themesWithWarnings: number;
      criticalErrors: number;
    };
    issues: Array<{
      themeId: string;
      themeName: string;
      severity: string;
      errors: string[];
      warnings: string[];
    }>;
    recommendations: string[];
  } {
    const debugInfo = themeRegistry.getThemesDebugInfo();
    const themesWithIssues = themeRegistry.getThemesWithIssues();

    const issues = themesWithIssues.map(issue => ({
      themeId: issue.themeId,
      themeName: issue.themeName,
      severity: issue.validationResult.severity,
      errors: issue.validationResult.errors,
      warnings: issue.validationResult.warnings,
    }));

    const recommendations: string[] = [];

    // Generate recommendations based on issues
    if (debugInfo.validationSummary.criticalErrors > 0) {
      recommendations.push(`${debugInfo.validationSummary.criticalErrors} themes have critical errors and should be fixed immediately`);
    }

    if (debugInfo.validationSummary.invalidThemes > 0) {
      recommendations.push(`${debugInfo.validationSummary.invalidThemes} themes failed validation and may not work properly`);
    }

    if (debugInfo.validationSummary.themesWithWarnings > 0) {
      recommendations.push(`${debugInfo.validationSummary.themesWithWarnings} themes have warnings that should be addressed`);
    }

    if (Object.keys(debugInfo.fallbackMappings).length > 0) {
      recommendations.push(`${Object.keys(debugInfo.fallbackMappings).length} themes are using fallback configurations`);
    }

    // Determine overall status
    let status: 'healthy' | 'warning' | 'critical' = 'healthy';
    if (debugInfo.validationSummary.criticalErrors > 0) {
      status = 'critical';
    } else if (debugInfo.validationSummary.invalidThemes > 0 || debugInfo.validationSummary.themesWithWarnings > 0) {
      status = 'warning';
    }

    return {
      status,
      summary: {
        totalThemes: debugInfo.registered.length,
        validThemes: debugInfo.validationSummary.validThemes,
        invalidThemes: debugInfo.validationSummary.invalidThemes,
        themesWithWarnings: debugInfo.validationSummary.themesWithWarnings,
        criticalErrors: debugInfo.validationSummary.criticalErrors,
      },
      issues,
      recommendations,
    };
  }

  /**
   * Generate validation report for all themes
   */
  public static generateValidationReport(): string {
    const systemStatus = this.validateCurrentSystem();
    const debugInfo = themeRegistry.getThemesDebugInfo();

    let report = '# Theme Validation Report\\n';
    report += `Generated: ${new Date().toISOString()}\\n\\n`;

    // Overall status
    report += `## Overall Status: ${systemStatus.status.toUpperCase()}\\n\\n`;

    // Summary
    report += '## Summary\\n';
    report += `- Total Themes: ${systemStatus.summary.totalThemes}\\n`;
    report += `- Valid Themes: ${systemStatus.summary.validThemes}\\n`;
    report += `- Invalid Themes: ${systemStatus.summary.invalidThemes}\\n`;
    report += `- Themes with Warnings: ${systemStatus.summary.themesWithWarnings}\\n`;
    report += `- Critical Errors: ${systemStatus.summary.criticalErrors}\\n\\n`;

    // Recommendations
    if (systemStatus.recommendations.length > 0) {
      report += '## Recommendations\\n';
      systemStatus.recommendations.forEach(rec => {
        report += `- ${rec}\\n`;
      });
      report += '\\n';
    }

    // Issues details
    if (systemStatus.issues.length > 0) {
      report += '## Issues Details\\n';
      systemStatus.issues.forEach(issue => {
        report += `### ${issue.themeName} (${issue.themeId})\\n`;
        report += `Severity: ${issue.severity}\\n`;

        if (issue.errors.length > 0) {
          report += 'Errors:\\n';
          issue.errors.forEach(error => {
            report += `  - ${error}\\n`;
          });
        }

        if (issue.warnings.length > 0) {
          report += 'Warnings:\\n';
          issue.warnings.forEach(warning => {
            report += `  - ${warning}\\n`;
          });
        }
        report += '\\n';
      });
    }

    // Fallback mappings
    if (Object.keys(debugInfo.fallbackMappings).length > 0) {
      report += '## Fallback Mappings\\n';
      Object.entries(debugInfo.fallbackMappings).forEach(([original, fallback]) => {
        report += `- ${original} → ${fallback}\\n`;
      });
      report += '\\n';
    }

    // Discovery info
    report += '## Discovery Information\\n';
    report += `- Discovery Time: ${debugInfo.discoveryTime}\\n`;
    report += `- Available Themes: ${debugInfo.available.join(', ')}\\n`;
    report += `- Registered Themes: ${debugInfo.registered.join(', ')}\\n`;

    return report;
  }

  /**
   * Run comprehensive validation tests
   */
  public static runValidationTests(): {
    success: boolean;
    testResults: any;
    performanceResults: any;
    summary: string;
  } {
    try {
      console.log('🧪 Running comprehensive theme validation tests...');
      const results = runThemeValidationTests();

      const success = results.testResults.failed === 0;
      const summary = `Tests: ${results.testResults.passed}/${results.testResults.total} passed (${((results.testResults.passed / results.testResults.total) * 100).toFixed(1)}%)`;

      return {
        success,
        testResults: results.testResults,
        performanceResults: results.performanceResults,
        summary,
      };
    } catch (error) {
      console.error('Error running validation tests:', error);
      return {
        success: false,
        testResults: null,
        performanceResults: null,
        summary: 'Test execution failed',
      };
    }
  }

  /**
   * Validate specific theme configuration
   */
  public static validateSpecificTheme(
    themeId: string,
    detailed: boolean = false
  ): {
    exists: boolean;
    isValid: boolean;
    validationResult?: ValidationResult;
    recommendations: string[];
  } {
    const exists = themeRegistry.hasTheme(themeId);
    if (!exists) {
      return {
        exists: false,
        isValid: false,
        recommendations: [`Theme '${themeId}' not found in registry`],
      };
    }

    const hasErrors = themeRegistry.hasValidationErrors(themeId);
    const validationResult = themeRegistry.getThemeValidationResult(themeId);

    const recommendations: string[] = [];

    if (validationResult) {
      if (validationResult.errors.length > 0) {
        recommendations.push('Fix validation errors to ensure theme works properly');
        if (validationResult.severity === 'critical') {
          recommendations.push('Theme has critical errors and may break the application');
        }
      }

      if (validationResult.warnings.length > 0) {
        recommendations.push('Address validation warnings to improve theme quality');
      }

      if (validationResult.valid && validationResult.warnings.length === 0) {
        recommendations.push('Theme is valid and ready for use');
      }
    }

    return {
      exists: true,
      isValid: !hasErrors,
      validationResult: detailed ? validationResult : undefined,
      recommendations,
    };
  }

  /**
   * Get theme health check
   */
  public static getThemeHealthCheck(): {
    overall: 'healthy' | 'degraded' | 'unhealthy';
    checks: {
      registryInitialized: boolean;
      fallbackThemeAvailable: boolean;
      validationSystemWorking: boolean;
      noBlockingErrors: boolean;
    };
    details: string[];
  } {
    const checks = {
      registryInitialized: false,
      fallbackThemeAvailable: false,
      validationSystemWorking: false,
      noBlockingErrors: false,
    };

    const details: string[] = [];

    // Check registry initialization
    try {
      const debugInfo = themeRegistry.getThemesDebugInfo();
      checks.registryInitialized = debugInfo.registered.length > 0;
      if (checks.registryInitialized) {
        details.push(`Registry initialized with ${debugInfo.registered.length} themes`);
      } else {
        details.push('Registry not properly initialized');
      }
    } catch (error) {
      details.push('Failed to check registry status');
    }

    // Check fallback theme availability
    try {
      checks.fallbackThemeAvailable = themeRegistry.hasTheme('system-default-fallback');
      if (checks.fallbackThemeAvailable) {
        details.push('System fallback theme available');
      } else {
        details.push('System fallback theme missing');
      }
    } catch (error) {
      details.push('Failed to check fallback theme');
    }

    // Check validation system
    try {
      const validationResult = themeValidator.validateTheme({
        name: 'Test',
        id: 'health-check-test',
      } as any);
      checks.validationSystemWorking = !validationResult.valid; // Should be invalid
      if (checks.validationSystemWorking) {
        details.push('Validation system working correctly');
      } else {
        details.push('Validation system not working properly');
      }
    } catch (error) {
      details.push('Validation system error');
    }

    // Check for blocking errors
    try {
      const systemStatus = this.validateCurrentSystem();
      checks.noBlockingErrors = systemStatus.summary.criticalErrors === 0;
      if (checks.noBlockingErrors) {
        details.push('No critical errors found');
      } else {
        details.push(`${systemStatus.summary.criticalErrors} critical errors found`);
      }
    } catch (error) {
      details.push('Failed to check for blocking errors');
    }

    // Determine overall health
    const healthyChecks = Object.values(checks).filter(Boolean).length;
    let overall: 'healthy' | 'degraded' | 'unhealthy';

    if (healthyChecks === 4) {
      overall = 'healthy';
    } else if (healthyChecks >= 2) {
      overall = 'degraded';
    } else {
      overall = 'unhealthy';
    }

    return {
      overall,
      checks,
      details,
    };
  }

  /**
   * Export validation data for external analysis
   */
  public static exportValidationData(): {
    timestamp: string;
    version: string;
    systemStatus: any;
    debugInfo: any;
    validationHistory: ValidationResult[];
  } {
    return {
      timestamp: new Date().toISOString(),
      version: '1.0.0', // Validation system version
      systemStatus: this.validateCurrentSystem(),
      debugInfo: themeRegistry.getThemesDebugInfo(),
      validationHistory: themeValidator.getValidationHistory(),
    };
  }
}

/**
 * Development helper functions (for browser console)
 */
export const devValidation = {
  /**
   * Quick system check
   */
  check: () => {
    const health = ValidationUtils.getThemeHealthCheck();
    console.log('🏥 Theme System Health Check:');
    console.log(`Overall Status: ${health.overall}`);
    console.log('Details:', health.details);
    return health;
  },

  /**
   * Generate and log validation report
   */
  report: () => {
    const report = ValidationUtils.generateValidationReport();
    console.log(report);
    return report;
  },

  /**
   * Run tests
   */
  test: () => {
    const results = ValidationUtils.runValidationTests();
    console.log(`🧪 Tests: ${results.summary}`);
    return results;
  },

  /**
   * Validate specific theme
   */
  validateTheme: (themeId: string) => {
    const result = ValidationUtils.validateSpecificTheme(themeId, true);
    console.log(`🔍 Theme '${themeId}':`, result);
    return result;
  },

  /**
   * Export all validation data
   */
  export: () => {
    const data = ValidationUtils.exportValidationData();
    console.log('📊 Validation data exported:', data);
    return data;
  },
};

/**
 * Add validation utilities to global scope for development (if in browser)
 */
if (typeof window !== 'undefined') {
  (window as any).themeValidation = devValidation;
}