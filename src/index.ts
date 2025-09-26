import type { OnloadArgs } from "roamjs-components/types";
import { SettingsManager } from "./core/settings-manager";
import { CSSManager } from "./core/css-manager";
import { UIManager } from "./core/ui-manager";

// Manager instances - initialized in onload
let settingsManager: SettingsManager;
let cssManager: CSSManager;
let uiManager: UIManager;
let extAPI: OnloadArgs["extensionAPI"];

/**
 * Main onload function - initializes all managers and sets up the extension
 */
function onload({ extensionAPI }: OnloadArgs) {
  extAPI = extensionAPI;

  console.log("Initializing Roam Studio");

  // Initialize managers in proper dependency order
  settingsManager = new SettingsManager(extensionAPI);
  cssManager = new CSSManager(settingsManager);
  uiManager = UIManager.create(settingsManager, cssManager);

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
  if (cssManager && settingsManager) {
    if (setting === "css-theme") {
      cssManager.changeTheme();
    } else if (setting.startsWith("css-") && settingsManager.getAllModules()[setting.replace("css-", "") as keyof typeof settingsManager.modules]) {
      cssManager.changeModule(setting.replace("css-", ""));
    } else {
      // Handle other setting changes
      cssManager.changeTheme(); // Refresh theme with new settings
    }
  }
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
  loadColors
};

// Export manager instances for advanced usage (optional)
export const getSettingsManager = () => settingsManager;
export const getCSSManager = () => cssManager;
export const getUIManager = () => uiManager;

// Main export for Roam
export default {
  onload: onload,
  onunload: onunload
};