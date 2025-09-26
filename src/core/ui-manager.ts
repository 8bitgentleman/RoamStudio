/**
 * UI Manager
 *
 * Manages the creation and configuration of the settings panel UI.
 * Integrates with theme registry for dynamic theme discovery and population.
 * Maintains all existing UI behavior and onChange handlers.
 * Works with SettingsManager and CSSManager for proper state management.
 */

import type { OnloadArgs } from "roamjs-components/types";
import { themeRegistry, ThemeRegistryManager } from '../themes/theme-registry';
import { Settings, ModulesConfig } from '../themes/theme-config.interface';
import { SettingsManager } from './settings-manager';
import { CSSManager } from './css-manager';

// Re-export for backward compatibility
export type { Settings, ModulesConfig };

/**
 * Settings panel item configuration interface
 */
interface SettingsPanelItem {
  id: string;
  name: string;
  description: string;
  action: {
    type: 'select' | 'switch';
    items?: string[];
    onChange: (evt: any) => void;
  };
}

/**
 * UI Manager class responsible for settings panel creation and theme integration
 */
export class UIManager {
  private themeRegistry: ThemeRegistryManager;
  private settingsManager: SettingsManager;
  private cssManager: CSSManager;
  private extensionAPI: OnloadArgs["extensionAPI"];

  // Function references for onChange handlers
  private changeSettingsFn: (settingKey: string) => void;
  private changeModuleFn: (moduleKey: string) => void;
  private setToggleIconFn: () => void;
  private changeFontFamilyFn: () => void;
  private changeFontSizeFn: () => void;
  private changeLineSpacingFn: () => void;
  private changeMobileFontSizeFn: () => void;
  private changeHeadingFontFamilyFn: () => void;
  private changeHeadingFontSizeFn: (level: string) => void;
  private changeHeadingFontColorFn: (level: string) => void;
  private changeHeadingSpacingFn: () => void;
  private changeCodeFontFamilyFn: () => void;
  private changeCodeFontSizeFn: () => void;
  private changePageLinkFn: () => void;
  private changeExternalLinkFn: () => void;
  private changeReferenceLinkFn: () => void;
  private changeBlockLinkFn: () => void;
  private changeTagFn: () => void;
  private changeDateFn: () => void;
  private changeDateIconFn: () => void;

  constructor(
    settingsManager: SettingsManager,
    cssManager: CSSManager,
    extensionAPI: OnloadArgs["extensionAPI"],
    handlers: {
      changeSettings: (settingKey: string) => void;
      changeModule: (moduleKey: string) => void;
      setToggleIcon: () => void;
      changeFontFamily: () => void;
      changeFontSize: () => void;
      changeLineSpacing: () => void;
      changeMobileFontSize: () => void;
      changeHeadingFontFamily: () => void;
      changeHeadingFontSize: (level: string) => void;
      changeHeadingFontColor: (level: string) => void;
      changeHeadingSpacing: () => void;
      changeCodeFontFamily: () => void;
      changeCodeFontSize: () => void;
      changePageLink: () => void;
      changeExternalLink: () => void;
      changeReferenceLink: () => void;
      changeBlockLink: () => void;
      changeTag: () => void;
      changeDate: () => void;
      changeDateIcon: () => void;
    }
  ) {
    this.themeRegistry = themeRegistry;
    this.settingsManager = settingsManager;
    this.cssManager = cssManager;
    this.extensionAPI = extensionAPI;

    // Store function references
    this.changeSettingsFn = handlers.changeSettings;
    this.changeModuleFn = handlers.changeModule;
    this.setToggleIconFn = handlers.setToggleIcon;
    this.changeFontFamilyFn = handlers.changeFontFamily;
    this.changeFontSizeFn = handlers.changeFontSize;
    this.changeLineSpacingFn = handlers.changeLineSpacing;
    this.changeMobileFontSizeFn = handlers.changeMobileFontSize;
    this.changeHeadingFontFamilyFn = handlers.changeHeadingFontFamily;
    this.changeHeadingFontSizeFn = handlers.changeHeadingFontSize;
    this.changeHeadingFontColorFn = handlers.changeHeadingFontColor;
    this.changeHeadingSpacingFn = handlers.changeHeadingSpacing;
    this.changeCodeFontFamilyFn = handlers.changeCodeFontFamily;
    this.changeCodeFontSizeFn = handlers.changeCodeFontSize;
    this.changePageLinkFn = handlers.changePageLink;
    this.changeExternalLinkFn = handlers.changeExternalLink;
    this.changeReferenceLinkFn = handlers.changeReferenceLink;
    this.changeBlockLinkFn = handlers.changeBlockLink;
    this.changeTagFn = handlers.changeTag;
    this.changeDateFn = handlers.changeDate;
    this.changeDateIconFn = handlers.changeDateIcon;
  }

  /**
   * Get available theme names from the theme registry
   * Falls back to hardcoded themes if registry is empty
   */
  private getAvailableThemes(): string[] {
    const registryThemes = this.themeRegistry.getThemeNames();

    if (registryThemes.length > 0) {
      return registryThemes;
    }

    // Fallback to known themes if registry is not populated
    return ["Craft", "Quattro", "Things", "Apple", "Bear", "LessWrong"];
  }

  /**
   * Create the settings panel with all configuration options
   * Integrates with theme registry for dynamic theme discovery
   */
  public createSettingsPanel(): void {
    const themeOptions = this.getAvailableThemes();

    this.extensionAPI.settings.panel.create({
      tabTitle: "Roam Studio",
      settings: [
        {
          id: "css-theme",
          name: "Base Theme",
          description: "Select your base theme",
          action: {
            type: "select",
            items: themeOptions,
            onChange: (evt) => {
              this.settingsManager.setSetting("css-theme", evt.toString());
              this.changeSettingsFn("css-theme");
            },
          },
        },
        {
          id: "css-appearance",
          name: "Appearance",
          description:
            "Select the themes appearance (choose 'Auto' if the theme should adapt your systems settings)",
          action: {
            type: "select",
            items: ["Dark", "Light", "Auto"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-appearance", evt.toString());
              this.changeSettingsFn("css-appearance");
              this.setToggleIconFn();
            },
          },
        },
        {
          id: "css-feather-icons",
          name: "Feather Icon Theme",
          description: "Use feather icon theme",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-feather-icons", evt.target.checked);
              this.changeModuleFn("css-feather-icons");
              this.changeDateIconFn();
            },
          },
        },
        {
          id: "css-font-family",
          name: "Font Family",
          description:
            "Select your main font family (changes the font used on pages)",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "Avenir Next, Nunito Sans",
              "iA Writer Quattro S",
              "Ibarra Real Nova",
              "Inter",
              "Lato",
              "System Font Stack",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-font-family", evt.toString());
              this.changeFontFamilyFn();
            },
          },
        },
        {
          id: "css-font-size",
          name: "Base Font Size",
          description: "Select your base font size",
          action: {
            type: "select",
            items: ["extra small", "small", "medium", "large", "extra large"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-font-size", evt.toString());
              this.changeFontSizeFn();
            },
          },
        },
        {
          id: "css-line-spacing",
          name: "Line Spacing",
          description: "Select your line spacing",
          action: {
            type: "select",
            items: ["small", "medium", "large"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-line-spacing", evt.toString());
              this.changeLineSpacingFn();
            },
          },
        },
        {
          id: "css-mobile-font-size",
          name: "Base Font Size for Mobile",
          description: "Select your base font size on mobile devices",
          action: {
            type: "select",
            items: ["extra small", "small", "medium", "large", "extra large"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-mobile-font-size", evt.toString());
              this.changeMobileFontSizeFn();
            },
          },
        },
        {
          id: "css-heading-font-family",
          name: "Heading Font Family",
          description: "Select the font family for your headings",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "Avenir Next, Nunito Sans",
              "iA Writer Quattro S",
              "Ibarra Real Nova",
              "Inter",
              "Lato",
              "System Font Stack",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-heading-font-family", evt.toString());
              this.changeHeadingFontFamilyFn();
            },
          },
        },
        {
          id: "css-heading-level1-size",
          name: "Heading Level 1 Size",
          description: "Select the font size of your level-1-headings",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "Text",
              "extra small",
              "small",
              "medium",
              "large",
              "extra large",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-heading-level1-size", evt.toString());
              this.changeHeadingFontSizeFn("level1");
            },
          },
        },
        {
          id: "css-heading-level1-color",
          name: "Heading Level 1 Color",
          description: "Select the color of the level-1-headings",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "accent",
              "rose",
              "pink",
              "fuchsia",
              "purple",
              "violet",
              "indigo",
              "blue",
              "sky",
              "cyan",
              "teal",
              "emerald",
              "green",
              "lime",
              "yellow",
              "amber",
              "orange",
              "red",
              "gray",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-heading-level1-color", evt.toString());
              this.changeHeadingFontColorFn("level1");
            },
          },
        },
        {
          id: "css-heading-level1-color-lightness",
          name: "Heading Level 1 Color Lightness",
          description:
            "Select the lightness of the color of your level 1 headings",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-heading-level1-color-lightness", evt.toString());
              this.changeHeadingFontColorFn("level1");
            },
          },
        },
        {
          id: "css-heading-level2-size",
          name: "Heading Level 2 Size",
          description: "Select font size of your level-2-headings",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "Text",
              "extra small",
              "small",
              "medium",
              "large",
              "extra large",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-heading-level2-size", evt.toString());
              this.changeHeadingFontSizeFn("level2");
            },
          },
        },
        {
          id: "css-heading-level2-color",
          name: "Heading Level 2 Color",
          description: "Select the color of your level-2-headings",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "accent",
              "rose",
              "pink",
              "fuchsia",
              "purple",
              "violet",
              "indigo",
              "blue",
              "sky",
              "cyan",
              "teal",
              "emerald",
              "green",
              "lime",
              "yellow",
              "amber",
              "orange",
              "red",
              "gray",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-heading-level2-color", evt.toString());
              this.changeHeadingFontColorFn("level2");
            },
          },
        },
        {
          id: "css-heading-level2-color-lightness",
          name: "Heading Level 2 Color Lightness",
          description:
            "Select the lightness of the color of your level 2 headings",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-heading-level2-color-lightness", evt.toString());
              this.changeHeadingFontColorFn("level2");
            },
          },
        },
        {
          id: "css-heading-level3-size",
          name: "Heading Level 3 Size",
          description: "Select the font size of your level-3-headings",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "Text",
              "extra small",
              "small",
              "medium",
              "large",
              "extra large",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-heading-level3-size", evt.toString());
              this.changeHeadingFontSizeFn("level3");
            },
          },
        },
        {
          id: "css-heading-level3-color",
          name: "Heading Level 3 Color",
          description: "Select the color of your level-3-headings",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "accent",
              "rose",
              "pink",
              "fuchsia",
              "purple",
              "violet",
              "indigo",
              "blue",
              "sky",
              "cyan",
              "teal",
              "emerald",
              "green",
              "lime",
              "yellow",
              "amber",
              "orange",
              "red",
              "gray",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-heading-level3-color", evt.toString());
              this.changeHeadingFontColorFn("level3");
            },
          },
        },
        {
          id: "css-heading-level3-color-lightness",
          name: "Heading Level 3 Color Lightness",
          description:
            "Select the lightness of the color of your level 3 headings",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-heading-level3-color-lightness", evt.toString());
              this.changeHeadingFontColorFn("level3");
            },
          },
        },
        {
          id: "css-heading-spacing",
          name: "Heading Spacing",
          description:
            "Select the spacing of your headings (the free space above and below the heading)",
          action: {
            type: "select",
            items: ["Theme Default", "small", "medium", "large"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-heading-spacing", evt.toString());
              this.changeHeadingSpacingFn();
            },
          },
        },
        {
          id: "css-code-font-family",
          name: "Code Font Family",
          description: "Select the font family of your code blocks",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "iA Writer Mono S",
              "Inconsolata",
              "System Font Stack",
              "Roboto Mono",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-code-font-family", evt.toString());
              this.changeCodeFontFamilyFn();
            },
          },
        },
        {
          id: "css-code-font-size",
          name: "Code Font Size",
          description: "Select the font size of your code blocks",
          action: {
            type: "select",
            items: ["extra small", "small", "medium", "large", "extra large"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-code-font-size", evt.toString());
              this.changeCodeFontSizeFn();
            },
          },
        },
        {
          id: "css-hide-line-numbers",
          name: "Hide Line Numbers",
          description: "Hide Line Numbers in Codeblocks",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-hide-line-numbers", evt.target.checked);
              this.changeModuleFn("css-hide-line-numbers");
            },
          },
        },
        {
          id: "css-page-link-color",
          name: "Page Link Color",
          description: "Select the color of your page-links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "accent",
              "rose",
              "pink",
              "fuchsia",
              "purple",
              "violet",
              "indigo",
              "blue",
              "sky",
              "cyan",
              "teal",
              "emerald",
              "green",
              "lime",
              "yellow",
              "amber",
              "orange",
              "red",
              "gray",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-page-link-color", evt.toString());
              this.changePageLinkFn();
            },
          },
        },
        {
          id: "css-page-link-color-lightness",
          name: "Page Link Color Lightness",
          description: "Select the lightness of the color of your page links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-page-link-color-lightness", evt.toString());
              this.changePageLinkFn();
            },
          },
        },
        {
          id: "css-page-link-style",
          name: "Page Link Style",
          description: "Select the style of your page-links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "No underline",
              "Thin underline",
              "Dotted underline",
              "Medium underline",
              "Fat underline",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-page-link-style", evt.toString());
              this.changePageLinkFn();
            },
          },
        },
        {
          id: "css-page-link-border-lightness",
          name: "Page Link Border Lightness",
          description: "Select the lightness of the border of your page links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-page-link-border-lightness", evt.toString());
              this.changePageLinkFn();
            },
          },
        },
        {
          id: "css-page-link-weight",
          name: "Page Link Weight",
          description: "Select the font-weight of your page-links",
          action: {
            type: "select",
            items: ["Theme Default", "normal", "bold"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-page-link-weight", evt.toString());
              this.changePageLinkFn();
            },
          },
        },
        {
          id: "css-external-link-color",
          name: "External Link Color",
          description: "Select the color of your  -links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "accent",
              "rose",
              "pink",
              "fuchsia",
              "purple",
              "violet",
              "indigo",
              "blue",
              "sky",
              "cyan",
              "teal",
              "emerald",
              "green",
              "lime",
              "yellow",
              "amber",
              "orange",
              "red",
              "gray",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-external-link-color", evt.toString());
              this.changeExternalLinkFn();
            },
          },
        },
        {
          id: "css-external-link-color-lightness",
          name: "External Link Color Lightness",
          description: "Select the lightness of the color of your page links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-external-link-color-lightness", evt.toString());
              this.changeExternalLinkFn();
            },
          },
        },
        {
          id: "css-external-link-style",
          name: "External Link Style",
          description: "Select the style of your external-links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "No underline",
              "Thin underline",
              "Dotted underline",
              "Medium underline",
              "Fat underline",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-external-link-style", evt.toString());
              this.changeExternalLinkFn();
            },
          },
        },
        {
          id: "css-external-link-border-lightness",
          name: "External Link Border Lightness",
          description: "Select the lightness of the border of your page links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-external-link-border-lightness", evt.toString());
              this.changeExternalLinkFn();
            },
          },
        },
        {
          id: "css-external-link-weight",
          name: "External Link Weight",
          description: "Select the font-weight of your external-links",
          action: {
            type: "select",
            items: ["Theme Default", "normal", "bold"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-external-link-weight", evt.toString());
              this.changeExternalLinkFn();
            },
          },
        },
        {
          id: "css-reference-link-color",
          name: "Reference Link Color",
          description: "Select the color of your reference-links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "accent",
              "rose",
              "pink",
              "fuchsia",
              "purple",
              "violet",
              "indigo",
              "blue",
              "sky",
              "cyan",
              "teal",
              "emerald",
              "green",
              "lime",
              "yellow",
              "amber",
              "orange",
              "red",
              "gray",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-reference-link-color", evt.toString());
              this.changeReferenceLinkFn();
            },
          },
        },
        {
          id: "css-reference-link-color-lightness",
          name: "Reference Link Color Lightness",
          description: "Select the lightness of the color of your reference links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-reference-link-color-lightness", evt.toString());
              this.changeReferenceLinkFn();
            },
          },
        },
        {
          id: "css-reference-link-style",
          name: "Reference Link Style",
          description: "Select the style of your reference-links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "No underline",
              "Dotted underline",
              "Thin underline",
              "Medium underline",
              "Fat underline",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-reference-link-style", evt.toString());
              this.changeReferenceLinkFn();
            },
          },
        },
        {
          id: "css-reference-link-border-lightness",
          name: "Reference Link Border Lightness",
          description: "Select the lightness of the border of your reference links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-reference-link-border-lightness", evt.toString());
              this.changeReferenceLinkFn();
            },
          },
        },
        {
          id: "css-reference-link-weight",
          name: "Reference Link Weight",
          description: "Select the weight of your reference-links",
          action: {
            type: "select",
            items: ["Theme Default", "normal", "bold"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-reference-link-weight", evt.toString());
              this.changeReferenceLinkFn();
            },
          },
        },
        {
          id: "css-block-link-color",
          name: "Block Link Color",
          description: "Select the color of your block-links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "accent",
              "rose",
              "pink",
              "fuchsia",
              "purple",
              "violet",
              "indigo",
              "blue",
              "sky",
              "cyan",
              "teal",
              "emerald",
              "green",
              "lime",
              "yellow",
              "amber",
              "orange",
              "red",
              "gray",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-block-link-color", evt.toString());
              this.changeBlockLinkFn();
            },
          },
        },
        {
          id: "css-block-link-color-lightness",
          name: "Block Link Color Lightness",
          description: "Select the lightness of the color of your block links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-block-link-color-lightness", evt.toString());
              this.changeBlockLinkFn();
            },
          },
        },
        {
          id: "css-block-link-style",
          name: "Block Link Style",
          description: "Select the style of your block-links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "No underline",
              "Dotted underline",
              "Thin underline",
              "Medium underline",
              "Fat underline",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-block-link-style", evt.toString());
              this.changeBlockLinkFn();
            },
          },
        },
        {
          id: "css-block-link-border-lightness",
          name: "Block Link Border Lightness",
          description: "Select the lightness of the border of your block links",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-block-link-border-lightness", evt.toString());
              this.changeBlockLinkFn();
            },
          },
        },
        {
          id: "css-block-link-weight",
          name: "Block Link Weight",
          description: "Select the weight of your block-links",
          action: {
            type: "select",
            items: ["Theme Default", "normal", "bold"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-block-link-weight", evt.toString());
              this.changeBlockLinkFn();
            },
          },
        },
        {
          id: "css-tag-color",
          name: "Tag Color",
          description: "Select the color of your tags",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "accent",
              "white",
              "rose",
              "pink",
              "fuchsia",
              "purple",
              "violet",
              "indigo",
              "blue",
              "sky",
              "cyan",
              "teal",
              "emerald",
              "green",
              "lime",
              "yellow",
              "amber",
              "orange",
              "red",
              "gray",
              "black",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-tag-color", evt.toString());
              this.changeTagFn();
            },
          },
        },
        {
          id: "css-tag-color-lightness",
          name: "Tag Color Lightness",
          description: "Select the lightness of the color of your tags",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-tag-color-lightness", evt.toString());
              this.changeTagFn();
            },
          },
        },
        {
          id: "css-tag-background",
          name: "Tag Background Color",
          description: "Select the background color of your tags",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "accent",
              "white",
              "rose",
              "pink",
              "fuchsia",
              "purple",
              "violet",
              "indigo",
              "blue",
              "sky",
              "cyan",
              "teal",
              "emerald",
              "green",
              "lime",
              "yellow",
              "amber",
              "orange",
              "red",
              "gray",
              "black",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-tag-background", evt.toString());
              this.changeTagFn();
            },
          },
        },
        {
          id: "css-tag-background-lightness",
          name: "Tag Background Lightness",
          description: "Select the lightness of the background of your tags",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-tag-background-lightness", evt.toString());
              this.changeTagFn();
            },
          },
        },
        {
          id: "css-tag-padding",
          name: "Tag Padding",
          description: "Select the padding of your tags",
          action: {
            type: "select",
            items: ["Theme Default", "None", "Slight", "Medium", "Large"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-tag-padding", evt.toString());
              this.changeTagFn();
            },
          },
        },
        {
          id: "css-tag-style",
          name: "Tag Style",
          description: "Select the style of your tags",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "No underline",
              "Thin underline",
              "Medium underline",
              "Fat underline",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-tag-style", evt.toString());
              this.changeTagFn();
            },
          },
        },
        {
          id: "css-tag-font-size",
          name: "Tag Font Size",
          description: "Select the font-size of your tags",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "extra small",
              "small",
              "medium",
              "large",
              "extra large",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-tag-font-size", evt.toString());
              this.changeTagFn();
            },
          },
        },
        {
          id: "css-tag-radius",
          name: "Tag Radius",
          description: "Select the radius of your tags",
          action: {
            type: "select",
            items: ["Theme Default", "No radius", "Slight", "Medium", "Heavy"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-tag-radius", evt.toString());
              this.changeTagFn();
            },
          },
        },
        {
          id: "css-date-color",
          name: "Date Color",
          description: "Select the color of your dates",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "accent",
              "white",
              "rose",
              "pink",
              "fuchsia",
              "purple",
              "violet",
              "indigo",
              "blue",
              "sky",
              "cyan",
              "teal",
              "emerald",
              "green",
              "lime",
              "yellow",
              "amber",
              "orange",
              "red",
              "gray",
              "black",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-date-color", evt.toString());
              this.changeDateFn();
            },
          },
        },
        {
          id: "css-date-color-lightness",
          name: "Date Color Lightness",
          description: "Select the lightness of the color of your dates",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-date-color-lightness", evt.toString());
              this.changeDateFn();
            },
          },
        },
        {
          id: "css-date-background",
          name: "Date Background Color",
          description: "Select the background color of your dates",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "accent",
              "white",
              "rose",
              "pink",
              "fuchsia",
              "purple",
              "violet",
              "indigo",
              "blue",
              "sky",
              "cyan",
              "teal",
              "emerald",
              "green",
              "lime",
              "yellow",
              "amber",
              "orange",
              "red",
              "gray",
              "black",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-date-background", evt.toString());
              this.changeDateFn();
            },
          },
        },
        {
          id: "css-date-background-lightness",
          name: "Date Background Lightness",
          description: "Select the lightness of the background of your dates",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "lightest",
              "lighter",
              "light",
              "medium",
              "dark",
              "darker",
              "darkest",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-date-background-lightness", evt.toString());
              this.changeDateFn();
            },
          },
        },
        {
          id: "css-date-padding",
          name: "Date Padding",
          description: "Select the padding of your dates",
          action: {
            type: "select",
            items: ["Theme Default", "None", "Slight", "Medium", "Large"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-date-padding", evt.toString());
              this.changeDateFn();
            },
          },
        },
        {
          id: "css-date-style",
          name: "Date Style",
          description: "Select the style of your dates",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "No underline",
              "Thin underline",
              "Medium underline",
              "Fat underline",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-date-style", evt.toString());
              this.changeDateFn();
            },
          },
        },
        {
          id: "css-date-font-size",
          name: "Date Font Size",
          description: "Select the font-size of your dates",
          action: {
            type: "select",
            items: [
              "Theme Default",
              "extra small",
              "small",
              "medium",
              "large",
              "extra large",
            ],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-date-font-size", evt.toString());
              this.changeDateFn();
            },
          },
        },
        {
          id: "css-date-radius",
          name: "Date Radius",
          description: "Select the radius of your dates",
          action: {
            type: "select",
            items: ["Theme Default", "No radius", "Slight", "Medium", "Heavy"],
            onChange: (evt) => {
              this.settingsManager.setSetting("css-date-radius", evt.toString());
              this.changeDateFn();
            },
          },
        },
        {
          id: "css-date-icon",
          name: "Date Icons",
          description: "Add icon to date-links",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setSetting("css-date-icon", evt.target.checked);
              this.changeDateIconFn();
            },
          },
        },
        {
          id: "css-non-breakable-dates",
          name: "No line-break within dates",
          description:
            "Dates are not wrapped at the end of the line but transferred to the next line.",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-non-breakable-dates", evt.target.checked);
              this.changeModuleFn("css-non-breakable-dates");
            },
          },
        },
        {
          id: "css-advanced-heading-spacing",
          name: "Advanced Heading Spacing",
          description: "Remove margins for headings on collapse",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-advanced-heading-spacing", evt.target.checked);
              this.changeModuleFn("css-advanced-heading-spacing");
            },
          },
        },
        {
          id: "css-bullet-effects",
          name: "Bullet Effects",
          description: "Subtle effect of bullet hovering",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-bullet-effects", evt.target.checked);
              this.changeModuleFn("css-bullet-effects");
            },
          },
        },
        {
          id: "css-centered-search",
          name: "Centered Search",
          description:
            "Centers the find or create dialog, hides the search icon (use keyboard shortcuts :))",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-centered-search", evt.target.checked);
              this.changeModuleFn("css-centered-search");
            },
          },
        },
        {
          id: "css-no-animations",
          name: "Disable Animations",
          description:
            "Disable all animations and transitions to speed up the UI",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-no-animations", evt.target.checked);
              this.changeModuleFn("css-no-animations");
            },
          },
        },
        {
          id: "css-done",
          name: "Strike done todos",
          description: "Strike out done todos",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-done", evt.target.checked);
              this.changeModuleFn("css-done");
            },
          },
        },
        {
          id: "css-dynamic-images",
          name: "Dynamic Image Sizes",
          description: "Enable dynamic image sizes (scaled to 100% width)",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-dynamic-images", evt.target.checked);
              this.changeModuleFn("css-dynamic-images");
            },
          },
        },
        {
          id: "css-dynamic-pdfs",
          name: "Dynamic PDF Sizes",
          description: "Enable dynamic pdf sizes (scaled to 100% width)",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-dynamic-pdfs", evt.target.checked);
              this.changeModuleFn("css-dynamic-pdfs");
            },
          },
        },
        {
          id: "css-hide-logo",
          name: "Hide Logo",
          description: "Hide Roam Research Logo",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-hide-logo", evt.target.checked);
              this.changeModuleFn("css-hide-logo");
            },
          },
        },
        {
          id: "css-hide-shortcuts",
          name: "Hide Shortcuts",
          description: "Hide Shortcuts Heading",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-hide-shortcuts", evt.target.checked);
              this.changeModuleFn("css-hide-shortcuts");
            },
          },
        },
        {
          id: "css-hide-sidebar-icons",
          name: "Hide Sidebar Icons",
          description:
            "Hide Sidebar Icons (Daily Notes Page, Graph, All Pages, Roam Depot) and make text bold",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-hide-sidebar-icons", evt.target.checked);
              this.changeModuleFn("css-hide-sidebar-icons");
            },
          },
        },
        {
          id: "css-logpage-minheight",
          name: "Remove Logpage minimum height",
          description:
            "Removes the height settings from the day blocks on the log page",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-logpage-minheight", evt.target.checked);
              this.changeModuleFn("css-logpage-minheight");
            },
          },
        },
        {
          id: "css-masonry",
          name: "Masonry Sidebar",
          description:
            "Change the right sidebar to a masonry view of the windows",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-masonry", evt.target.checked);
              this.changeModuleFn("css-masonry");
            },
          },
        },
        {
          id: "css-mobile-caret",
          name: "Mobile Caret",
          description: "Shows a bigger caret for collapsing lists on mobile",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-mobile-caret", evt.target.checked);
              this.changeModuleFn("css-mobile-caret");
            },
          },
        },
        {
          id: "css-mobile-sidebar",
          name: "Mobile Sidebar",
          description: "Show the right sidebar below the main window on mobile",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-mobile-sidebar", evt.target.checked);
              this.changeModuleFn("css-mobile-sidebar");
            },
          },
        },
        {
          id: "css-more-room",
          name: "More Room for Roam",
          description: "Hides Bullets on empty blocks",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-more-room", evt.target.checked);
              this.changeModuleFn("css-more-room");
            },
          },
        },
        {
          id: "css-subtle-controls",
          name: "Subtle Controls",
          description:
            "Make controls (bullets, carets and multibars) less intrusive when block is not focused",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-subtle-controls", evt.target.checked);
              this.changeModuleFn("css-subtle-controls");
            },
          },
        },
        {
          id: "css-sidebar-borders",
          name: "Remove sidebar borders",
          description: "Removes the borders from the sidebars",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-sidebar-borders", evt.target.checked);
              this.changeModuleFn("css-sidebar-borders");
            },
          },
        },
        {
          id: "css-topbar-borders",
          name: "Remove topbar borders",
          description: "Removes the borders from the topbar",
          action: {
            type: "switch",
            onChange: (evt) => {
              this.settingsManager.setModule("css-topbar-borders", evt.target.checked);
              this.changeModuleFn("css-topbar-borders");
            },
          },
        },
      ],
    });
  }

  /**
   * Update theme options in the settings panel (for dynamic updates)
   */
  public updateThemeOptions(): void {
    // This method would be used to refresh the theme dropdown if themes are added dynamically
    // For now, theme options are set at panel creation time
    console.log("Theme options updated with available themes:", this.getAvailableThemes());
  }

  /**
   * Get current settings (delegate to SettingsManager)
   */
  public getCurrentSettings(): Settings {
    return this.settingsManager.getAllSettings();
  }

  /**
   * Get current modules (delegate to SettingsManager)
   */
  public getCurrentModules(): ModulesConfig {
    return this.settingsManager.getAllModules();
  }

  /**
   * Factory method to create UIManager with necessary dependencies
   */
  public static create(
    settingsManager: SettingsManager,
    cssManager: CSSManager
  ): UIManager {
    const extensionAPI = settingsManager.getExtensionAPI();

    // Create handlers that delegate to the managers
    const handlers = {
      changeSettings: (settingKey: string) => {
        if (settingKey === "css-theme") {
          cssManager.changeTheme();
        } else if (settingKey.startsWith("css-") && settingsManager.getModule(settingKey.replace("css-", "") as any)) {
          cssManager.changeModule(settingKey.replace("css-", ""));
        } else {
          cssManager.changeTheme(); // Refresh theme with new settings
        }
      },
      changeModule: (moduleKey: string) => cssManager.changeModule(moduleKey),
      setToggleIcon: () => cssManager.setToggleIcon(),
      changeFontFamily: () => cssManager.changeTheme(),
      changeFontSize: () => cssManager.changeTheme(),
      changeLineSpacing: () => cssManager.changeTheme(),
      changeMobileFontSize: () => cssManager.changeTheme(),
      changeHeadingFontFamily: () => cssManager.changeTheme(),
      changeHeadingFontSize: () => cssManager.changeTheme(),
      changeHeadingFontColor: () => cssManager.changeTheme(),
      changeHeadingSpacing: () => cssManager.changeTheme(),
      changeCodeFontFamily: () => cssManager.changeTheme(),
      changeCodeFontSize: () => cssManager.changeTheme(),
      changePageLink: () => cssManager.changeTheme(),
      changeExternalLink: () => cssManager.changeTheme(),
      changeReferenceLink: () => cssManager.changeTheme(),
      changeBlockLink: () => cssManager.changeTheme(),
      changeTag: () => cssManager.changeTheme(),
      changeDate: () => cssManager.changeTheme(),
      changeDateIcon: () => cssManager.changeTheme(),
    };

    return new UIManager(settingsManager, cssManager, extensionAPI, handlers);
  }
}