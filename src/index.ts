import type { OnloadArgs } from "roamjs-components/types";
import { SettingsManager } from "./core/settings-manager";
import { CSSManager } from "./core/css-manager";
import { UIManager } from "./core/ui-manager";
import { FontManager } from "./modules/font-manager";
import { LinkManager } from "./modules/link-manager";
import { AppearanceManager } from "./modules/appearance-manager";

// Import theme registry (auto-initializes all themes via singleton pattern)
import { themeRegistry } from "./themes/theme-registry";
// Import validation utilities for development and debugging
import { ValidationUtils, devValidation } from "./themes/validation-utils";

// Manager instances - initialized in onload
let settingsManager: SettingsManager;
let cssManager: CSSManager;
let uiManager: UIManager;
let fontManager: FontManager;
let linkManager: LinkManager;
let appearanceManager: AppearanceManager;
let extAPI: OnloadArgs["extensionAPI"];

/**
 * Main onload function - initializes all managers and sets up the extension
 */
function onload({ extensionAPI }: OnloadArgs) {
  extAPI = extensionAPI;

  console.log("Initializing Roam Studio");

  // Theme registry is automatically initialized when imported (singleton pattern)
  // Themes are already registered via the constructor
  console.log("Theme registry initialized with", themeRegistry.getThemeNames().length, "themes:", themeRegistry.getThemeNames());

  // Perform startup validation
  console.log("🔍 Performing startup theme validation...");
  const validationHealth = ValidationUtils.getThemeHealthCheck();
  console.log(`Theme system health: ${validationHealth.overall}`);

  if (validationHealth.overall === 'unhealthy') {
    console.error('⚠️ Theme system is unhealthy:', validationHealth.details);
  } else if (validationHealth.overall === 'degraded') {
    console.warn('⚠️ Theme system is degraded:', validationHealth.details);
  } else {
    console.log('✅ Theme system is healthy');
  }

  // Log validation summary
  const systemStatus = ValidationUtils.validateCurrentSystem();
  if (systemStatus.status !== 'healthy') {
    console.warn(`Theme validation status: ${systemStatus.status}`);
    console.warn('Issues found:', systemStatus.issues.length);
    if (systemStatus.recommendations.length > 0) {
      console.warn('Recommendations:', systemStatus.recommendations);
    }
  }

  // Initialize managers in proper dependency order
  settingsManager = new SettingsManager(extensionAPI);
  cssManager = new CSSManager(settingsManager);
  uiManager = UIManager.create(settingsManager, cssManager);

  // Initialize feature modules
  fontManager = new FontManager(settingsManager);
  linkManager = new LinkManager(settingsManager);
  appearanceManager = new AppearanceManager(settingsManager);

  // Initialize CSS themes first
  cssManager.initCSSThemes();

  // Load all CSS components
  cssManager.loadSystem();
  cssManager.loadFixes();
  cssManager.loadFonts();
  cssManager.loadColors();

  // Create the theme toggle
  cssManager.initialize();

  // Load settings from storage
  settingsManager.loadSettings().then(() => {
    // Settings are loaded, initialize theme
    cssManager.changeTheme();
    console.log("Finished loading modules");
  });

  // Create the settings panel
  uiManager.createSettingsPanel();

  // Add validation utilities to global scope for development
  if (process.env.NODE_ENV === 'development') {
    (globalThis as any).themeValidation = devValidation;
    console.log('🛠️ Development mode: Theme validation utilities available at globalThis.themeValidation');
  }

  console.log("Roam Studio initialization complete");
}

/**
 * Cleanup function - called when extension is unloaded
 */
function onunload() {
  console.log("Unloading Roam Studio");

  if (cssManager) {
    cssManager.cleanup();
  }

  console.log("Unloaded Roam Studio");
}

// Backward compatibility functions - delegate to managers
/**
 * Changes a setting and applies the change
 * @param setting - The setting key to change
 */
function changeSettings(setting: string) {
  if (!cssManager || !settingsManager || !fontManager || !linkManager || !appearanceManager) {
    return;
  }

  console.log("Changing setting:", setting);

  // Theme changes - refresh everything
  if (setting === "css-theme") {
    cssManager.changeTheme();
    return;
  }

  // Module changes
  if (setting.startsWith("css-") && settingsManager.getAllModules()[setting.replace("css-", "") as keyof typeof settingsManager.modules]) {
    cssManager.changeModule(setting.replace("css-", ""));
    return;
  }

  // Font-related settings
  if (setting === "css-font-family" || setting === "css-font-size" || setting === "css-line-spacing" ||
      setting === "css-mobile-font-size" || setting === "css-heading-font-family" ||
      setting.startsWith("css-heading-") && setting.endsWith("-size") ||
      setting === "css-heading-spacing" || setting === "css-code-font-family" || setting === "css-code-font-size") {
    // Route to appropriate font function
    switch (setting) {
      case "css-font-family":
        fontManager.changeFontFamily();
        break;
      case "css-font-size":
        fontManager.changeFontSize();
        break;
      case "css-line-spacing":
        fontManager.changeLineSpacing();
        break;
      case "css-mobile-font-size":
        fontManager.changeMobileFontSize();
        break;
      case "css-heading-font-family":
        fontManager.changeHeadingFontFamily();
        break;
      case "css-heading-spacing":
        fontManager.changeHeadingSpacing();
        break;
      case "css-code-font-family":
        fontManager.changeCodeFontFamily();
        break;
      case "css-code-font-size":
        fontManager.changeCodeFontSize();
        break;
      default:
        // Handle heading size changes
        if (setting.startsWith("css-heading-") && setting.endsWith("-size")) {
          const heading = setting.replace("css-heading-", "").replace("-size", "");
          fontManager.changeHeadingFontSize(heading);
        }
        break;
    }
    return;
  }

  // Link-related settings
  if (setting.includes("-link-") || setting.includes("-page-link") || setting.includes("-external-link") ||
      setting.includes("-reference-link") || setting.includes("-block-link")) {
    if (setting.includes("page-link")) {
      linkManager.changePageLink();
    } else if (setting.includes("external-link")) {
      linkManager.changeExternalLink();
    } else if (setting.includes("reference-link")) {
      linkManager.changeReferenceLink();
    } else if (setting.includes("block-link")) {
      linkManager.changeBlockLink();
    }
    return;
  }

  // Appearance-related settings (headings, tags, dates)
  if (setting.includes("-heading-") && setting.includes("-color") ||
      setting.includes("-tag") || setting.includes("-date")) {
    if (setting.includes("heading-") && setting.includes("-color")) {
      // Extract heading level from setting name (e.g., "css-heading-level1-color" -> "h1")
      const match = setting.match(/css-heading-(level[1-6])-color/);
      if (match) {
        const heading = match[1].replace('level', 'h');
        appearanceManager.changeHeadingFontColor(heading);
      }
    } else if (setting.includes("tag") && !setting.includes("date")) {
      appearanceManager.changeTag();
    } else if (setting.includes("date-icon")) {
      appearanceManager.changeDateIcon();
    } else if (setting.includes("date")) {
      appearanceManager.changeDate();
    }
    return;
  }

  // Fallback - refresh theme for any other changes
  cssManager.changeTheme();
}

/**
 * Sets a default value for a setting if it doesn't exist
 * @param extensionAPI - The Roam extension API
 * @param settingId - The setting ID
 * @param settingDefault - The default value
 * @returns The current or default value
 */
function setSettingDefault(extensionAPI: any, settingId: any, settingDefault: any) {
  if (!extensionAPI?.settings?.get) {
    return settingDefault;
  }

  const currentValue = extensionAPI.settings.get(settingId);
  if (currentValue === null || currentValue === undefined) {
    extensionAPI.settings.set(settingId, settingDefault);
    return settingDefault;
  }
  return currentValue;
}

/**
 * Initializes CSS themes - delegates to CSSManager
 */
function initCSSThemes() {
  if (cssManager) {
    cssManager.initCSSThemes();
  }
}

/**
 * Creates the theme toggle - delegates to CSSManager
 */
function createToggle() {
  if (cssManager) {
    cssManager.initialize();
  }
}

/**
 * Destroys the theme toggle - delegates to CSSManager
 */
function destroyToggle() {
  if (cssManager) {
    cssManager.cleanup();
  }
}

/**
 * Loads system CSS - delegates to CSSManager
 */
function loadSystem() {
  if (cssManager) {
    cssManager.loadSystem();
  }
}

/**
 * Loads CSS fixes - delegates to CSSManager
 */
function loadFixes() {
  if (cssManager) {
    cssManager.loadFixes();
  }
}

/**
 * Loads font CSS - delegates to CSSManager
 */
function loadFonts() {
  if (cssManager) {
    cssManager.loadFonts();
  }
}

/**
 * Loads color CSS - delegates to CSSManager
 */
function loadColors() {
  if (cssManager) {
    cssManager.loadColors();
  }
}

// Font management backward compatibility functions
function changeFontFamily() {
  if (fontManager) {
    fontManager.changeFontFamily();
  }
}

function changeFontSize() {
  if (fontManager) {
    fontManager.changeFontSize();
  }
}

function changeLineSpacing() {
  if (fontManager) {
    fontManager.changeLineSpacing();
  }
}

function changeMobileFontSize() {
  if (fontManager) {
    fontManager.changeMobileFontSize();
  }
}

function changeHeadingFontFamily() {
  if (fontManager) {
    fontManager.changeHeadingFontFamily();
  }
}

function changeHeadingFontSize(heading: string) {
  if (fontManager) {
    fontManager.changeHeadingFontSize(heading);
  }
}

function changeHeadingSpacing() {
  if (fontManager) {
    fontManager.changeHeadingSpacing();
  }
}

function changeCodeFontFamily() {
  if (fontManager) {
    fontManager.changeCodeFontFamily();
  }
}

function changeCodeFontSize() {
  if (fontManager) {
    fontManager.changeCodeFontSize();
  }
}

// Link management backward compatibility functions
function changePageLink() {
  if (linkManager) {
    linkManager.changePageLink();
  }
}

function changeExternalLink() {
  if (linkManager) {
    linkManager.changeExternalLink();
  }
}

function changeReferenceLink() {
  if (linkManager) {
    linkManager.changeReferenceLink();
  }
}

function changeBlockLink() {
  if (linkManager) {
    linkManager.changeBlockLink();
  }
}

// Appearance management backward compatibility functions
function changeHeadingFontColor(heading: string) {
  if (appearanceManager) {
    appearanceManager.changeHeadingFontColor(heading);
  }
}

function changeTag() {
  if (appearanceManager) {
    appearanceManager.changeTag();
  }
}

function changeDate() {
  if (appearanceManager) {
    appearanceManager.changeDate();
  }
}

function changeDateIcon() {
  if (appearanceManager) {
    appearanceManager.changeDateIcon();
  }
}

// Export compatibility functions for external use
export {
  changeSettings,
  setSettingDefault,
  initCSSThemes,
  createToggle,
  destroyToggle,
  loadSystem,
  loadFixes,
  loadFonts,
  loadColors,
  // Font functions
  changeFontFamily,
  changeFontSize,
  changeLineSpacing,
  changeMobileFontSize,
  changeHeadingFontFamily,
  changeHeadingFontSize,
  changeHeadingSpacing,
  changeCodeFontFamily,
  changeCodeFontSize,
  // Link functions
  changePageLink,
  changeExternalLink,
  changeReferenceLink,
  changeBlockLink,
  // Appearance functions
  changeHeadingFontColor,
  changeTag,
  changeDate,
  changeDateIcon
};

// Export manager instances for advanced usage (optional)
export const getSettingsManager = () => settingsManager;
export const getCSSManager = () => cssManager;
export const getUIManager = () => uiManager;
export const getFontManager = () => fontManager;
export const getLinkManager = () => linkManager;
export const getAppearanceManager = () => appearanceManager;

// Main export for Roam
export default {
  onload: onload,
  onunload: onunload
};