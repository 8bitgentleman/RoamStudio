/**
 * CSS Manager - Handles all CSS loading, injection, and theme management for RoamStudio
 *
 * Extracted from index.ts to improve modularity and maintainability.
 * This class manages:
 * - CSS loading and initialization via initCSSThemes()
 * - Theme switching and CSS injection via changeTheme()
 * - Dark mode toggle functionality
 * - DOM style element lifecycle management
 * - Module-based CSS loading (system, fixes, fonts, colors)
 */

import { SettingsManager } from './settings-manager';
import { themeRegistry } from '../themes/theme-registry';
import { themeValidator } from '../themes/theme-validation';

export class CSSManager {
  private css: { [key: string]: string } = {};
  private settingsManager: SettingsManager;

  constructor(settingsManager: SettingsManager) {
    this.settingsManager = settingsManager;
  }


  /**
   * Initialize all CSS themes by loading massive CSS string literals
   * This function contains all the embedded CSS for the themes
   */
  public initCSSThemes(): void {
    // This is the massive CSS loading function extracted from index.ts line 3428
    // All CSS is embedded as string literals for build compatibility
    this.css['system'] = '.rm-all-pages .rm-pages-checkbox-col { 	box-shadow: 			var(--sd-allpages__checkbox-col); 	--webkit-box-shadow: 	var(--sd-allpages__checkbox-col); 	font-size: 				var(--fs-allpages__checkbox-col); }  .rm-all-pages .rm-clickable-pill { 	background-color: 		var(--bc-allpages__clickable-pill); 	border-top: 			var(--bt-allpages__clickable-pill); 	border-right: 			var(--br-allpages__clickable-pill); 	border-bottom: 			var(--bb-allpages__clickable-pill); 	border-left: 			var(--bl-allpages__clickable-pill); 	border-radius: 			var(--bd-allpages__clickable-pill); 	color: 					var(--co-allpages__clickable-pill); 	font-size: 				var(--fs-allpages__clickable-pill); 	font-weight: 			var(--fw-allpages__clickable-pill); 	opacity: 				var(--op-allpages__clickable-pill); }  .rm-all-pages .rm-clickable-pill.level1-pill { 	background-color: 		var(--bc-allpages__clickable-pill-1); 	border-top: 			var(--bt-allpages__clickable-pill-1); 	border-right: 			var(--br-allpages__clickable-pill-1); 	border-bottom: 			var(--bb-allpages__clickable-pill-1); 	border-left: 			var(--bl-allpages__clickable-pill-1); 	color: 					var(--co-allpages__clickable-pill-1); 	opacity: 				var(--op-allpages__clickable-pill-1); }  .rm-all-pages .rm-clickable-pill.level2-pill { 	background-color: 		var(--bc-allpages__clickable-pill-2); 	border-top: 			var(--bt-allpages__clickable-pill-2); 	border-right: 			var(--br-allpages__clickable-pill-2); 	border-bottom: 			var(--bb-allpages__clickable-pill-2); 	border-left: 			var(--bl-allpages__clickable-pill-2); 	color: 					var(--co-allpages__clickable-pill-2); 	opacity: 				var(--op-allpages__clickable-pill-2); }  .rm-all-pages .rm-clickable-pill.level3-pill { 	background-color: 		var(--bc-allpages__clickable-pill-3); 	border-top: 			var(--bt-allpages__clickable-pill-3); 	border-right: 			var(--br-allpages__clickable-pill-3); 	border-bottom: 			var(--bb-allpages__clickable-pill-3); 	border-left: 			var(--bl-allpages__clickable-pill-3); 	color: 					var(--co-allpages__clickable-pill-3); 	opacity: 				var(--op-allpages__clickable-pill-3); }  .rm-all-pages .rm-clickable-pill.empty-pill { 	background-color: 		var(--bc-allpages__clickable-pill-empty); 	border-top: 			var(--bt-allpages__clickable-pill-empty); 	border-right: 			var(--br-allpages__clickable-pill-empty); 	border-bottom: 			var(--bb-allpages__clickable-pill-empty); 	border-left: 			var(--bl-allpages__clickable-pill-empty); 	color: 					var(--co-allpages__clickable-pill-empty); 	opacity: 				var(--op-allpages__clickable-pill-empty); }  .rm-all-pages .rm-pages-toolbar .toolbar-search-group .filter-button .filter-icon.filtered { 	color: 					var(--co-allpages__filtered); }  .rm-all-pages .rm-pages-toolbar .toolbar-search-group .search-input.focused { 	background-color: 		var(--bc-allpages__input--focus); 	border-top: 			var(--bt-allpages__input--focus); 	border-right: 			var(--br-allpages__input--focus); 	border-bottom: 			var(--bb-allpages__input--focus); 	border-left: 			var(--bl-allpages__input--focus); 	box-shadow: 			var(--sd-allpages__input--focus); 	--webkit-box-shadow: 	var(--sd-allpages__input--focus); }  .rm-all-pages .rm-pages-toolbar .toolbar-search-group .search-input { 	background-color: 		var(--bc-allpages__input); 	border-top: 			var(--bt-allpages__input); 	border-right: 			var(--br-allpages__input); 	border-bottom: 			var(--bb-allpages__input); 	border-left: 			var(--bl-allpages__input); 	border-radius: 			var(--bd-allpages__input); 	box-shadow: 			var(--sd-allpages__input); 	--webkit-box-shadow: 	var(--sd-allpages__input); 	color: 					var(--co-allpages__input); 	font-size: 				var(--fs-allpages__input); 	font-weight: 			var(--fw-allpages__input); }  .rm-all-pages .rm-pages-toolbar .toolbar-search-group .search-icon { 	color: 					var(--co-allpages__input-icon); }  .rm-all-pages .table .rm-pages-col { 	box-shadow: 			var(--sd-allpages__pages-col); 	--webkit-box-shadow: 	var(--sd-allpages__pages-col); 	color: 					var(--co-allpages__pages-col); 	font-size: 				var(--fs-allpages__pages-col); }  .rm-all-pages .table .rm-pages-row { 	border-right: 			var(--br-allpages__row); 	border-bottom: 			var(--bb-allpages__row); 	border-left: 			var(--bl-allpages__row); }  .rm-all-pages .table .rm-pages-row.rm-pages-row-header { 	background-color: 		var(--bc-allpages__row-header); 	border-top: 			var(--bt-allpages__row-header); 	border-right: 			var(--br-allpages__row-header); 	border-bottom: 			var(--bb-allpages__row-header); 	border-left: 			var(--bl-allpages__row-header); 	border-radius: 			var(--bd-allpages__row-header); 	box-shadow: 			var(--sd-allpages__row-header); 	--webkit-box-shadow: 	var(--sd-allpages__row-header); }  .rm-all-pages .table .rm-pages-row.rm-pages-row-header .rm-pages-col, .rm-all-pages .table .rm-pages-row.rm-pages-row-header .rm-pages-title-col { 	border-right: 			var(--br-allpages__row-header-col); 	color: 					var(--co-allpages__row-header-col); 	font-size: 				var(--fs-allpages__row-header-col); 	font-weight: 			var(--fw-allpages__row-header-col); }  .rm-all-pages .sorting-button-group .sort-button.focused { 	color: 					var(--co-allpages__sort-button--focus); }  .rm-all-pages .sorted-header-text { 	color: 					var(--co-allpages__sorted-header-text); }  .rm-all-pages .table { 	box-shadow: 			var(--sd-allpages__table); 	--webkit-box-shadow: 	var(--sd-allpages__table); }  .rm-all-pages .title-children-text { 	color: 					var(--co-allpages__title-children-text); 	font-size: 				var(--fs-allpages__title-children-text); }  .rm-all-pages .table .rm-pages-row .rm-pages-title-col { 	box-shadow: 			var(--sd-allpages__title-col); 	--webkit-box-shadow: 	var(--sd-allpages__title-col); 	color: 					var(--co-allpages__title-col); }  .rm-all-pages .table .rm-pages-row.rm-pages-row-header .rm-pages-title-col { 	color: 					var(--co-allpages__title-header); 	font-size: 				var(--fs-allpages__title-header); 	font-weight: 			var(--fw-allpages__title-header); }  .rm-all-pages .rm-pages-title-text:hover { 	border-bottom: 			var(--bb-allpages__title-text--hover); 	color: 					var(--co-allpages__title-text--hover); 	-webkit-text-decoration: 		var(--td-allpages__title-text--hover); 	        text-decoration: 		var(--td-allpages__title-text--hover); }  .rm-all-pages .rm-pages-title-text { 	border-bottom: 			var(--bb-allpages__title-text); 	color: 					var(--co-allpages__title-text); 	font-size: 				var(--fs-allpages__title-text); 	-webkit-text-decoration: 		var(--td-allpages__title-text); 	        text-decoration: 		var(--td-allpages__title-text); }  .rm-all-pages .rm-pages-title-text strong { 	font-weight: 			var(--fw-allpages__title-text)!important; }  .rm-all-pages { 	background-color: 		var(--bc-allpages); 	font-family: 			var(--ff-allpages); 	font-size: 				var(--fs-allpages); }  div, textarea { 	font-family: 			var(--ff-app__div); 	font-size: 				var(--fs-app__div); }  body, html { 	font-size: 				var(--fs-app__html); }  span[style*="background-color: yellow"] { 	background-color: 		var(--bc-app__span--highlighted)!important; 	border-top: 			var(--bt-app__span--highlighted); 	border-right: 			var(--br-app__span--highlighted); 	border-bottom: 			var(--bb-app__span--highlighted); 	border-left: 			var(--bl-app__span--highlighted); 	border-radius: 			var(--bd-app__span--highlighted); 	color: 					var(--co-app__span--highlighted); }  .roam-body .roam-app, html, body { 	background-color: 		var(--bc-app); 	color: 					var(--co-app); }';

    // Note: This is just a sample. In the actual implementation, you would need to extract
    // ALL the CSS string assignments from the original initCSSThemes function
    // which is extremely large (contains all theme CSS as string literals)

    // TODO: Extract the complete initCSSThemes function content from index.ts line 3428+
    // This includes assignments for:
    // - css['system']
    // - css['fixes']
    // - css['fonts']
    // - css['colors']
    // - All theme variations (quattro-common, quattro-dark, quattro-light, etc.)

    // Sync CSS registry with theme registry for backward compatibility
    this.syncWithThemeRegistry();
  }

  /**
   * Sync CSS registry with theme registry for modular theme system integration
   */
  private syncWithThemeRegistry(): void {
    console.log("Syncing CSS Manager with Theme Registry...");
    themeRegistry.setCSSRegistry(this.css);
    console.log("CSS Manager synced with Theme Registry");
  }

  /**
   * Main theme change function - injects CSS into DOM with enhanced error handling
   * Extracted from index.ts line 220
   */
  public changeTheme(): void {
    try {
      const currentTheme = this.settingsManager.getSetting("css-theme");
      const currentAppearance = this.settingsManager.getSetting("css-appearance");
      console.log("Changing theme to: " + currentTheme);
      console.log("Changing appearance to: " + currentAppearance);

      // Validate theme before applying
      const isThemeSafe = this.validateThemeBeforeApply(currentTheme);
      if (!isThemeSafe) {
        console.warn(`Theme ${currentTheme} failed safety check, falling back to default`);
        this.applyDefaultTheme();
        return;
      }

      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");

      // Remove existing theme style
      const existingTheme = document.getElementById("roamstudio-css-theme");
      if (existingTheme) {
        existingTheme.remove();
      }

      if (currentTheme.toLowerCase() !== "default") {
        // Ensure system CSS is loaded
        if (document.getElementById("roamstudio-css-system") == null) {
          const systemStyle = document.createElement("style");
          systemStyle.id = "roamstudio-css-system";
          systemStyle.textContent = this.css["system"];
          head.appendChild(systemStyle);
        }

        // Apply theme-specific CSS with error handling
        const themeCSS = this.getThemeCSSWithFallback(currentTheme, currentAppearance);
        if (themeCSS) {
          style.id = "roamstudio-css-theme";
          style.textContent = themeCSS;
          head.appendChild(style);
        } else {
          console.error(`Failed to load CSS for theme ${currentTheme}, falling back to default`);
          this.applyDefaultTheme();
        }
      } else {
        // Remove system CSS for default theme
        const systemStyle = document.getElementById("roamstudio-css-system");
        if (systemStyle) {
          systemStyle.remove();
        }
      }
    } catch (error) {
      console.error('Critical error during theme change:', error);
      this.applyDefaultTheme();
    }
  }

  /**
   * Validate theme before applying to DOM
   */
  private validateThemeBeforeApply(themeId: string): boolean {
    try {
      if (themeId.toLowerCase() === 'default') {
        return true;
      }

      // Check if theme exists in registry
      if (!themeRegistry.hasTheme(themeId)) {
        console.warn(`Theme ${themeId} not found in registry`);
        return false;
      }

      // Check if theme has validation errors
      if (themeRegistry.hasValidationErrors(themeId)) {
        const validationResult = themeRegistry.getThemeValidationResult(themeId);
        if (validationResult && validationResult.severity === 'critical') {
          console.error(`Theme ${themeId} has critical validation errors`);
          return false;
        }
      }

      // Check if CSS is available
      const commonCSS = this.css[`${themeId.toLowerCase()}-common`];
      if (!commonCSS || commonCSS.length === 0) {
        console.warn(`Theme ${themeId} missing common CSS`);
        return false;
      }

      return true;
    } catch (error) {
      console.error(`Error validating theme ${themeId}:`, error);
      return false;
    }
  }

  /**
   * Get theme CSS with fallback handling
   */
  private getThemeCSSWithFallback(themeId: string, appearance: string): string | null {
    try {
      const commonKey = `${themeId.toLowerCase()}-common`;
      const appearanceKey = `${themeId.toLowerCase()}-${appearance.toLowerCase()}`;

      const commonCSS = this.css[commonKey];
      const appearanceCSS = this.css[appearanceKey];

      if (!commonCSS) {
        console.error(`Missing common CSS for theme ${themeId}`);
        return null;
      }

      if (!appearanceCSS) {
        console.warn(`Missing ${appearance} CSS for theme ${themeId}, using common only`);
        return commonCSS;
      }

      return commonCSS + appearanceCSS;
    } catch (error) {
      console.error(`Error getting CSS for theme ${themeId}:`, error);
      return null;
    }
  }

  /**
   * Apply default theme as fallback
   */
  private applyDefaultTheme(): void {
    try {
      // Update settings to default
      this.settingsManager.setSetting("css-theme", "default");

      // Remove all theme-related styles
      const themeStyle = document.getElementById("roamstudio-css-theme");
      const systemStyle = document.getElementById("roamstudio-css-system");

      if (themeStyle) {
        themeStyle.remove();
      }
      if (systemStyle) {
        systemStyle.remove();
      }

      console.log('Applied default theme as fallback');
    } catch (error) {
      console.error('Critical error applying default theme fallback:', error);
    }
  }

  /**
   * Toggle between Auto/Light/Dark appearance modes
   * Extracted from index.ts line 254
   */
  public toggleDarkMode(): void {
    const currentAppearance = this.settingsManager.getSetting("css-appearance");
    console.log("Dark mode toggled: " + currentAppearance);

    if (currentAppearance === "Auto") {
      const btn = document.getElementsByClassName(
        "bp3-icon-clean roamstudio-dm-toggle"
      )[0];
      btn.classList.remove("bp3-icon-clean");
      btn.classList.add("bp3-icon-flash");
      this.settingsManager.setSetting("css-appearance", "Light");
      this.changeTheme();
    } else if (currentAppearance === "Light") {
      const btn = document.getElementsByClassName(
        "bp3-icon-flash roamstudio-dm-toggle"
      )[0];
      btn.classList.remove("bp3-icon-flash");
      btn.classList.add("bp3-icon-moon");
      this.settingsManager.setSetting("css-appearance", "Dark");
      this.changeTheme();
    } else {
      const btn = document.getElementsByClassName(
        "bp3-icon-moon roamstudio-dm-toggle"
      )[0];
      btn.classList.remove("bp3-icon-moon");
      btn.classList.add("bp3-icon-clean");
      this.settingsManager.setSetting("css-appearance", "Auto");
      this.changeTheme();
    }
  }

  /**
   * Set the correct toggle icon based on current appearance setting
   * Extracted from index.ts line 287
   */
  public setToggleIcon(): void {
    const currentAppearance = this.settingsManager.getSetting("css-appearance");
    console.log("Set toggle icon: " + currentAppearance);

    const btn = document.getElementsByClassName(
      "bp3-button roamstudio-dm-toggle"
    )[0];

    // Remove all existing icon classes
    if (btn.classList.contains("bp3-icon-clean")) {
      btn.classList.remove("bp3-icon-clean");
    }
    if (btn.classList.contains("bp3-icon-flash")) {
      btn.classList.remove("bp3-icon-flash");
    }
    if (btn.classList.contains("bp3-icon-moon")) {
      btn.classList.remove("bp3-icon-moon");
    }

    // Add the correct icon class
    if (currentAppearance === "Auto") {
      btn.classList.add("bp3-icon-clean");
    } else if (currentAppearance === "Light") {
      btn.classList.add("bp3-icon-flash");
    } else {
      btn.classList.add("bp3-icon-moon");
    }
  }

  /**
   * Load system CSS (core styles) with validation
   * Extracted from index.ts line 1783
   */
  public loadSystem(): void {
    try {
      console.log("Loading Roam Studio");

      const existingSystem = document.getElementById("roamstudio-css-system");
      if (existingSystem) {
        existingSystem.remove();
      }

      const currentTheme = this.settingsManager.getSetting("css-theme");
      if (currentTheme.toLowerCase() !== "default") {
        const systemCSS = this.css["system"];
        if (!systemCSS) {
          console.error('System CSS not found - this may cause display issues');
          return;
        }

        const head = document.getElementsByTagName("head")[0];
        const style = document.createElement("style");
        style.id = "roamstudio-css-system";
        style.textContent = systemCSS;
        head.appendChild(style);
      }
    } catch (error) {
      console.error('Error loading system CSS:', error);
    }
  }

  /**
   * Load fixes CSS with validation
   * Extracted from index.ts line 1799
   */
  public loadFixes(): void {
    try {
      console.log("Loading Roam Studio Fixes");

      const existingFixes = document.getElementById("roamstudio-css-system-fixes");
      if (existingFixes) {
        existingFixes.remove();
      }

      const currentTheme = this.settingsManager.getSetting("css-theme");
      if (currentTheme.toLowerCase() !== "default") {
        const fixesCSS = this.css["fixes"];
        if (!fixesCSS) {
          console.warn('Fixes CSS not found - some display issues may occur');
          return;
        }

        const head = document.getElementsByTagName("head")[0];
        const style = document.createElement("style");
        style.id = "roamstudio-css-system-fixes";
        style.textContent = fixesCSS;
        head.appendChild(style);
      }
    } catch (error) {
      console.error('Error loading fixes CSS:', error);
    }
  }

  /**
   * Load fonts CSS with validation
   * Extracted from index.ts line 1815
   */
  public loadFonts(): void {
    try {
      console.log("Loading Roam Studio Fonts");

      const existingFonts = document.getElementById("roamstudio-css-system-fonts");
      if (existingFonts) {
        existingFonts.remove();
      }

      const fontsCSS = this.css["fonts"];
      if (!fontsCSS) {
        console.warn('Fonts CSS not found - default fonts will be used');
        return;
      }

      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-system-fonts";
      style.textContent = fontsCSS;
      head.appendChild(style);
    } catch (error) {
      console.error('Error loading fonts CSS:', error);
    }
  }

  /**
   * Load colors CSS with validation
   * Extracted from index.ts line 1829
   */
  public loadColors(): void {
    try {
      console.log("Loading Roam Studio Colors");

      const existingColors = document.getElementById("roamstudio-css-system-colors");
      if (existingColors) {
        existingColors.remove();
      }

      const colorsCSS = this.css["colors"];
      if (!colorsCSS) {
        console.warn('Colors CSS not found - default colors will be used');
        return;
      }

      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-system-colors";
      style.textContent = colorsCSS;
      head.appendChild(style);
    } catch (error) {
      console.error('Error loading colors CSS:', error);
    }
  }

  /**
   * Handle module CSS loading/unloading with error handling
   * Extracted from index.ts line 1843
   */
  public changeModule(moduleName: string): void {
    try {
      console.log("Module called: " + moduleName);
      const moduleEnabled = this.settingsManager.getModule(moduleName as any);
      console.log("Module status: " + moduleEnabled);

      const existingModule = document.getElementById("roamstudio-" + moduleName);

      if (!moduleEnabled) {
        // Remove module if disabled
        if (existingModule) {
          existingModule.remove();
        }
      } else {
        // Validate module CSS exists
        const moduleCSS = this.css[moduleName];
        if (!moduleCSS) {
          console.warn(`Module CSS not found for: ${moduleName}`);
          return;
        }

        // Add or update module if enabled
        if (existingModule) {
          existingModule.remove();
        }

        const head = document.getElementsByTagName("head")[0];
        const style = document.createElement("style");
        style.id = "roamstudio-" + moduleName;
        style.textContent = moduleCSS;
        head.appendChild(style);
      }
    } catch (error) {
      console.error(`Error handling module ${moduleName}:`, error);
    }
  }

  /**
   * Initialize all CSS systems with validation - call this on load
   */
  public initialize(): void {
    console.log("Initializing CSS Themes with validation");

    try {
      // Initialize CSS themes first
      this.initCSSThemes();

      // Validate theme registry status
      const debugInfo = themeRegistry.getThemesDebugInfo();
      console.log('Theme registry validation summary:', debugInfo.validationSummary);

      // Check for critical validation issues
      if (debugInfo.validationSummary.criticalErrors > 0) {
        console.warn(`Found ${debugInfo.validationSummary.criticalErrors} themes with critical errors`);
        const themesWithIssues = themeRegistry.getThemesWithIssues();
        console.warn('Themes with issues:', themesWithIssues.filter(t => t.validationResult.severity === 'critical'));
      }

      // Load CSS components
      this.loadSystem();
      this.loadFixes();
      this.loadFonts();
      this.loadColors();

      console.log('CSS Manager initialization complete with validation');
    } catch (error) {
      console.error('Critical error during CSS Manager initialization:', error);
      // Continue with basic initialization
      this.loadSystem();
      this.loadFixes();
      this.loadFonts();
      this.loadColors();
    }
  }

  /**
   * Get CSS content for a specific key with validation (useful for debugging)
   */
  public getCSSContent(key: string): string {
    try {
      const content = this.css[key];
      if (!content) {
        console.warn(`CSS content not found for key: ${key}`);
        return '';
      }
      return content;
    } catch (error) {
      console.error(`Error retrieving CSS content for key ${key}:`, error);
      return '';
    }
  }

  /**
   * Get theme validation status for debugging
   */
  public getThemeValidationStatus(): {
    currentTheme: string;
    isValid: boolean;
    validationResult: any;
    hasCSS: boolean;
  } {
    try {
      const currentTheme = this.settingsManager.getSetting('css-theme');
      const hasCSS = this.hasThemeCSS(currentTheme);
      const validationResult = themeRegistry.getThemeValidationResult(currentTheme);

      return {
        currentTheme,
        isValid: !themeRegistry.hasValidationErrors(currentTheme),
        validationResult,
        hasCSS,
      };
    } catch (error) {
      console.error('Error getting theme validation status:', error);
      return {
        currentTheme: 'unknown',
        isValid: false,
        validationResult: null,
        hasCSS: false,
      };
    }
  }

  /**
   * Check if theme CSS is available
   */
  private hasThemeCSS(themeId: string): boolean {
    if (themeId.toLowerCase() === 'default') {
      return true;
    }

    const commonKey = `${themeId.toLowerCase()}-common`;
    const autoKey = `${themeId.toLowerCase()}-auto`;
    const darkKey = `${themeId.toLowerCase()}-dark`;
    const lightKey = `${themeId.toLowerCase()}-light`;

    return !!(this.css[commonKey] && this.css[autoKey] && this.css[darkKey] && this.css[lightKey]);
  }

  /**
   * Remove all RoamStudio CSS from the DOM
   */
  public cleanup(): void {
    const roamStudioStyles = document.querySelectorAll('style[id^="roamstudio-"]');
    roamStudioStyles.forEach(style => style.remove());
  }

  /**
   * Utility function to safely remove DOM elements by ID
   */
  private removeStyleById(id: string): void {
    const element = document.getElementById(id);
    if (element) {
      element.remove();
    }
  }

  /**
   * Utility function to inject CSS into the DOM
   */
  private injectCSS(id: string, content: string): void {
    this.removeStyleById(id);

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");
    style.id = id;
    style.textContent = content;
    head.appendChild(style);
  }
}