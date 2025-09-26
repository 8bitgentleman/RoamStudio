/**
 * Theme Validation System Tests
 *
 * Comprehensive tests for the enhanced theme validation system including:
 * - Valid theme configurations
 * - Malformed theme configurations
 * - Edge cases and error handling
 * - Fallback mechanisms
 * - Runtime error scenarios
 */

import {
  ThemeValidator,
  ValidationResult,
  DEFAULT_THEME_CONFIG,
  validateThemeConfig,
  validateAndFallback
} from './theme-validation';
import { ThemeConfig } from './theme-config.interface';

/**
 * Test data: Valid theme configuration
 */
const VALID_THEME_CONFIG: ThemeConfig = {
  name: 'Test Theme',
  id: 'test-theme',
  description: 'A test theme for validation',
  author: 'Test Author',
  version: '1.0.0',
  cssFiles: {
    common: 'test-common.css',
    auto: 'test-auto.css',
    dark: 'test-dark.css',
    light: 'test-light.css',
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
 * Test data: Malformed theme configurations
 */
const MALFORMED_THEME_CONFIGS = {
  // Missing required fields
  missingFields: {
    name: 'Incomplete Theme',
    // Missing id, cssFiles, pageLink, externalLink
  },

  // Invalid ID format
  invalidId: {
    ...VALID_THEME_CONFIG,
    id: 'invalid id with spaces!@#',
  },

  // Reserved ID
  reservedId: {
    ...VALID_THEME_CONFIG,
    id: 'default',
  },

  // Missing CSS files
  missingCssFiles: {
    ...VALID_THEME_CONFIG,
    cssFiles: {
      common: 'test-common.css',
      // Missing auto, dark, light
    } as any,
  },

  // Invalid CSS file names
  invalidCssFiles: {
    ...VALID_THEME_CONFIG,
    cssFiles: {
      common: '',
      auto: 123 as any,
      dark: null as any,
      light: 'test-light.txt', // Wrong extension
    },
  },

  // Missing configuration sections
  missingConfigs: {
    ...VALID_THEME_CONFIG,
    pageLink: undefined as any,
    externalLink: undefined as any,
  },

  // Invalid configuration structure
  invalidConfigStructure: {
    ...VALID_THEME_CONFIG,
    pageLink: 'invalid' as any,
    tag: {
      color: 'neutral',
      // Missing required fields
    } as any,
  },

  // Extreme lightness values
  extremeValues: {
    ...VALID_THEME_CONFIG,
    pageLink: {
      ...VALID_THEME_CONFIG.pageLink,
      colorLightness: -100,
    },
    tag: {
      ...VALID_THEME_CONFIG.tag,
      backgroundLightness: 2000,
    },
  },

  // Very long strings
  longStrings: {
    ...VALID_THEME_CONFIG,
    name: 'A'.repeat(200),
    description: 'B'.repeat(600),
  },

  // Invalid version format
  invalidVersion: {
    ...VALID_THEME_CONFIG,
    version: 'invalid-version',
  },

  // Null/undefined values
  nullValues: {
    ...VALID_THEME_CONFIG,
    name: null as any,
    id: undefined as any,
  },

  // Array instead of object
  arrayConfig: [] as any,

  // String instead of object
  stringConfig: 'invalid' as any,

  // Nested invalid structure
  deepInvalidStructure: {
    ...VALID_THEME_CONFIG,
    pageLink: {
      color: {
        invalid: 'structure'
      } as any,
    },
  },
};

/**
 * Theme Validation Test Suite
 */
export class ThemeValidationTestSuite {
  private validator: ThemeValidator;
  private testResults: { [testName: string]: boolean } = {};

  constructor() {
    this.validator = ThemeValidator.getInstance();
  }

  /**
   * Run all validation tests
   */
  public runAllTests(): {
    passed: number;
    failed: number;
    total: number;
    results: { [testName: string]: boolean };
    summary: string;
  } {
    console.log('🧪 Starting Theme Validation Test Suite...\n');

    // Clear validation history
    this.validator.clearValidationHistory();

    // Run test categories
    this.testValidConfigurations();
    this.testMalformedConfigurations();
    this.testEdgeCases();
    this.testFallbackMechanisms();
    this.testBatchValidation();
    this.testConvenienceFunctions();

    // Calculate results
    const passed = Object.values(this.testResults).filter(r => r).length;
    const failed = Object.values(this.testResults).filter(r => !r).length;
    const total = Object.keys(this.testResults).length;

    const summary = this.generateTestSummary(passed, failed, total);
    console.log(summary);

    return {
      passed,
      failed,
      total,
      results: this.testResults,
      summary,
    };
  }

  /**
   * Test valid configurations
   */
  private testValidConfigurations(): void {
    console.log('📋 Testing Valid Configurations...');

    // Test 1: Basic valid configuration
    this.runTest('valid-basic-config', () => {
      const result = this.validator.validateTheme(VALID_THEME_CONFIG);
      return result.valid && result.errors.length === 0;
    });

    // Test 2: Valid configuration with minimal metadata
    this.runTest('valid-minimal-config', () => {
      const minimalConfig = { ...VALID_THEME_CONFIG };
      delete minimalConfig.description;
      delete minimalConfig.author;
      delete minimalConfig.version;

      const result = this.validator.validateTheme(minimalConfig);
      return result.valid;
    });

    // Test 3: Valid configuration with strict validation
    this.runTest('valid-strict-config', () => {
      const result = this.validator.validateTheme(VALID_THEME_CONFIG, { strict: true });
      return result.valid;
    });

    console.log('✅ Valid configuration tests completed\n');
  }

  /**
   * Test malformed configurations
   */
  private testMalformedConfigurations(): void {
    console.log('⚠️ Testing Malformed Configurations...');

    // Test each malformed configuration
    Object.entries(MALFORMED_THEME_CONFIGS).forEach(([name, config]) => {
      this.runTest(`malformed-${name}`, () => {
        const result = this.validator.validateTheme(config as any);
        return !result.valid && result.errors.length > 0;
      });
    });

    console.log('✅ Malformed configuration tests completed\n');
  }

  /**
   * Test edge cases
   */
  private testEdgeCases(): void {
    console.log('🔍 Testing Edge Cases...');

    // Test 1: Empty object
    this.runTest('edge-empty-object', () => {
      const result = this.validator.validateTheme({} as any);
      return !result.valid;
    });

    // Test 2: Null input
    this.runTest('edge-null-input', () => {
      const result = this.validator.validateTheme(null as any);
      return !result.valid;
    });

    // Test 3: Very short ID
    this.runTest('edge-short-id', () => {
      const config = { ...VALID_THEME_CONFIG, id: 'a' };
      const result = this.validator.validateTheme(config);
      return !result.valid;
    });

    // Test 4: Very long ID
    this.runTest('edge-long-id', () => {
      const config = { ...VALID_THEME_CONFIG, id: 'a'.repeat(100) };
      const result = this.validator.validateTheme(config);
      return !result.valid;
    });

    // Test 5: Mixed case reserved ID
    this.runTest('edge-mixed-case-reserved', () => {
      const config = { ...VALID_THEME_CONFIG, id: 'DEFAULT' };
      const result = this.validator.validateTheme(config);
      return !result.valid;
    });

    console.log('✅ Edge case tests completed\n');
  }

  /**
   * Test fallback mechanisms
   */
  private testFallbackMechanisms(): void {
    console.log('🔄 Testing Fallback Mechanisms...');

    // Test 1: validateAndFallback with valid config
    this.runTest('fallback-valid-input', () => {
      const result = validateAndFallback(VALID_THEME_CONFIG);
      return result.id === VALID_THEME_CONFIG.id;
    });

    // Test 2: validateAndFallback with invalid config
    this.runTest('fallback-invalid-input', () => {
      const result = validateAndFallback(MALFORMED_THEME_CONFIGS.missingFields as any);
      return result.id === DEFAULT_THEME_CONFIG.id;
    });

    // Test 3: Default theme config validity
    this.runTest('fallback-default-valid', () => {
      const result = this.validator.validateTheme(DEFAULT_THEME_CONFIG);
      return result.valid;
    });

    // Test 4: isThemeSafeToLoad function
    this.runTest('fallback-safe-to-load-valid', () => {
      return this.validator.isThemeSafeToLoad(VALID_THEME_CONFIG);
    });

    this.runTest('fallback-safe-to-load-invalid', () => {
      return !this.validator.isThemeSafeToLoad(MALFORMED_THEME_CONFIGS.missingFields as any);
    });

    console.log('✅ Fallback mechanism tests completed\n');
  }

  /**
   * Test batch validation
   */
  private testBatchValidation(): void {
    console.log('📦 Testing Batch Validation...');

    const testThemes = [
      VALID_THEME_CONFIG,
      { ...VALID_THEME_CONFIG, id: 'valid-2', name: 'Valid Theme 2' },
      MALFORMED_THEME_CONFIGS.missingFields as any,
      MALFORMED_THEME_CONFIGS.invalidId as any,
    ];

    // Test batch validation
    this.runTest('batch-validation', () => {
      const result = this.validator.validateThemesAtStartup(testThemes);
      return result.summary.total === 4 &&
             result.summary.valid === 2 &&
             result.summary.invalid === 2;
    });

    console.log('✅ Batch validation tests completed\n');
  }

  /**
   * Test convenience functions
   */
  private testConvenienceFunctions(): void {
    console.log('🛠️ Testing Convenience Functions...');

    // Test 1: validateThemeConfig function
    this.runTest('convenience-validate-valid', () => {
      const result = validateThemeConfig(VALID_THEME_CONFIG);
      return result.valid;
    });

    this.runTest('convenience-validate-invalid', () => {
      const result = validateThemeConfig(MALFORMED_THEME_CONFIGS.missingFields as any);
      return !result.valid;
    });

    // Test 2: Validation history
    this.runTest('convenience-validation-history', () => {
      const historyBefore = this.validator.getValidationHistory().length;
      this.validator.validateTheme(VALID_THEME_CONFIG);
      const historyAfter = this.validator.getValidationHistory().length;
      return historyAfter > historyBefore;
    });

    console.log('✅ Convenience function tests completed\n');
  }

  /**
   * Run a single test
   */
  private runTest(testName: string, testFunction: () => boolean): void {
    try {
      const result = testFunction();
      this.testResults[testName] = result;

      if (result) {
        console.log(`  ✅ ${testName}: PASSED`);
      } else {
        console.log(`  ❌ ${testName}: FAILED`);
      }
    } catch (error) {
      this.testResults[testName] = false;
      console.log(`  💥 ${testName}: ERROR - ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Generate test summary
   */
  private generateTestSummary(passed: number, failed: number, total: number): string {
    const passRate = ((passed / total) * 100).toFixed(1);

    let summary = '\n🧪 Theme Validation Test Suite Results\n';
    summary += '═'.repeat(50) + '\n';
    summary += `Total Tests: ${total}\n`;
    summary += `✅ Passed: ${passed}\n`;
    summary += `❌ Failed: ${failed}\n`;
    summary += `📊 Pass Rate: ${passRate}%\n`;

    if (failed > 0) {
      summary += '\n❌ Failed Tests:\n';
      Object.entries(this.testResults)
        .filter(([_, result]) => !result)
        .forEach(([testName, _]) => {
          summary += `  - ${testName}\n`;
        });
    }

    summary += '\n' + '═'.repeat(50);

    return summary;
  }

  /**
   * Get detailed test results
   */
  public getDetailedResults(): { [testName: string]: boolean } {
    return { ...this.testResults };
  }
}

/**
 * Performance testing for validation system
 */
export class ThemeValidationPerformanceTest {
  private validator: ThemeValidator;

  constructor() {
    this.validator = ThemeValidator.getInstance();
  }

  /**
   * Run performance tests
   */
  public runPerformanceTests(): {
    singleValidation: number;
    batchValidation: number;
    largeConfigValidation: number;
  } {
    console.log('⚡ Running Performance Tests...\n');

    // Test 1: Single theme validation performance
    const singleStart = performance.now();
    for (let i = 0; i < 1000; i++) {
      this.validator.validateTheme(VALID_THEME_CONFIG);
    }
    const singleTime = performance.now() - singleStart;

    // Test 2: Batch validation performance
    const testThemes = Array(100).fill(null).map((_, i) => ({
      ...VALID_THEME_CONFIG,
      id: `test-theme-${i}`,
      name: `Test Theme ${i}`,
    }));

    const batchStart = performance.now();
    this.validator.validateThemesAtStartup(testThemes);
    const batchTime = performance.now() - batchStart;

    // Test 3: Large configuration validation
    const largeConfig = {
      ...VALID_THEME_CONFIG,
      description: 'A'.repeat(10000),
      metadata: Object.fromEntries(
        Array(1000).fill(null).map((_, i) => [`key${i}`, `value${i}`])
      ),
    };

    const largeStart = performance.now();
    for (let i = 0; i < 100; i++) {
      this.validator.validateTheme(largeConfig as any);
    }
    const largeTime = performance.now() - largeStart;

    console.log(`Single validation (1000x): ${singleTime.toFixed(2)}ms`);
    console.log(`Batch validation (100 themes): ${batchTime.toFixed(2)}ms`);
    console.log(`Large config validation (100x): ${largeTime.toFixed(2)}ms`);

    return {
      singleValidation: singleTime,
      batchValidation: batchTime,
      largeConfigValidation: largeTime,
    };
  }
}

/**
 * Export test runner function
 */
export function runThemeValidationTests(): {
  testResults: { passed: number; failed: number; total: number; results: { [testName: string]: boolean } };
  performanceResults: { singleValidation: number; batchValidation: number; largeConfigValidation: number };
} {
  const testSuite = new ThemeValidationTestSuite();
  const performanceTest = new ThemeValidationPerformanceTest();

  const testResults = testSuite.runAllTests();
  const performanceResults = performanceTest.runPerformanceTests();

  return {
    testResults,
    performanceResults,
  };
}

// Example usage in browser console or development environment:
// import { runThemeValidationTests } from './theme-validation.test';
// const results = runThemeValidationTests();
// console.log('Test Results:', results);