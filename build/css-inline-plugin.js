/**
 * CSS Inline Plugin for RoamStudio
 *
 * Replaces the add_css.sh script with a proper webpack plugin that:
 * 1. Reads CSS files from the new theme structure
 * 2. Inlines them as string literals in the build
 * 3. Maintains backward compatibility with existing CSS object
 * 4. Enables proper CSS file development workflow
 *
 * This plugin bridges the old string literal system with the new CSS file structure
 * while maintaining the same runtime behavior for theme switching.
 */

const fs = require('fs');
const path = require('path');

class CSSInlinePlugin {
  constructor(options = {}) {
    this.options = {
      // Source directories for CSS files
      systemCSSPath: 'src/RoamStudio/system',
      commonCSSPath: 'src/RoamStudio/common',
      modulesCSSPath: 'src/RoamStudio/modules',
      inlineCSSPath: 'src/RoamStudio/inline',

      // New theme structure path
      themesCSSPath: 'src/themes',

      // Output options
      buildTemplate: 'src/build.ts',
      outputFile: 'src/index.ts',

      // CSS minification (remove newlines, extra spaces)
      minifyCSS: true,

      ...options
    };
  }

  apply(compiler) {
    compiler.hooks.beforeCompile.tapAsync('CSSInlinePlugin', (compilation, callback) => {
      try {
        this.generateIndexWithCSS();
        callback();
      } catch (error) {
        callback(error);
      }
    });
  }

  /**
   * Main method that generates index.ts with inlined CSS
   */
  generateIndexWithCSS() {
    const buildTemplatePath = path.resolve(this.options.buildTemplate);
    const outputPath = path.resolve(this.options.outputFile);

    // Read the build template
    if (!fs.existsSync(buildTemplatePath)) {
      throw new Error(`Build template not found: ${buildTemplatePath}`);
    }

    let indexContent = fs.readFileSync(buildTemplatePath, 'utf8');

    // Generate CSS assignments for the CSS Manager
    const cssAssignments = this.generateCSSAssignments();

    // Instead of appending a function, we'll modify the CSS Manager's initCSSThemes method
    // Replace the placeholder in css-manager.ts
    const cssManagerPath = path.resolve('src/core/css-manager.ts');
    if (fs.existsSync(cssManagerPath)) {
      this.injectCSSIntoCSSManager(cssManagerPath, cssAssignments);
    }

    // Copy build template to index.ts (no additional function needed)
    fs.writeFileSync(outputPath, indexContent, 'utf8');

    console.log('✅ CSS Inline Plugin: Injected CSS into CSS Manager');
  }

  /**
   * Generates CSS assignments for injection into CSS Manager
   */
  generateCSSAssignments() {
    const cssEntries = [];

    // 1. System CSS
    cssEntries.push(...this.loadSystemCSS());

    // 2. Common CSS (fixes, fonts, colors)
    cssEntries.push(...this.loadCommonCSS());

    // 3. Theme-specific CSS (inline styles)
    cssEntries.push(...this.loadThemeCSS());

    // 4. Module CSS
    cssEntries.push(...this.loadModuleCSS());

    return cssEntries;
  }

  /**
   * Inject CSS assignments into CSS Manager's initCSSThemes method
   */
  injectCSSIntoCSSManager(cssManagerPath, cssAssignments) {
    try {
      let cssManagerContent = fs.readFileSync(cssManagerPath, 'utf8');

      // Find the placeholder comment and replace it with actual CSS assignments
      const placeholder = '// If this message appears, it means the webpack plugin hasn\'t run yet';
      const replacement = `// CSS loaded by webpack plugin at build time
    ${cssAssignments.join('\n    ')}`;

      if (cssManagerContent.includes(placeholder)) {
        cssManagerContent = cssManagerContent.replace(placeholder, replacement);

        // Also remove the warning console.warn
        cssManagerContent = cssManagerContent.replace(
          'console.warn("CSS themes not loaded - this should be replaced by webpack plugin");',
          'console.log("CSS themes loaded via webpack plugin");'
        );

        fs.writeFileSync(cssManagerPath, cssManagerContent, 'utf8');
        console.log('✅ CSS Inline Plugin: Updated CSS Manager with CSS assignments');
      } else {
        console.warn('⚠️  CSS Inline Plugin: Could not find placeholder in CSS Manager');
      }
    } catch (error) {
      console.error('❌ CSS Inline Plugin: Error updating CSS Manager:', error.message);
    }
  }

  /**
   * Load system CSS
   */
  loadSystemCSS() {
    const systemPath = path.resolve(this.options.systemCSSPath, 'system.css');

    if (fs.existsSync(systemPath)) {
      const css = this.readAndMinifyCSS(systemPath);
      return [`this.css['system'] = '${css}';`];
    }

    console.warn('⚠️  System CSS not found:', systemPath);
    return [];
  }

  /**
   * Load common CSS files (fixes, fonts, colors)
   */
  loadCommonCSS() {
    const commonPath = path.resolve(this.options.commonCSSPath);
    const commonFiles = ['fixes.css', 'fonts.css', 'colors.css'];
    const entries = [];

    commonFiles.forEach(file => {
      const filePath = path.join(commonPath, file);
      if (fs.existsSync(filePath)) {
        const css = this.readAndMinifyCSS(filePath);
        const key = file.replace('.css', '');
        entries.push(`this.css['${key}'] = '${css}';`);
      } else {
        console.warn(`⚠️  Common CSS not found: ${filePath}`);
      }
    });

    return entries;
  }

  /**
   * Load theme-specific CSS (inline styles)
   */
  loadThemeCSS() {
    const inlinePath = path.resolve(this.options.inlineCSSPath);
    const entries = [];

    if (!fs.existsSync(inlinePath)) {
      console.warn('⚠️  Inline CSS directory not found:', inlinePath);
      return [];
    }

    // Get all CSS files in inline directory
    const cssFiles = fs.readdirSync(inlinePath)
      .filter(file => file.endsWith('.css'))
      .sort();

    cssFiles.forEach(file => {
      const filePath = path.join(inlinePath, file);
      const css = this.readAndMinifyCSS(filePath);
      const key = file.replace('.css', '');
      entries.push(`this.css['${key}'] = '${css}';`);
    });

    return entries;
  }

  /**
   * Load module CSS files
   */
  loadModuleCSS() {
    const modulesPath = path.resolve(this.options.modulesCSSPath);
    const entries = [];

    if (!fs.existsSync(modulesPath)) {
      console.warn('⚠️  Modules CSS directory not found:', modulesPath);
      return [];
    }

    // Get all CSS files in modules directory
    const cssFiles = fs.readdirSync(modulesPath)
      .filter(file => file.endsWith('.css'))
      .sort();

    cssFiles.forEach(file => {
      const filePath = path.join(modulesPath, file);
      const css = this.readAndMinifyCSS(filePath);
      const key = file.replace('.css', '');
      entries.push(`this.css['${key}'] = '${css}';`);
    });

    return entries;
  }

  /**
   * Read CSS file and optionally minify it
   */
  readAndMinifyCSS(filePath) {
    let css = fs.readFileSync(filePath, 'utf8');

    if (this.options.minifyCSS) {
      // Basic minification - remove newlines and extra spaces
      css = css
        .replace(/\n/g, ' ')           // Remove newlines
        .replace(/\s+/g, ' ')         // Collapse multiple spaces
        .replace(/;\s+/g, '; ')       // Clean up semicolons
        .replace(/{\s+/g, '{ ')       // Clean up opening braces
        .replace(/\s+}/g, ' }')       // Clean up closing braces
        .trim();
    }

    // Escape quotes and backslashes for JavaScript string literals
    css = css
      .replace(/\\/g, '\\\\')         // Escape backslashes first
      .replace(/'/g, "\\'")           // Escape single quotes
      .replace(/"/g, '\\"');          // Escape double quotes

    return css;
  }

  /**
   * Future method for loading CSS from new theme structure
   * This will be used when we migrate from old CSS files to new structure
   */
  loadNewThemeStructure() {
    const themesPath = path.resolve(this.options.themesCSSPath);
    const entries = [];

    if (!fs.existsSync(themesPath)) {
      return [];
    }

    // Get all theme directories
    const themes = fs.readdirSync(themesPath)
      .filter(item => {
        const themeDir = path.join(themesPath, item);
        return fs.statSync(themeDir).isDirectory() &&
               !item.startsWith('.') &&
               item !== '_template';
      });

    themes.forEach(theme => {
      const cssDir = path.join(themesPath, theme, 'css');

      if (fs.existsSync(cssDir)) {
        const cssFiles = ['system.css', 'common.css', 'modules.css', 'inline.css'];

        cssFiles.forEach(file => {
          const filePath = path.join(cssDir, file);
          if (fs.existsSync(filePath) && fs.statSync(filePath).size > 0) {
            const css = this.readAndMinifyCSS(filePath);
            const key = `${theme}-${file.replace('.css', '')}`;
            entries.push(`this.css['${key}'] = '${css}';`);
          }
        });
      }
    });

    return entries;
  }
}

module.exports = CSSInlinePlugin;