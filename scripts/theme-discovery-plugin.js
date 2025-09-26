/**
 * Theme Discovery Webpack Plugin
 *
 * Automatically runs theme discovery before each build to ensure
 * auto-discovered-themes.ts is up to date with the themes directory.
 */

const ThemeDiscovery = require('./discover-themes');

class ThemeDiscoveryPlugin {
  constructor(options = {}) {
    this.options = {
      verbose: false,
      ...options
    };
  }

  apply(compiler) {
    compiler.hooks.beforeCompile.tapAsync('ThemeDiscoveryPlugin', (compilation, callback) => {
      if (this.options.verbose) {
        console.log('🔍 Running theme discovery before compilation...');
      }

      try {
        const discovery = new ThemeDiscovery();
        discovery.run();

        if (this.options.verbose) {
          console.log('✅ Theme discovery completed');
        }

        callback();
      } catch (error) {
        console.error('❌ Theme discovery failed:', error.message);
        callback(error);
      }
    });

    // Also run on watch mode file changes in themes directory
    compiler.hooks.watchRun.tapAsync('ThemeDiscoveryPlugin', (compiler, callback) => {
      const changedFiles = compiler.modifiedFiles || new Set();
      const removedFiles = compiler.removedFiles || new Set();

      // Check if any theme-related files changed
      const themeChanged = [...changedFiles, ...removedFiles].some(file =>
        file && file.includes('/themes/') && file.endsWith('config.ts')
      );

      if (themeChanged) {
        if (this.options.verbose) {
          console.log('🔄 Theme configuration changed, regenerating auto-discovery...');
        }

        try {
          const discovery = new ThemeDiscovery();
          discovery.run();

          if (this.options.verbose) {
            console.log('✅ Theme auto-discovery updated');
          }
        } catch (error) {
          console.error('❌ Theme discovery update failed:', error.message);
          return callback(error);
        }
      }

      callback();
    });
  }
}

module.exports = ThemeDiscoveryPlugin;