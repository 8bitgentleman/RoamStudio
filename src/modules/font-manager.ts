import { SettingsManager } from '../core/settings-manager';

/**
 * Font Manager Class
 *
 * Centralizes all font-related functionality extracted from build.ts
 * Handles font family, size, spacing, and styling for various elements
 */
export class FontManager {
  private settingsManager: SettingsManager;

  constructor(settingsManager: SettingsManager) {
    this.settingsManager = settingsManager;
  }

  /**
   * Change the main font family
   * Extracted from changeFontFamily() in build.ts line 313
   */
  public changeFontFamily(): void {
    console.log("Switching font family");
    if (document.getElementById("roamstudio-css-font-family")) {
      document.getElementById("roamstudio-css-font-family").remove();
    }

    const settings = this.settingsManager.getAllSettings();
    if (settings["css-font-family"] != "Theme Default") {
      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-font-family";
      if (settings["css-font-family"] == "System Font Stack") {
        style.textContent = `:root {--ff-main: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";--ff-main__tags: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";--ff-main__pomodoro: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";--ff-main__quote: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";--ff-log-page__h1: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";}`;
      } else {
        style.textContent = `:root {--ff-main: ${settings["css-font-family"]},sans-serif;--ff-main__zoom-item: ${settings["css-font-family"]},sans-serif;--ff-main__tags: ${settings["css-font-family"]},sans-serif;--ff-main__pomodoro: ${settings["css-font-family"]},sans-serif;--ff-main__quote: ${settings["css-font-family"]},sans-serif;--ff-log-page__h1: ${settings["css-font-family"]},sans-serif;--ff-reference__linked-title: ${settings["css-font-family"]},sans-serif;--ff-reference__linked-title-closed: ${settings["css-font-family"]},sans-serif;--ff-reference__page-title: ${settings["css-font-family"]},sans-serif;--ff-reference__unlinked-title: ${settings["css-font-family"]},sans-serif;--ff-reference__unlinked-title-closed: ${settings["css-font-family"]},sans-serif;--ff-reference__zoom-item: ${settings["css-font-family"]},sans-serif;--ff-reference: ${settings["css-font-family"]},sans-serif;}`;
      }
      head.appendChild(style);
    }
  }

  /**
   * Change the base font size
   * Extracted from changeFontSize() in build.ts line 332
   */
  public changeFontSize(): void {
    let fontSize: number;

    const settings = this.settingsManager.getAllSettings();
    console.log("Switching base font size: " + settings["css-font-size"]);
    if (document.getElementById("roamstudio-css-font-size")) {
      document.getElementById("roamstudio-css-font-size").remove();
    }

    switch (settings["css-font-size"]) {
      case "extra small":
        fontSize = 13;
        break;
      case "small":
        fontSize = 14;
        break;
      case "medium":
        fontSize = 15;
        break;
      case "large":
        fontSize = 16;
        break;
      case "extra large":
        fontSize = 17;
        break;
    }

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");
    style.id = "roamstudio-css-font-size";
    style.textContent =
        ":root {" + "--fs-app__html: " + fontSize + "px!important;};";
    head.appendChild(style);
  }

  /**
   * Change the line spacing
   * Extracted from changeLineSpacing() in build.ts line 366
   */
  public changeLineSpacing(): void {
    let spacing: string;

    const settings = this.settingsManager.getAllSettings();
    console.log("Changing line spacing: " + settings["css-line-spacing"]);
    if (document.getElementById("roamstudio-css-line-spacing")) {
      document.getElementById("roamstudio-css-line-spacing").remove();
    }

    switch (settings["css-line-spacing"]) {
      case "small":
        spacing =
            ".roam-block, .rm-block__input {line-height: calc(var(--fs-main) + 6px); min-height: calc(var(--fs-main) + 12px); padding-top: 5px;};" +
            ".rm-level1, .rm-heading-level-1 > .rm-block__self .rm-block__input, .rm-heading-level-1 > .rm-block__self > .controls, .rm-heading-level-1 > .rm-block__self > .rm-block__controls {line-height: calc(var(--fs-main__level1) + 6px);}" +
            ".rm-level2, .rm-heading-level-2 > .rm-block__self .rm-block__input, .rm-heading-level-2 > .rm-block__self > .controls, .rm-heading-level-2 > .rm-block__self > .rm-block__controls {line-height: calc(var(--fs-main__level2) + 6px);}" +
            ".rm-level3, .rm-heading-level-3 > .rm-block__self .rm-block__input, .rm-heading-level-3 > .rm-block__self > .controls, .rm-heading-level-3 > .rm-block__self > .rm-block__controls {line-height: calc(var(--fs-main__level3) + 6px);}";
        break;
      case "medium":
        spacing =
            ".roam-block, .rm-block__input {line-height: calc(var(--fs-main) + 8px); min-height: calc(var(--fs-main) + 16px); padding-top: 4px;};" +
            ".rm-level1, .rm-heading-level-1 > .rm-block__self .rm-block__input, .rm-heading-level-1 > .rm-block__self > .controls, .rm-heading-level-1 > .rm-block__self > .rm-block__controls {line-height: calc(var(--fs-main__level1) + 8px);}" +
            ".rm-level2, .rm-heading-level-2 > .rm-block__self .rm-block__input, .rm-heading-level-2 > .rm-block__self > .controls, .rm-heading-level-2 > .rm-block__self > .rm-block__controls {line-height: calc(var(--fs-main__level2) + 8px);}" +
            ".rm-level3, .rm-heading-level-3 > .rm-block__self .rm-block__input, .rm-heading-level-3 > .rm-block__self > .controls, .rm-heading-level-3 > .rm-block__self > .rm-block__controls {line-height: calc(var(--fs-main__level3) + 8px);}";
        break;
      case "large":
        spacing =
            ".roam-block, .rm-block__input {line-height: calc(var(--fs-main) + 10px); min-height: calc(var(--fs-main) + 20px); padding-top: 3px;};" +
            ".rm-level1, .rm-heading-level-1 > .rm-block__self .rm-block__input, .rm-heading-level-1 > .rm-block__self > .controls, .rm-heading-level-1 > .rm-block__self > .rm-block__controls {line-height: calc(var(--fs-main__level1) + 10px);}" +
            ".rm-level2, .rm-heading-level-2 > .rm-block__self .rm-block__input, .rm-heading-level-2 > .rm-block__self > .controls, .rm-heading-level-2 > .rm-block__self > .rm-block__controls {line-height: calc(var(--fs-main__level2) + 10px);}" +
            ".rm-level3, .rm-heading-level-3 > .rm-block__self .rm-block__input, .rm-heading-level-3 > .rm-block__self > .controls, .rm-heading-level-3 > .rm-block__self > .rm-block__controls {line-height: calc(var(--fs-main__level3) + 10px);}";
        break;
    }

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");
    style.id = "roamstudio-css-line-spacing";
    style.textContent = spacing;
    head.appendChild(style);
  }

  /**
   * Change the mobile font size
   * Extracted from changeMobileFontSize() in build.ts line 405
   */
  public changeMobileFontSize(): void {
    let fontSize: number;

    const settings = this.settingsManager.getAllSettings();
    console.log(
        "Switching mobile font size: " + settings["css-mobile-font-size"]
    );
    if (document.getElementById("roamstudio-css-mobile-font-size")) {
      document.getElementById("roamstudio-css-mobile-font-size").remove();
    }

    switch (settings["css-mobile-font-size"]) {
      case "extra small":
        fontSize = 13;
        break;
      case "small":
        fontSize = 14;
        break;
      case "medium":
        fontSize = 15;
        break;
      case "large":
        fontSize = 16;
        break;
      case "extra large":
        fontSize = 17;
        break;
    }

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");
    style.id = "roamstudio-css-mobile-font-size";
    style.textContent = `@media screen and (max-width: 600px) { :root {--fs-app__html: ${fontSize}px!important;};}`;
    head.appendChild(style);
  }

  /**
   * Change the heading font family
   * Extracted from changeHeadingFontFamily() in build.ts line 440
   */
  public changeHeadingFontFamily(): void {
    console.log("Switching heading font family");
    if (document.getElementById("roamstudio-css-heading-font-family")) {
      document.getElementById("roamstudio-css-heading-font-family").remove();
    }

    const settings = this.settingsManager.getAllSettings();
    if (settings["css-heading-font-family"] != "Theme Default") {
      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-heading-font-family";
      if (settings["css-heading-font-family"] == "System Font Stack") {
        style.textContent = `:root {--ff-main__page-title: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";--ff-main__level1: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";--ff-main__level2: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";--ff-main__level3: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";--ff-right-sidebar__h1: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";}`;
      } else {
        style.textContent = `:root {--ff-main__page-title: ${settings["css-heading-font-family"]},sans-serif;--ff-main__level1: ${settings["css-heading-font-family"]},sans-serif;--ff-main__level2: ${settings["css-heading-font-family"]},sans-serif;--ff-main__level3: ${settings["css-heading-font-family"]},sans-serif;--ff-right-sidebar__h1: ${settings["css-heading-font-family"]},sans-serif;}`;
      }
      head.appendChild(style);
    }
  }

  /**
   * Change the heading font size for a specific heading level
   * Extracted from changeHeadingFontSize(heading: String) in build.ts line 459
   */
  public changeHeadingFontSize(heading: string): void {
    let fontSize: number;

    const settings = this.settingsManager.getAllSettings();
    console.log(
        "Switching base font size: " + settings["css-heading-" + heading + "-size"]
    );
    if (document.getElementById("roamstudio-css-heading-" + heading + "-size")) {
      document
          .getElementById("roamstudio-css-heading-" + heading + "-size")
          .remove();
    }

    if (settings["css-heading-" + heading + "-size"] != "Theme Default") {
      switch (settings["css-heading-" + heading + "-size"]) {
        case "Text":
          fontSize = 1;
          break;
        case "extra small":
          fontSize = 1.2;
          break;
        case "small":
          fontSize = 1.4;
          break;
        case "medium":
          fontSize = 1.8;
          break;
        case "large":
          fontSize = 2.4;
          break;
        case "extra large":
          fontSize = 3.2;
          break;
      }

      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-heading-" + heading + "-size";
      style.textContent =
          ":root {" + "--fs-main__" + heading + ": " + fontSize + "rem;};";
      head.appendChild(style);
    }
  }

  /**
   * Change the heading spacing
   * Extracted from changeHeadingSpacing() in build.ts line 574
   */
  public changeHeadingSpacing(): void {
    let spacing: string;

    const settings = this.settingsManager.getAllSettings();
    console.log("Changing heading spacing: " + settings["css-heading-spacing"]);
    if (document.getElementById("roamstudio-css-heading-spacing")) {
      document.getElementById("roamstudio-css-heading-spacing").remove();
    }

    if (settings["css-heading-spacing"] != "Theme Default") {
      switch (settings["css-heading-spacing"]) {
        case "small":
          spacing =
              ".rm-level1, .rm-heading-level-1 > .rm-block__self .rm-block__input, .rm-heading-level-1 > .rm-block__self > .controls, .rm-heading-level-1 > .rm-block__self > .rm-block__controls {margin-top: 0rem;margin-bottom: 0rem;}" +
              ".rm-level2, .rm-heading-level-2 > .rm-block__self .rm-block__input, .rm-heading-level-2 > .rm-block__self > .controls, .rm-heading-level-2 > .rm-block__self > .rm-block__controls {margin-top: 0rem;margin-bottom: 0rem;}" +
              ".rm-level3, .rm-heading-level-3 > .rm-block__self .rm-block__input, .rm-heading-level-3 > .rm-block__self > .controls, .rm-heading-level-3 > .rm-block__self > .rm-block__controls {margin-top: 0rem;margin-bottom: 0rem;}";
          break;
        case "medium":
          spacing =
              ".rm-level1, .rm-heading-level-1 > .rm-block__self .rm-block__input, .rm-heading-level-1 > .rm-block__self > .controls, .rm-heading-level-1 > .rm-block__self > .rm-block__controls {margin-top: 1rem;margin-bottom: 0.5rem;}" +
              ".rm-level2, .rm-heading-level-2 > .rm-block__self .rm-block__input, .rm-heading-level-2 > .rm-block__self > .controls, .rm-heading-level-2 > .rm-block__self > .rm-block__controls {margin-top: 0.5rem;margin-bottom: 0.5rem;}" +
              ".rm-level3, .rm-heading-level-3 > .rm-block__self .rm-block__input, .rm-heading-level-3 > .rm-block__self > .controls, .rm-heading-level-3 > .rm-block__self > .rm-block__controls {margin-top: 0.5rem;margin-bottom: 0.5rem;}";
          break;
        case "large":
          spacing =
              ".rm-level1, .rm-heading-level-1 > .rm-block__self .rm-block__input, .rm-heading-level-1 > .rm-block__self > .controls, .rm-heading-level-1 > .rm-block__self > .rm-block__controls {margin-top: 2rem;margin-bottom: 1rem;}" +
              ".rm-level2, .rm-heading-level-2 > .rm-block__self .rm-block__input, .rm-heading-level-2 > .rm-block__self > .controls, .rm-heading-level-2 > .rm-block__self > .rm-block__controls {margin-top: 1rem;margin-bottom: 1rem;}" +
              ".rm-level3, .rm-heading-level-3 > .rm-block__self .rm-block__input, .rm-heading-level-3 > .rm-block__self > .controls, .rm-heading-level-3 > .rm-block__self > .rm-block__controls {margin-top: 1rem;margin-bottom: 1rem;}";
          break;
      }

      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-heading-spacing";
      style.textContent = spacing;
      head.appendChild(style);
    }
  }

  /**
   * Change the code font family
   * Extracted from changeCodeFontFamily() in build.ts line 612
   */
  public changeCodeFontFamily(): void {
    console.log("Switching code font family");
    if (document.getElementById("roamstudio-css-code-font-family")) {
      document.getElementById("roamstudio-css-code-font-family").remove();
    }

    const settings = this.settingsManager.getAllSettings();
    if (settings["css-code-font-family"] != "Theme Default") {
      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-code-font-family";
      if (settings["css-code-font-family"] == "System Font Stack") {
        style.textContent = `:root {--ff-codeblock__code: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace;--ff-codeblock__gutter: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace;--ff-help__component-notation: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace;--ff-main__inline-code: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace;--ff-settings__hotkeys: Menlo, Consolas, Monaco, Liberation Mono, Lucida Console, monospace;}`;
      } else {
        style.textContent = `:root {--ff-codeblock__code: ${settings["css-code-font-family"]},monospace;--ff-codeblock__gutter: ${settings["css-code-font-family"]},monospace;--ff-help__component-notation: ${settings["css-code-font-family"]},monospace;--ff-main__inline-code: ${settings["css-code-font-family"]},monospace;--ff-settings__hotkeys: ${settings["css-code-font-family"]},monospace;}`;
      }
      head.appendChild(style);
    }
  }

  /**
   * Change the code font size
   * Extracted from changeCodeFontSize() in build.ts line 680
   */
  public changeCodeFontSize(): void {
    let fontSize: number;

    const settings = this.settingsManager.getAllSettings();
    console.log("Switching code font size: " + settings["css-code-font-size"]);
    if (document.getElementById("roamstudio-css-code-font-size")) {
      document.getElementById("roamstudio-css-code-font-size").remove();
    }

    switch (settings["css-code-font-size"]) {
      case "extra small":
        fontSize = 13;
        break;
      case "small":
        fontSize = 14;
        break;
      case "medium":
        fontSize = 15;
        break;
      case "large":
        fontSize = 16;
        break;
      case "extra large":
        fontSize = 17;
        break;
    }

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");
    style.id = "roamstudio-css-code-font-size";
    style.textContent =
        ":root {" +
        "--fs-codeblock__code: " +
        fontSize +
        "px!important;" +
        "--fs-codeblock__gutter: " +
        fontSize +
        "px;};";
    head.appendChild(style);
  }
}