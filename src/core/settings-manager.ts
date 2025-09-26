import type { OnloadArgs } from "roamjs-components/types";
import { Settings, ModulesConfig, CSSRegistry } from "../themes/theme-config.interface";

/**
 * Settings Manager Class
 *
 * Centralizes all settings management functionality extracted from build.ts
 * Maintains backward compatibility while providing clean separation of concerns
 */
export class SettingsManager {
  public settings: Settings;
  public modules: ModulesConfig;
  public css: CSSRegistry;
  private extensionAPI: OnloadArgs["extensionAPI"];

  /**
   * Default settings configuration - extracted from build.ts
   */
  private readonly defaultSettings: Settings = {
    "css-theme": "Quattro",
    "css-appearance": "Auto",
    "css-font-family": "Theme Default",
    "css-code-font-family": "Theme Default",
    "css-heading-font-family": "Theme Default",
    "css-heading-spacing": "Theme Default",
    "css-heading-level1-color": "Theme Default",
    "css-heading-level2-color": "Theme Default",
    "css-heading-level3-color": "Theme Default",
    "css-heading-level1-color-lightness": "Theme Default",
    "css-heading-level2-color-lightness": "Theme Default",
    "css-heading-level3-color-lightness": "Theme Default",
    "css-heading-level1-size": "Theme Default",
    "css-heading-level2-size": "Theme Default",
    "css-heading-level3-size": "Theme Default",
    "css-heading-level1-style": "Theme Default",
    "css-heading-level2-style": "Theme Default",
    "css-heading-level3-style": "Theme Default",
    "css-heading-level1-weight": "Theme Default",
    "css-heading-level2-weight": "Theme Default",
    "css-heading-level3-weight": "Theme Default",
    "css-font-size": "medium",
    "css-line-spacing": "medium",
    "css-code-font-size": "medium",
    "css-mobile-font-size": "medium",
    "css-external-link-color": "Theme Default",
    "css-external-link-color-lightness": "Theme Default",
    "css-external-link-style": "Theme Default",
    "css-external-link-border-lightness": "Theme Default",
    "css-external-link-weight": "Theme Default",
    "css-page-link-color": "Theme Default",
    "css-page-link-color-lightness": "Theme Default",
    "css-page-link-style": "Theme Default",
    "css-page-link-border-lightness": "Theme Default",
    "css-page-link-weight": "Theme Default",
    "css-reference-link-color": "Theme Default",
    "css-reference-link-color-lightness": "Theme Default",
    "css-reference-link-style": "Theme Default",
    "css-reference-link-border-lightness": "Theme Default",
    "css-reference-link-weight": "Theme Default",
    "css-block-link-color": "Theme Default",
    "css-block-link-color-lightness": "Theme Default",
    "css-block-link-style": "Theme Default",
    "css-block-link-border-lightness": "Theme Default",
    "css-block-link-weight": "Theme Default",
    "css-tag-color": "Theme Default",
    "css-tag-color-lightness": "Theme Default",
    "css-tag-style": "Theme Default",
    "css-tag-font-size": "Theme Default",
    "css-tag-background": "Theme Default",
    "css-tag-background-lightness": "Theme Default",
    "css-tag-radius": "Theme Default",
    "css-tag-padding": "Theme Default",
    "css-date-icon": false,
    "css-date-color": "Theme Default",
    "css-date-color-lightness": "Theme Default",
    "css-date-style": "Theme Default",
    "css-date-font-size": "Theme Default",
    "css-date-background": "Theme Default",
    "css-date-background-lightness": "Theme Default",
    "css-date-radius": "Theme Default",
    "css-date-padding": "Theme Default",
  };

  /**
   * Default modules configuration - extracted from build.ts
   */
  private readonly defaultModules: ModulesConfig = {
    "css-advanced-heading-spacing": false,
    "css-bullet-effects": false,
    "css-centered-search": false,
    "css-done": false,
    "css-dynamic-images": false,
    "css-dynamic-pdfs": false,
    "css-feather-icons": false,
    "css-hide-line-numbers": false,
    "css-hide-logo": false,
    "css-hide-shortcuts": false,
    "css-hide-sidebar-icons": false,
    "css-masonry": false,
    "css-logpage-minheight": false,
    "css-mobile-caret": false,
    "css-mobile-sidebar": false,
    "css-more-room": false,
    "css-no-animations": false,
    "css-subtle-controls": false,
    "css-non-breakable-dates": false,
    "css-topbar-borders": false,
    "css-sidebar-borders": false,
  };

  /**
   * Default CSS registry - extracted from build.ts
   */
  private readonly defaultCSS: CSSRegistry = {
    system: "",
    quattro: "",
    things: "",
    craft: "",
    bear: "",
    lesswrong: "",
  };

  constructor(extensionAPI: OnloadArgs["extensionAPI"]) {
    this.extensionAPI = extensionAPI;

    // Initialize with defaults (will be populated from storage in loadSettings)
    this.settings = { ...this.defaultSettings };
    this.modules = { ...this.defaultModules };
    this.css = { ...this.defaultCSS };
  }

  /**
   * Load and initialize all settings from storage
   * This replicates the logic from the onload function in build.ts
   */
  public async loadSettings(): Promise<void> {
    // Load settings with defaults
    for (const key of Object.keys(this.defaultSettings)) {
      const settingKey = key as keyof Settings;
      const defaultValue = this.defaultSettings[settingKey];
      (this.settings as any)[settingKey] = this.setSettingDefault(settingKey, defaultValue);
      // console.log("Setting: " + settingKey);
    }

    // Load modules with defaults (all false)
    for (const key of Object.keys(this.defaultModules)) {
      const moduleKey = key as keyof ModulesConfig;
      this.modules[moduleKey] = this.setSettingDefault(moduleKey, false);
      // console.log("Module: " + "css-" + moduleKey);
    }
  }

  /**
   * Set setting with default value - extracted from build.ts
   * Loads from storage or sets default if not found
   */
  private setSettingDefault<T>(settingId: string, settingDefault: T): T {
    let storedSetting = this.extensionAPI.settings.get(settingId);
    if (null == storedSetting) {
      this.extensionAPI.settings.set(settingId, settingDefault);
      return settingDefault;
    }
    return storedSetting as T;
  }

  /**
   * Update a specific setting and save to storage
   */
  public updateSetting<K extends keyof Settings>(key: K, value: Settings[K]): void {
    this.settings[key] = value;
    this.extensionAPI.settings.set(key, value);
  }

  /**
   * Update a specific module and save to storage
   */
  public updateModule<K extends keyof ModulesConfig>(key: K, value: ModulesConfig[K]): void {
    this.modules[key] = value;
    this.extensionAPI.settings.set(key, value);
  }

  /**
   * Get a setting value
   */
  public getSetting<K extends keyof Settings>(key: K): Settings[K] {
    return this.settings[key];
  }

  /**
   * Get a module value
   */
  public getModule<K extends keyof ModulesConfig>(key: K): ModulesConfig[K] {
    return this.modules[key];
  }

  /**
   * Update CSS for a theme
   */
  public updateCSS(themeKey: string, cssContent: string): void {
    this.css[themeKey] = cssContent;
  }

  /**
   * Get CSS content for a theme
   */
  public getCSS(themeKey: string): string {
    return this.css[themeKey] || "";
  }

  /**
   * Get all settings as a plain object (for backward compatibility)
   */
  public getAllSettings(): Settings {
    return { ...this.settings };
  }

  /**
   * Get all modules as a plain object (for backward compatibility)
   */
  public getAllModules(): ModulesConfig {
    return { ...this.modules };
  }

  /**
   * Get all CSS as a plain object (for backward compatibility)
   */
  public getAllCSS(): CSSRegistry {
    return { ...this.css };
  }

  /**
   * Reset settings to defaults
   */
  public resetSettings(): void {
    this.settings = { ...this.defaultSettings };
    for (const key of Object.keys(this.defaultSettings)) {
      this.extensionAPI.settings.set(key, this.defaultSettings[key as keyof Settings]);
    }
  }

  /**
   * Reset modules to defaults
   */
  public resetModules(): void {
    this.modules = { ...this.defaultModules };
    for (const key of Object.keys(this.defaultModules)) {
      this.extensionAPI.settings.set(key, false);
    }
  }

  /**
   * Get extension API reference (for backward compatibility)
   */
  public getExtensionAPI(): OnloadArgs["extensionAPI"] {
    return this.extensionAPI;
  }

  /**
   * Alias for updateSetting (for backward compatibility)
   */
  public setSetting<K extends keyof Settings>(key: K, value: Settings[K]): void {
    this.updateSetting(key, value);
  }

  /**
   * Alias for updateModule (for backward compatibility)
   */
  public setModule<K extends keyof ModulesConfig>(key: K, value: ModulesConfig[K]): void {
    this.updateModule(key, value);
  }
}

/**
 * Singleton instance for global access (maintains backward compatibility)
 */
let settingsManagerInstance: SettingsManager | null = null;

/**
 * Initialize the settings manager singleton
 */
export function initializeSettingsManager(extensionAPI: OnloadArgs["extensionAPI"]): SettingsManager {
  settingsManagerInstance = new SettingsManager(extensionAPI);
  return settingsManagerInstance;
}

/**
 * Get the singleton settings manager instance
 */
export function getSettingsManager(): SettingsManager {
  if (!settingsManagerInstance) {
    throw new Error("Settings manager not initialized. Call initializeSettingsManager first.");
  }
  return settingsManagerInstance;
}

/**
 * Helper functions for backward compatibility with existing global variable access
 */
export function getGlobalSettings(): Settings {
  return getSettingsManager().getAllSettings();
}

export function getGlobalModules(): ModulesConfig {
  return getSettingsManager().getAllModules();
}

export function getGlobalCSS(): CSSRegistry {
  return getSettingsManager().getAllCSS();
}

export function getGlobalExtensionAPI(): OnloadArgs["extensionAPI"] {
  return getSettingsManager().getExtensionAPI();
}