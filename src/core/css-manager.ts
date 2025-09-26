/**
 * CSS Manager - Handles all CSS loading, injection, and theme management for RoamStudio
 *
 * Extracted from index.ts to improve modularity and maintainability.
 * This class manages:
 * - CSS loading and initialization via proper CSS imports
 * - Theme switching and CSS injection via changeTheme()
 * - Dark mode toggle functionality
 * - DOM style element lifecycle management
 * - Module-based CSS loading (system, fixes, fonts, colors)
 */

import { SettingsManager } from './settings-manager';
import { themeRegistry } from '../themes/theme-registry';
import { themeValidator } from '../themes/theme-validation';
import { cssRegistry } from '../css-imports';

export class CSSManager {
  private css: { [key: string]: string } = {};
  private settingsManager: SettingsManager;

  constructor(settingsManager: SettingsManager) {
    this.settingsManager = settingsManager;
  }

  /**
   * Initialize all CSS themes using proper CSS imports
   * This replaces the massive string literal approach with clean imports
   */
  public initCSSThemes(): void {
    console.log("Initializing CSS themes via proper CSS imports...");

    // Load CSS from imported registry
    this.css = { ...cssRegistry };

    console.log(`Loaded ${Object.keys(this.css).length} CSS entries from files`);
    console.log("Available CSS keys:", Object.keys(this.css));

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
      console.log("CSS Manager: Changing theme...");
      const currentTheme = this.settingsManager.getSetting("css-theme");
      const currentAppearance = this.settingsManager.getSetting("css-appearance");

      console.log(`CSS Manager: Applying theme ${currentTheme} with appearance ${currentAppearance}`);

      if (!this.validateThemeBeforeApply(currentTheme)) {
        console.error(`CSS Manager: Theme ${currentTheme} failed safety check, falling back to default`);
        this.applyDefaultTheme();
        return;
      }

      this.applyThemeToDOM(currentTheme, currentAppearance);
    } catch (error) {
      console.error("CSS Manager: Error in changeTheme:", error);
      this.applyDefaultTheme();
    }
  }

  /**
   * Apply theme CSS to DOM
   */
  private applyThemeToDOM(currentTheme: string, currentAppearance: string): void {
    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");

    // Remove existing theme CSS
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
  }

  /**
   * Apply default theme with error handling
   */
  private applyDefaultTheme(): void {
    try {
      // Remove any existing theme styles
      const existingTheme = document.getElementById("roamstudio-css-theme");
      if (existingTheme) {
        existingTheme.remove();
      }
      const systemStyle = document.getElementById("roamstudio-css-system");
      if (systemStyle) {
        systemStyle.remove();
      }
    } catch (error) {
      console.error("CSS Manager: Error applying default theme:", error);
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

      // Convert theme name to ID if needed (e.g., "Things" -> "things")
      let actualThemeId = themeId;
      if (!themeRegistry.hasTheme(themeId)) {
        const idFromName = themeRegistry.getThemeIdFromName(themeId);
        if (idFromName) {
          actualThemeId = idFromName;
          console.log(`Theme name "${themeId}" resolved to ID "${actualThemeId}"`);
        } else {
          console.warn(`Theme ${themeId} not found in registry`);
          return false;
        }
      }

      // Check if theme has validation errors
      if (themeRegistry.hasValidationErrors(actualThemeId)) {
        const validationResult = themeRegistry.getThemeValidationResult(actualThemeId);
        if (validationResult && validationResult.severity === 'critical') {
          console.error(`Theme ${actualThemeId} has critical validation errors`);
          return false;
        }
      }

      // Check if CSS is available
      const commonCSS = this.css[`${actualThemeId.toLowerCase()}-common`];
      if (!commonCSS || commonCSS.length === 0) {
        console.warn(`Theme ${actualThemeId} missing common CSS`);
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
      // Convert theme name to ID if needed (e.g., "Things" -> "things")
      let actualThemeId = themeId;
      if (!themeRegistry.hasTheme(themeId)) {
        const idFromName = themeRegistry.getThemeIdFromName(themeId);
        if (idFromName) {
          actualThemeId = idFromName;
        }
      }

      const commonKey = `${actualThemeId.toLowerCase()}-common`;
      const appearanceKey = `${actualThemeId.toLowerCase()}-${appearance.toLowerCase()}`;

      const commonCSS = this.css[commonKey];
      const appearanceCSS = this.css[appearanceKey];

      if (!commonCSS) {
        console.error(`Missing common CSS for theme ${actualThemeId}`);
        return null;
      }

      if (!appearanceCSS) {
        console.warn(`Missing ${appearance} CSS for theme ${actualThemeId}, using common only`);
        return commonCSS;
      }

      return commonCSS + appearanceCSS;
    } catch (error) {
      console.error(`Error getting CSS for theme ${themeId}:`, error);
      return null;
    }
  }

  /**
   * Load system CSS
   */
  public loadSystem(): void {
    const systemStyle = document.getElementById("roamstudio-css-system");
    if (systemStyle == null && this.css["system"]) {
      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-system";
      style.textContent = this.css["system"];
      head.appendChild(style);
    }
  }

  /**
   * Load fixes CSS
   */
  public loadFixes(): void {
    const fixesStyle = document.getElementById("roamstudio-css-fixes");
    if (fixesStyle == null && this.css["fixes"]) {
      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-fixes";
      style.textContent = this.css["fixes"];
      head.appendChild(style);
    }
  }

  /**
   * Load fonts CSS
   */
  public loadFonts(): void {
    const fontsStyle = document.getElementById("roamstudio-css-fonts");
    if (fontsStyle == null && this.css["fonts"]) {
      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-fonts";
      style.textContent = this.css["fonts"];
      head.appendChild(style);
    }
  }

  /**
   * Load colors CSS
   */
  public loadColors(): void {
    const colorsStyle = document.getElementById("roamstudio-css-colors");
    if (colorsStyle == null && this.css["colors"]) {
      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-colors";
      style.textContent = this.css["colors"];
      head.appendChild(style);
    }
  }

  /**
   * Initialize dark mode toggle
   */
  public initialize(): void {
    const dmToggle = document.createElement("div");
    dmToggle.className = "dm-toggle";
    dmToggle.style.cssText = "position: fixed; top: 20px; right: 20px; z-index: 999999;";

    const button = document.createElement("button");
    button.textContent = "🌙";
    button.style.cssText = "background: none; border: 1px solid #ccc; border-radius: 4px; padding: 8px; cursor: pointer;";

    button.addEventListener("click", () => {
      const currentAppearance = this.settingsManager.getSetting("css-appearance");
      const newAppearance = currentAppearance === "dark" ? "light" : "dark";
      this.settingsManager.setSetting("css-appearance", newAppearance);
      this.changeTheme();
    });

    dmToggle.appendChild(button);
    document.body.appendChild(dmToggle);
  }

  /**
   * Change module CSS
   */
  public changeModule(moduleKey: string): void {
    console.log(`CSS Manager: Changing module ${moduleKey}`);
    // For now, just refresh the theme
    this.changeTheme();
  }

  /**
   * Set toggle icon (for appearance switching)
   */
  public setToggleIcon(): void {
    const dmToggle = document.querySelector(".dm-toggle button");
    if (dmToggle) {
      const currentAppearance = this.settingsManager.getSetting("css-appearance");
      dmToggle.textContent = currentAppearance === "dark" ? "☀️" : "🌙";
    }
  }

  /**
   * Cleanup CSS Manager
   */
  public cleanup(): void {
    const elements = [
      "roamstudio-css-system",
      "roamstudio-css-theme",
      "roamstudio-css-fixes",
      "roamstudio-css-fonts",
      "roamstudio-css-colors"
    ];

    elements.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        element.remove();
      }
    });

    const dmToggle = document.querySelector(".dm-toggle");
    if (dmToggle) {
      dmToggle.remove();
    }
  }
}