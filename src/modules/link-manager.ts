import { SettingsManager } from '../core/settings-manager';

/**
 * LinkManager handles all link-related styling functions extracted from build.ts
 * Manages page links, external links, reference links, and block links
 */
export class LinkManager {
  private settingsManager: SettingsManager;

  constructor(settingsManager: SettingsManager) {
    this.settingsManager = settingsManager;
  }

  /**
   * Helper function to compile color values - extracted from build.ts line 631
   */
  private compileColor(color: string, lightness: number, invert: boolean): string {
    let compiledColor: string;
    let lightnessStr: string;

    console.log("Compiling color: " + color + " " + lightness + " " + invert);

    if (color == "transparent") {
      compiledColor = "transparent";
    }
    else if (color == "black") {
      if (invert) {
        compiledColor = "white";
      } else {
        compiledColor = "black";
      }
    }
    else if (color == "white") {
      if (invert) {
        compiledColor = "black";
      } else {
        compiledColor = "white";
      }
    }
    else {
      if (invert) {
        lightnessStr = (1000-lightness).toString();
      } else {
        lightnessStr = lightness.toString();
      }
      compiledColor = "var(--cl-" + color + "-" + lightnessStr + ")";
    }
    return compiledColor;
  }

  /**
   * Helper function to compile border values - extracted from build.ts line 665
   */
  private compileBorder(style: string, color: string, lightness: number, invert: boolean): string {
    let compiledBorder: string;

    console.log("Compiling border: " + style + " " + color + " " + lightness + " " + invert);

    if (style == "none") {
      compiledBorder = "none";
    }
    else  {
      compiledBorder = style + ' ' + this.compileColor(color, lightness, invert);
    }

    return compiledBorder;
  }

  /**
   * Change page link styling - extracted from build.ts line 720
   */
  changePageLink(): void {
    const settings = this.settingsManager.getAllSettings();
    let pageLinkColor: string;
    let pageLinkColorLightness: number;
    let pageLinkColorLightnessDark: number;
    let pageLinkBorderStyle: string;
    let pageLinkBorderLightness: number;
    let pageLinkBorderLightnessDark: number;

    console.log("Switching page link color: " + settings["css-page-link-color"]);

    if (document.getElementById("roamstudio-css-page-link-color")) {
      document.getElementById("roamstudio-css-page-link-color").remove();
    }

    switch (settings["css-theme"]) {
      case "Quattro":
        pageLinkColor = "neutral";
        pageLinkColorLightness = 900;
        pageLinkColorLightnessDark = 700;     // remember to invert this
        pageLinkBorderStyle = "1px solid ";
        pageLinkBorderLightness = 400;
        pageLinkBorderLightnessDark = 500;
        break;

      case "Craft":
        pageLinkColor = "gray";
        pageLinkColorLightness = 900;
        pageLinkBorderStyle = "3px solid ";
        pageLinkBorderLightness = 300;
        pageLinkBorderLightnessDark = 700;
        break;

      case "Things":
        pageLinkColor = "accent";
        pageLinkColorLightness = 500;
        pageLinkBorderStyle = "0px solid ";
        pageLinkBorderLightness = 900;
        pageLinkBorderLightnessDark = 100;
        break;
    }

    if (settings["css-page-link-color"] != "Theme Default") {
      pageLinkColor = settings["css-page-link-color"];
    }

    switch (settings["css-page-link-color-lightness"]) {
      case "lightest":
        pageLinkColorLightness = 100;
        break;
      case "lighter":
        pageLinkColorLightness = 200;
        break;
      case "light":
        pageLinkColorLightness = 300;
        break;
      case "medium":
        pageLinkColorLightness = 500;
        break;
      case "dark":
        pageLinkColorLightness = 600;
        break;
      case "darker":
        pageLinkColorLightness = 800;
        break;
      case "darkest":
        pageLinkColorLightness = 900;
        break;
    }

    switch (settings["css-page-link-border-lightness"]) {
      case "lightest":
        pageLinkBorderLightness = 100;
        break;
      case "lighter":
        pageLinkBorderLightness = 200;
        break;
      case "light":
        pageLinkBorderLightness = 300;
        break;
      case "medium":
        pageLinkBorderLightness = 500;
        break;
      case "dark":
        pageLinkBorderLightness = 600;
        break;
      case "darker":
        pageLinkBorderLightness = 800;
        break;
      case "darkest":
        pageLinkBorderLightness = 900;
        break;
    }

    if (settings["css-page-link-style"] != "Theme Default") {
      switch (settings["css-page-link-style"]) {
        case "No underline":
          pageLinkBorderStyle = "0px solid ";
          break;
        case "Dotted underline":
          pageLinkBorderStyle = "1px dotted ";
          break;
        case "Thin underline":
          pageLinkBorderStyle = "1px solid ";
          break;
        case "Medium underline":
          pageLinkBorderStyle = "2px solid ";
          break;
        case "Fat underline":
          pageLinkBorderStyle = "3px solid ";
          break;
      }
    }

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");

    style.id = "roamstudio-css-page-link-color";
    switch (settings["css-appearance"]) {
      case "Auto":
        style.textContent =
            `:root {--fw-main__page-link: ${settings["css-page-link-weight"]};--bb-main__page-link: ${this.compileBorder(pageLinkBorderStyle, pageLinkColor, pageLinkBorderLightness, false)};--bb-main__page-link--hover: ${this.compileBorder(pageLinkBorderStyle, pageLinkColor, pageLinkBorderLightness, false)};--co-main__page-link: ${this.compileColor(pageLinkColor, pageLinkColorLightness, false)};--co-main__page-link--hover: ${this.compileColor(pageLinkColor, pageLinkColorLightness, false)};}` +
            `@media (prefers-color-scheme: dark) {:root {--fw-main__page-link: ${settings["css-page-link-weight"]};--bb-main__page-link: ${this.compileBorder(pageLinkBorderStyle, pageLinkColor, pageLinkBorderLightnessDark, true)};--bb-main__page-link: ${this.compileBorder(pageLinkBorderStyle, pageLinkColor, pageLinkBorderLightnessDark, true)};--co-main__page-link: ${this.compileColor(pageLinkColor, pageLinkColorLightnessDark, true)};--co-main__page-link--hover: ${this.compileColor(pageLinkColor, pageLinkColorLightnessDark, true)};}}`;
        break;
      case "Dark":
        style.textContent = `:root {--fw-main__page-link: ${settings["css-page-link-weight"]};--bb-main__page-link: ${this.compileBorder(pageLinkBorderStyle, pageLinkColor, pageLinkBorderLightnessDark, true)};--bb-main__page-link: ${this.compileBorder(pageLinkBorderStyle, pageLinkColor, pageLinkBorderLightnessDark, true)};--co-main__page-link: ${this.compileColor(pageLinkColor, pageLinkColorLightnessDark, true)};--co-main__page-link--hover: ${this.compileColor(pageLinkColor, pageLinkColorLightnessDark, true)};}`;
        break;
      case "Light":
        style.textContent = `:root {--fw-main__page-link: ${settings["css-page-link-weight"]};--bb-main__page-link: ${this.compileBorder(pageLinkBorderStyle, pageLinkColor, pageLinkBorderLightness, false)};--bb-main__page-link--hover: ${this.compileBorder(pageLinkBorderStyle, pageLinkColor, pageLinkBorderLightness, false)};--co-main__page-link: ${this.compileColor(pageLinkColor, pageLinkColorLightness, false)};--co-main__page-link--hover: ${this.compileColor(pageLinkColor, pageLinkColorLightness, false)};}`;
        break;
    }
    head.appendChild(style);
  }

  /**
   * Change external link styling - extracted from build.ts line 853
   */
  changeExternalLink(): void {
    const settings = this.settingsManager.getAllSettings();
    let externalLinkColor: string;
    let externalLinkColorLightness: number;
    let externalLinkColorLightnessDark: number;
    let externalLinkBorderStyle: string;
    let externalLinkBorderLightness: number;
    let externalLinkBorderLightnessDark: number;

    console.log("Switching page link color:" + settings["css-external-link-color"]);
    if (document.getElementById("roamstudio-css-external-link-color")) {
      document.getElementById("roamstudio-css-external-link-color").remove();
    }

    switch (settings["css-theme"]) {
      case "Quattro":
        externalLinkColor = "neutral";
        externalLinkColorLightness = 900;
        externalLinkColorLightnessDark = 700;
        externalLinkBorderStyle = "1px solid ";
        externalLinkBorderLightness = 400;
        externalLinkBorderLightnessDark = 500;
        break;

      case "Craft":
        externalLinkColor = "accent";
        externalLinkColorLightness = 900;
        externalLinkBorderStyle = "3px solid ";
        externalLinkBorderLightness = 300;
        externalLinkBorderLightnessDark = 700;
        break;

      case "Things":
        externalLinkColor = "gray";
        externalLinkColorLightness = 700;
        externalLinkBorderStyle = "0px solid ";
        externalLinkBorderLightness = 900;
        externalLinkBorderLightnessDark = 100;
        break;
    }

    if (settings["css-external-link-color"] != "Theme Default") {
      externalLinkColor = settings["css-external-link-color"];
    }

    switch (settings["css-external-link-color-lightness"]) {
      case "lightest":
        externalLinkColorLightness = 100;
        break;
      case "lighter":
        externalLinkColorLightness = 200;
        break;
      case "light":
        externalLinkColorLightness = 300;
        break;
      case "medium":
        externalLinkColorLightness = 500;
        break;
      case "dark":
        externalLinkColorLightness = 600;
        break;
      case "darker":
        externalLinkColorLightness = 800;
        break;
      case "darkest":
        externalLinkColorLightness = 900;
        break;
    }

    switch (settings["css-external-link-border-lightness"]) {
      case "lightest":
        externalLinkBorderLightness = 100;
        break;
      case "lighter":
        externalLinkBorderLightness = 200;
        break;
      case "light":
        externalLinkBorderLightness = 300;
        break;
      case "medium":
        externalLinkBorderLightness = 500;
        break;
      case "dark":
        externalLinkBorderLightness = 600;
        break;
      case "darker":
        externalLinkBorderLightness = 800;
        break;
      case "darkest":
        externalLinkBorderLightness = 900;
        break;
    }

    if (settings["css-external-link-style"] != "Theme Default") {
      switch (settings["css-external-link-style"]) {
        case "No underline":
          externalLinkBorderStyle = "0px solid ";
          break;
        case "Dotted underline":
          externalLinkBorderStyle = "1px dotted ";
          break;
        case "Thin underline":
          externalLinkBorderStyle = "1px solid ";
          break;
        case "Medium underline":
          externalLinkBorderStyle = "2px solid ";
          break;
        case "Fat underline":
          externalLinkBorderStyle = "3px solid ";
          break;
      }
    }

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");

    style.id = "roamstudio-css-external-link-color";
    switch (settings["css-appearance"]) {
      case "Auto":
        style.textContent =
            `:root {--fw-main__a: ${settings["css-external-link-weight"]};--fw-main__alias: ${settings["css-external-link-weight"]};--bb-main__a: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightness, false)};--bb-main__alias: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightness, false)};--bb-main__a--hover: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightness, false)};--bb-main__alias--hover: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightness, false)};--co-main__a: ${this.compileColor(externalLinkColor, externalLinkColorLightness, false)};--co-main__alias: ${this.compileColor(externalLinkColor, externalLinkColorLightness, false)};--co-main__external-link--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightness, false)};--co-main__a--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightness, false)};--co-main__alias--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightness, false)};}` +
            `@media (prefers-color-scheme: dark) {:root {--fw-main__a: ${settings["css-external-link-weight"]};--fw-main__alias: ${settings["css-external-link-weight"]};--bb-main__a: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightnessDark, true)};--bb-main__alias: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightnessDark, true)};--bb-main__a--hover: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightnessDark, true)};--bb-main__alias--hover: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightnessDark, true)};--co-main__a: ${this.compileColor(externalLinkColor, externalLinkColorLightnessDark, true)};--co-main__alias: ${this.compileColor(externalLinkColor, externalLinkColorLightnessDark, true)};--co-main__external-link--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightnessDark, true)};--co-main__a--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightnessDark, true)};--co-main__alias--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightnessDark, true)};}}`;
        break;
      case "Dark":
        style.textContent = `:root {--fw-main__a: ${settings["css-external-link-weight"]};--fw-main__alias: ${settings["css-external-link-weight"]};--bb-main__a: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightnessDark, true)};--bb-main__alias: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightnessDark, true)};--bb-main__a--hover: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightnessDark, true)};--bb-main__alias--hover: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightnessDark, true)};--co-main__a: ${this.compileColor(externalLinkColor, externalLinkColorLightnessDark, true)};--co-main__alias: ${this.compileColor(externalLinkColor, externalLinkColorLightnessDark, true)};--co-main__external-link--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightnessDark, true)};--co-main__a--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightnessDark, true)};--co-main__alias--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightnessDark, true)};}`;
        break;
      case "Light":
        style.textContent = `:root {--fw-main__a: ${settings["css-external-link-weight"]};--fw-main__alias: ${settings["css-external-link-weight"]};--bb-main__a: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightness, false)};--bb-main__alias: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightness, false)};--bb-main__a--hover: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightness, false)};--bb-main__alias--hover: ${this.compileBorder(externalLinkBorderStyle, externalLinkColor, externalLinkBorderLightness, false)};--co-main__a: ${this.compileColor(externalLinkColor, externalLinkColorLightness, false)};--co-main__alias: ${this.compileColor(externalLinkColor, externalLinkColorLightness, false)};--co-main__external-link--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightness, false)};--co-main__a--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightness, false)};--co-main__alias--hover: ${this.compileColor(externalLinkColor, externalLinkColorLightness, false)};}` ;
        break;
    }
    head.appendChild(style);
  }

  /**
   * Change reference link styling - extracted from build.ts line 985
   */
  changeReferenceLink(): void {
    const settings = this.settingsManager.getAllSettings();
    let referenceLinkColor: string;
    let referenceLinkColorLightness: number;
    let referenceLinkColorLightnessDark: number;
    let referenceLinkBorderStyle: string;
    let referenceLinkBorderLightness: number;
    let referenceLinkBorderLightnessDark: number;

    console.log("Switching reference link color:" + settings["css-reference-link-color"]);
    if (document.getElementById("roamstudio-css-reference-link-color")) {
      document.getElementById("roamstudio-css-reference-link-color").remove();
    }

    switch (settings["css-theme"]) {
      case "Quattro":
        referenceLinkColor = "gray";
        referenceLinkColorLightness = 900;
        referenceLinkColorLightnessDark = 700;
        referenceLinkBorderStyle = "1px solid ";
        referenceLinkBorderLightness = 400;
        referenceLinkBorderLightnessDark = 500;
        break;

      case "Craft":
        referenceLinkColor = "accent";
        referenceLinkColorLightness = 900;
        referenceLinkBorderStyle = "3px solid ";
        referenceLinkBorderLightness = 300;
        referenceLinkBorderLightnessDark = 700;
        break;

      case "Things":
        referenceLinkColor = "gray";
        referenceLinkColorLightness = 700;
        referenceLinkBorderStyle = "0px solid ";
        referenceLinkBorderLightness = 900;
        referenceLinkBorderLightnessDark = 100;
        break;
    }

    if (settings["css-reference-link-color"] != "Theme Default") {
      referenceLinkColor = settings["css-reference-link-color"];
    }

    switch (settings["css-reference-link-color-lightness"]) {
      case "lightest":
        referenceLinkColorLightness = 100;
        break;
      case "lighter":
        referenceLinkColorLightness = 200;
        break;
      case "light":
        referenceLinkColorLightness = 300;
        break;
      case "medium":
        referenceLinkColorLightness = 500;
        break;
      case "dark":
        referenceLinkColorLightness = 600;
        break;
      case "darker":
        referenceLinkColorLightness = 800;
        break;
      case "darkest":
        referenceLinkColorLightness = 900;
        break;
    }

    switch (settings["css-reference-link-border-lightness"]) {
      case "lightest":
        referenceLinkBorderLightness = 100;
        break;
      case "lighter":
        referenceLinkBorderLightness = 200;
        break;
      case "light":
        referenceLinkBorderLightness = 300;
        break;
      case "medium":
        referenceLinkBorderLightness = 500;
        break;
      case "dark":
        referenceLinkBorderLightness = 600;
        break;
      case "darker":
        referenceLinkBorderLightness = 800;
        break;
      case "darkest":
        referenceLinkBorderLightness = 900;
        break;
    }

    if (settings["css-reference-link-style"] != "Theme Default") {
      switch (settings["css-reference-link-style"]) {
        case "No underline":
          referenceLinkBorderStyle = "0px solid ";
          break;
        case "Dotted underline":
          referenceLinkBorderStyle = "1px dotted ";
          break;
        case "Thin underline":
          referenceLinkBorderStyle = "1px solid ";
          break;
        case "Medium underline":
          referenceLinkBorderStyle = "2px solid ";
          break;
        case "Fat underline":
          referenceLinkBorderStyle = "3px solid ";
          break;
      }
    }

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");

    style.id = "roamstudio-css-reference-link-color";

    switch (settings["css-appearance"]) {
      case "Auto":
        style.textContent = `:root {--fw-reference__page-title: ${settings["css-reference-link-weight"]};--bb-reference__page-title: ${this.compileBorder(referenceLinkBorderStyle, referenceLinkColor, referenceLinkBorderLightness, false)};--bb-reference__page-title--hover: ${this.compileBorder(referenceLinkBorderStyle, referenceLinkColor, referenceLinkBorderLightness, false)};--co-reference__page-title: ${this.compileColor(referenceLinkColor, referenceLinkColorLightness, false)};--co-reference__page-title--hover: ${this.compileColor(referenceLinkColor, referenceLinkColorLightness, false)};}` +
            `@media (prefers-color-scheme: dark) {:root {--fw-reference__page-title: ${settings["css-reference-link-weight"]};--bb-reference__page-title: ${this.compileBorder(referenceLinkBorderStyle, referenceLinkColor, referenceLinkBorderLightnessDark, true)};--bb-reference__page-title--hover: ${this.compileBorder(referenceLinkBorderStyle, referenceLinkColor, referenceLinkBorderLightnessDark, true)};--co-reference__page-title: ${this.compileColor(referenceLinkColor, referenceLinkColorLightnessDark, true)};--co-reference__page-title--hover: ${this.compileColor(referenceLinkColor, referenceLinkColorLightnessDark, true)};}}`;
        break;
      case "Dark":
        style.textContent = `:root {--fw-reference__page-title: ${settings["css-reference-link-weight"]};--bb-reference__page-title: ${this.compileBorder(referenceLinkBorderStyle, referenceLinkColor, referenceLinkBorderLightnessDark, true)};--bb-reference__page-title--hover: ${this.compileBorder(referenceLinkBorderStyle, referenceLinkColor, referenceLinkBorderLightnessDark, true)};--co-reference__page-title: ${this.compileColor(referenceLinkColor, referenceLinkColorLightnessDark, true)};--co-reference__page-title--hover: ${this.compileColor(referenceLinkColor, referenceLinkColorLightnessDark, true)};}`;
        break;
      case "Light":
        style.textContent = `:root {--fw-reference__page-title: ${settings["css-reference-link-weight"]};--bb-reference__page-title: ${this.compileBorder(referenceLinkBorderStyle, referenceLinkColor, referenceLinkBorderLightness, false)};--bb-reference__page-title--hover: ${this.compileBorder(referenceLinkBorderStyle, referenceLinkColor, referenceLinkBorderLightness, false)};--co-reference__page-title: ${this.compileColor(referenceLinkColor, referenceLinkColorLightness, false)};--co-reference__page-title--hover: ${this.compileColor(referenceLinkColor, referenceLinkColorLightness, false)};}`;
        break;
    }
    head.appendChild(style);
  }

  /**
   * Change block link styling - extracted from build.ts line 1117
   */
  changeBlockLink(): void {
    const settings = this.settingsManager.getAllSettings();
    let blockLinkColor: string;
    let blockLinkColorLightness: number;
    let blockLinkColorLightnessDark: number;
    let blockLinkBorderStyle: string;
    let blockLinkBorderLightness: number;
    let blockLinkBorderLightnessDark: number;

    console.log("Switching block link color:" + settings["css-block-link-color"]);
    if (document.getElementById("roamstudio-css-block-link-color")) {
      document.getElementById("roamstudio-css-block-link-color").remove();
    }

    switch (settings["css-theme"]) {
      case "Quattro":
        blockLinkColor = "neutral";
        blockLinkColorLightness = 900;
        blockLinkColorLightnessDark = 700;
        blockLinkBorderStyle = "1px dotted ";
        blockLinkBorderLightness = 400;
        blockLinkBorderLightnessDark = 500;
        break;

      case "Craft":
        blockLinkColor = "gray";
        blockLinkColorLightness = 900;
        blockLinkBorderStyle = "1px dotted ";
        blockLinkBorderLightness = 300;
        break;

      case "Things":
        blockLinkColor = "gray";
        blockLinkColorLightness = 900;
        blockLinkBorderStyle = "1px dotted ";
        blockLinkBorderLightness = 300;
        break;
    }

    if (settings["css-block-link-color"] != "Theme Default") {
      blockLinkColor = settings["css-block-link-color"];
    }

    switch (settings["css-block-link-color-lightness"]) {
      case "lightest":
        blockLinkColorLightness = 100;
        break;
      case "lighter":
        blockLinkColorLightness = 200;
        break;
      case "light":
        blockLinkColorLightness = 300;
        break;
      case "medium":
        blockLinkColorLightness = 500;
        break;
      case "dark":
        blockLinkColorLightness = 600;
        break;
      case "darker":
        blockLinkColorLightness = 800;
        break;
      case "darkest":
        blockLinkColorLightness = 900;
        break;
    }

    switch (settings["css-block-link-border-lightness"]) {
      case "lightest":
        blockLinkBorderLightness = 100;
        break;
      case "lighter":
        blockLinkBorderLightness = 200;
        break;
      case "light":
        blockLinkBorderLightness = 300;
        break;
      case "medium":
        blockLinkBorderLightness = 500;
        break;
      case "dark":
        blockLinkBorderLightness = 600;
        break;
      case "darker":
        blockLinkBorderLightness = 800;
        break;
      case "darkest":
        blockLinkBorderLightness = 900;
        break;
    }

    if (settings["css-block-link-style"] != "Theme Default") {
      switch (settings["css-block-link-style"]) {
        case "No underline":
          blockLinkBorderStyle = "0px solid ";
          break;
        case "Dotted underline":
          blockLinkBorderStyle = "1px dotted ";
          break;
        case "Thin underline":
          blockLinkBorderStyle = "1px solid ";
          break;
        case "Medium underline":
          blockLinkBorderStyle = "2px solid ";
          break;
        case "Fat underline":
          blockLinkBorderStyle = "3px solid ";
          break;
      }
    }

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");

    style.id = "roamstudio-css-block-link-color";

    switch (settings["css-appearance"]) {
      case "Auto":
        style.textContent = `:root {--fw-main__block-ref: ${settings["css-block-link-weight"]};--bb-main__block-ref: ${this.compileBorder(blockLinkBorderStyle, blockLinkColor, blockLinkBorderLightness, false)};--bb-main__block-ref--hover: ${this.compileBorder(blockLinkBorderStyle, blockLinkColor, blockLinkBorderLightness, false)};--co-main__block-ref: ${this.compileColor(blockLinkColor, blockLinkColorLightness, false)};--co-main__block-ref--hover: ${this.compileColor(blockLinkColor, blockLinkColorLightness, false)};}` +
            `@media (prefers-color-scheme: dark) {:root {--fw-main__block-ref: ${settings["css-block-link-weight"]};--bb-main__block-ref: ${this.compileBorder(blockLinkBorderStyle, blockLinkColor, blockLinkBorderLightnessDark, true)};--bb-main__block-ref--hover: ${this.compileBorder(blockLinkBorderStyle, blockLinkColor, blockLinkBorderLightnessDark, true)};--co-main__block-ref: ${this.compileColor(blockLinkColor, blockLinkColorLightnessDark, true)};--co-main__block-ref--hover: ${this.compileColor(blockLinkColor, blockLinkColorLightnessDark, true)};}}`;
        break;
      case "Dark":
        style.textContent = `:root {--fw-main__block-ref: ${settings["css-block-link-weight"]};--bb-main__block-ref: ${this.compileBorder(blockLinkBorderStyle, blockLinkColor, blockLinkBorderLightnessDark, true)};--bb-main__block-ref--hover: ${this.compileBorder(blockLinkBorderStyle, blockLinkColor, blockLinkBorderLightnessDark, true)};--co-main__block-ref: ${this.compileColor(blockLinkColor, blockLinkColorLightnessDark, true)};--co-main__block-ref--hover: ${this.compileColor(blockLinkColor, blockLinkColorLightnessDark, true)};}`;
        break;
      case "Light":
        style.textContent = `:root {--fw-main__block-ref: ${settings["css-block-link-weight"]};--bb-main__block-ref: ${this.compileBorder(blockLinkBorderStyle, blockLinkColor, blockLinkBorderLightness, false)};--bb-main__block-ref--hover: ${this.compileBorder(blockLinkBorderStyle, blockLinkColor, blockLinkBorderLightness, false)};--co-main__block-ref: ${this.compileColor(blockLinkColor, blockLinkColorLightness, false)};--co-main__block-ref--hover: ${this.compileColor(blockLinkColor, blockLinkColorLightness, false)};}`;
        break;
    }
    head.appendChild(style);
  }
}