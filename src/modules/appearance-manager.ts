import { SettingsManager } from '../core/settings-manager';

/**
 * AppearanceManager handles all appearance-related styling functions extracted from build.ts
 * Manages heading colors, tags, dates, and date icons
 */
export class AppearanceManager {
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
   * Change heading font color - extracted from build.ts line 502
   */
  changeHeadingFontColor(heading: string): void {
    const settings = this.settingsManager.getAllSettings();
    let headingColorLightness: number;
    let headingColorLightnessDark: number;

    console.log(
        "Switching heading link color: " +
        settings["css-heading-" + heading + "-color"]
    );

    if (document.getElementById("roamstudio-css-heading-" + heading + "-color")) {
      document
          .getElementById("roamstudio-css-heading-" + heading + "-color")
          .remove();
    }

    headingColorLightness = 600;

    switch (settings["css-heading-" + heading + "-color-lightness"]) {
      case "lightest":
        headingColorLightness = 100;
        break;
      case "lighter":
        headingColorLightness = 200;
        break;
      case "light":
        headingColorLightness = 300;
        break;
      case "medium":
        headingColorLightness = 500;
        break;
      case "dark":
        headingColorLightness = 600;
        break;
      case "darker":
        headingColorLightness = 800;
        break;
      case "darkest":
        headingColorLightness = 900;
        break;
    }

    headingColorLightnessDark = 1000 - headingColorLightness;

    if (settings["css-heading-" + heading + "-color"] != "Theme Default") {
      const head = document.getElementsByTagName("head")[0];
      const style = document.createElement("style");
      style.id = "roamstudio-css-heading-" + heading + "-color";
      switch (settings["css-appearance"]) {
        case "Auto":
          style.textContent =
              `:root {--co-main__${heading}: var(--cl-${
                  settings["css-heading-" + heading + "-color"]
              }-${headingColorLightness});}` +
              `@media(prefers-color-scheme: dark) {:root {--co-main__${heading}: var(--cl-${
                  settings["css-heading-" + heading + "-color"]
              }-${headingColorLightness});}}`;
          break;
        case "Light":
          style.textContent = `:root {--co-main__${heading}: var(--cl-${
              settings["css-heading-" + heading + "-color"]
          }-${headingColorLightness});}`;
          break;
        case "Dark":
          style.textContent = `:root {--co-main__${heading}: var(--cl-${
              settings["css-heading-" + heading + "-color"]
          }-${headingColorLightnessDark});}`;
          break;
      }
      head.appendChild(style);
    }
  }

  /**
   * Change tag styling - extracted from build.ts line 1247
   */
  changeTag(): void {
    const settings = this.settingsManager.getAllSettings();
    let tagColorLightness: number;
    let tagColorLightnessDark: number;
    let tagBackgroundLightness: number;
    let tagBackgroundLightnessDark: number;
    let tagBorderLightness: number;
    let tagBorderLightnessDark: number;

    let tagBorderStyle: string;
    let tagFontSize: string;

    let tagColor: string;
    let tagBackground: string;
    let tagPadding: string;
    let tagRadius: string;

    console.log("Setting tags");
    if (document.getElementById("roamstudio-css-tag")) {
      document.getElementById("roamstudio-css-tag").remove();
    }

    switch (settings["css-theme"]) {
      case "Quattro":
        tagColor = "neutral";
        tagBackground = "transparent";
        tagColorLightness = 900;
        tagBorderLightness = 400;
        tagBackgroundLightness = 100;

        tagColorLightnessDark = 700;
        tagBorderLightnessDark = 500;
        tagBackgroundLightnessDark = 100;

        tagPadding = "0";
        tagRadius = "0";
        tagBorderStyle = "1px solid";
        tagFontSize = "1rem";
        break;

      case "Craft":
        tagColor = "gray";
        tagBackground = "gray";
        tagColorLightness = 600;
        tagBackgroundLightness = 150;
        tagColorLightnessDark = 550;
        tagBackgroundLightnessDark = 250;
        tagPadding = "2px 8px";
        tagRadius = "15px";
        tagBorderStyle = "none";
        tagFontSize = "0.9rem";
        break;

      case "Things":
        tagColor = "accGreen";
        tagBackground = "accGreen";
        tagColorLightness = 900;
        tagBackgroundLightness = 700;
        tagColorLightnessDark = 900;
        tagBackgroundLightnessDark = 800;
        tagPadding = "2px 8px";
        tagRadius = "15";
        tagBorderStyle = "none";
        tagFontSize = "0.9rem";
        break;
    }

    switch (settings["css-tag-color-lightness"]) {
      case "lightest":
        tagColorLightness = 100;
        break;
      case "lighter":
        tagColorLightness = 200;
        break;
      case "light":
        tagColorLightness = 300;
        break;
      case "medium":
        tagColorLightness = 500;
        break;
      case "dark":
        tagColorLightness = 600;
        break;
      case "darker":
        tagColorLightness = 800;
        break;
      case "darkest":
        tagColorLightness = 900;
        break;
    }

    switch (settings["css-tag-background-lightness"]) {
      case "lightest":
        tagBackgroundLightness = 100;
        break;
      case "lighter":
        tagBackgroundLightness = 200;
        break;
      case "light":
        tagBackgroundLightness = 300;
        break;
      case "medium":
        tagBackgroundLightness = 500;
        break;
      case "dark":
        tagBackgroundLightness = 600;
        break;
      case "darker":
        tagBackgroundLightness = 800;
        break;
      case "darkest":
        tagBackgroundLightness = 900;
        break;
    }

    switch (settings["css-tag-padding"]) {
      case "None":
        tagPadding = "0";
        break;
      case "Slight":
        tagPadding = "1px 2px";
        break;
      case "Medium":
        tagPadding = "2px 5px";
        break;
      case "Large":
        tagPadding = "2px 10px";
        break;
    }

    switch (settings["css-tag-style"]) {
      case "No underline":
        tagBorderStyle = "0px solid ";
        break;
      case "Thin underline":
        tagBorderStyle = "1px solid ";
        break;
      case "Medium underline":
        tagBorderStyle = "2px solid ";
        break;
      case "Fat underline":
        tagBorderStyle = "3px solid ";
        break;
    }

    switch (settings["css-tag-font-size"]) {
      case "Text":
        tagFontSize = "1rem";
        break;
      case "extra small":
        tagFontSize = "0.9rem";
        break;
      case "small":
        tagFontSize = "0.95rem";
        break;
      case "medium":
        tagFontSize = "1rem";
        break;
      case "large":
        tagFontSize = "1.05rem";
        break;
      case "extra large":
        tagFontSize = "1.1rem";
        break;
    }

    switch (settings["css-tag-radius"]) {
      case "No radius":
        tagRadius = "0";
        break;
      case "Slight":
        tagRadius = "2";
        break;
      case "Medium":
        tagRadius = "5";
        break;
      case "Heavy":
        tagRadius = "10";
        break;
    }

    if (settings["css-tag-color"] != "Theme Default") {
      tagColor = settings["css-tag-color"];
    }

    if (settings["css-tag-background"] != "Theme Default") {
      tagBackground = settings["css-tag-background"];
    }

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");
    style.id = "roamstudio-css-tag";
    switch (settings["css-appearance"]) {
      case "Auto":
        style.textContent =
            `.rm-page-ref--tag, span[data-tag="tags"], .rm-page-ref--tag:hover {padding: ${tagPadding};};` +
            `:root {--bd-main__tags: ${tagRadius}px;--bd-main__tags--hover: ${tagRadius}px;--fs-main__tags: ${tagFontSize};--bb-main__tags: ${this.compileBorder(tagBorderStyle, tagColor, tagBorderLightness, false)};--bb-main__tags--hover: ${this.compileBorder(tagBorderStyle, tagColor, tagBorderLightness, false)};--co-main__tags: ${this.compileColor(tagColor, tagColorLightness, false)};--co-main__tags--hover: ${this.compileColor(tagColor, tagColorLightness, false)};--bc-main__tags: ${this.compileColor(tagBackground, tagBackgroundLightness, false)};--bc-main__tags--hover: ${this.compileColor(tagBackground, tagBackgroundLightness, false)};}` +
            `@media (prefers-color-scheme: dark) {.rm-page-ref--tag, span[data-tag="tags"], .rm-page-ref--tag:hover {padding: ${tagPadding};}` +
            `:root {--bd-main__tags: ${tagRadius}px;--bd-main__tags--hover: ${tagRadius}px;--fs-main__tags: ${tagFontSize};--bb-main__tags: ${this.compileBorder(tagBorderStyle, tagColor, tagBorderLightnessDark, true)};--bb-main__tags--hover: ${this.compileBorder(tagBorderStyle, tagColor, tagBorderLightnessDark, true)};--co-main__tags: ${this.compileColor(tagColor, tagColorLightnessDark, true)};--co-main__tags--hover: ${this.compileColor(tagColor, tagColorLightnessDark, true)};--bc-main__tags: ${this.compileColor(tagBackground, tagBackgroundLightnessDark, true)};--bc-main__tags--hover: ${this.compileColor(tagBackground, tagBackgroundLightnessDark, true)};}}`;
        break;
      case "Dark":
        style.textContent =
            `.rm-page-ref--tag, span[data-tag="tags"], .rm-page-ref--tag:hover {padding: ${tagPadding};};` +
            `:root {--bd-main__tags: ${tagRadius}px;--bd-main__tags--hover: ${tagRadius}px;--fs-main__tags: ${tagFontSize};--bb-main__tags: ${this.compileBorder(tagBorderStyle, tagColor, tagBorderLightnessDark, true)};--bb-main__tags--hover: ${this.compileBorder(tagBorderStyle, tagColor, tagBorderLightnessDark, true)};--co-main__tags: ${this.compileColor(tagColor, tagColorLightnessDark, true)};--co-main__tags--hover: ${this.compileColor(tagColor, tagColorLightnessDark, true)};--bc-main__tags: ${this.compileColor(tagBackground, tagBackgroundLightnessDark, true)};--bc-main__tags--hover: ${this.compileColor(tagBackground, tagBackgroundLightnessDark, true)};}`;
        break;
      case "Light":
        style.textContent =
            `.rm-page-ref--tag, span[data-tag="tags"], .rm-page-ref--tag:hover {padding: ${tagPadding};};` +
            `:root {--bd-main__tags: ${tagRadius}px;--bd-main__tags--hover: ${tagRadius}px;--fs-main__tags: ${tagFontSize};--bb-main__tags: ${this.compileBorder(tagBorderStyle, tagColor, tagBorderLightness, false)};--bb-main__tags--hover: ${this.compileBorder(tagBorderStyle, tagColor, tagBorderLightness, false)};--co-main__tags: ${this.compileColor(tagColor, tagColorLightness, false)};--co-main__tags--hover: ${this.compileColor(tagColor, tagColorLightness, false)};--bc-main__tags: ${this.compileColor(tagBackground, tagBackgroundLightness, false)};--bc-main__tags--hover: ${this.compileColor(tagBackground, tagBackgroundLightness, false)};}`;
        break;
    }
    head.appendChild(style);
  }

  /**
   * Change date styling - extracted from build.ts line 1460
   */
  changeDate(): void {
    const settings = this.settingsManager.getAllSettings();
    let dateColorLightness: number;
    let dateBackgroundLightness: number;
    let dateColorLightnessDark: number;
    let dateBackgroundLightnessDark: number;
    let dateColorBorderLightness: number;
    let dateColorBorderLightnessDark: number;

    let dateBorderStyle: string;
    let dateFontSize: string;

    let dateColor: string;
    let dateBackground: string;
    let datePadding: string;
    let dateRadius: string;

    console.log("Setting dates");
    if (document.getElementById("roamstudio-css-date")) {
      document.getElementById("roamstudio-css-date").remove();
    }

    switch (settings["css-theme"]) {
      case "Quattro":
        dateColor = "neutral";
        dateBackground = "transparent";
        dateColorLightness = 900;
        dateBackgroundLightness = 100;
        dateColorLightnessDark = 700;
        dateColorBorderLightness = 400;
        dateColorBorderLightnessDark = 500;
        datePadding = "0";
        dateRadius = "0";
        dateBorderStyle = "1px solid";
        dateFontSize = "1rem";
        break;

      case "Craft":
        dateColor = "gray";
        dateBackground = "gray";
        dateColorLightness = 600;
        dateBackgroundLightness = 150;
        dateColorLightnessDark = 450;
        dateBackgroundLightnessDark = 750;
        datePadding = "2px 8px";
        dateRadius = "15px";
        dateBorderStyle = "none";
        dateFontSize = "0.9rem";
        break;

      case "Things":
        dateColor = "accGreen";
        dateBackground = "accGreen";
        dateColorLightness = 900;
        dateBackgroundLightness = 300;
        dateColorLightnessDark = 100;
        dateBackgroundLightnessDark = 800;
        datePadding = "2px 8px";
        dateRadius = "15px";
        dateBorderStyle = "none";
        dateFontSize = "0.9rem";
        break;
    }

    switch (settings["css-date-color-lightness"]) {
      case "lightest":
        dateColorLightness = 100;
        break;
      case "lighter":
        dateColorLightness = 200;
        break;
      case "light":
        dateColorLightness = 300;
        break;
      case "medium":
        dateColorLightness = 500;
        break;
      case "dark":
        dateColorLightness = 600;
        break;
      case "darker":
        dateColorLightness = 800;
        break;
      case "darkest":
        dateColorLightness = 900;
        break;
    }

    switch (settings["css-date-background-lightness"]) {
      case "lightest":
        dateBackgroundLightness = 100;
        break;
      case "lighter":
        dateBackgroundLightness = 200;
        break;
      case "light":
        dateBackgroundLightness = 300;
        break;
      case "medium":
        dateBackgroundLightness = 500;
        break;
      case "dark":
        dateBackgroundLightness = 600;
        break;
      case "darker":
        dateBackgroundLightness = 800;
        break;
      case "darkest":
        dateBackgroundLightness = 900;
        break;
    }

    switch (settings["css-date-padding"]) {
      case "None":
        datePadding = "0";
        break;
      case "Slight":
        datePadding = "1px 2px";
        break;
      case "Medium":
        datePadding = "2px 5px";
        break;
      case "Large":
        datePadding = "2px 10px";
        break;
    }

    switch (settings["css-date-style"]) {
      case "No underline":
        dateBorderStyle = "0px solid ";
        break;
      case "Thin underline":
        dateBorderStyle = "1px solid ";
        break;
      case "Medium underline":
        dateBorderStyle = "2px solid ";
        break;
      case "Fat underline":
        dateBorderStyle = "3px solid ";
        break;
    }

    switch (settings["css-date-font-size"]) {
      case "Text":
        dateFontSize = "1rem";
        break;
      case "extra small":
        dateFontSize = "0.9rem";
        break;
      case "small":
        dateFontSize = "0.95rem";
        break;
      case "medium":
        dateFontSize = "1rem";
        break;
      case "large":
        dateFontSize = "1.05rem";
        break;
      case "extra large":
        dateFontSize = "1.1rem";
        break;
    }

    switch (settings["css-date-radius"]) {
      case "No radius":
        dateRadius = "0";
        break;
      case "Slight":
        dateRadius = "2";
        break;
      case "Medium":
        dateRadius = "5";
        break;
      case "Heavy":
        dateRadius = "10";
        break;
    }

    if (settings["css-date-color"] != "Theme Default") {
      dateColor = settings["css-date-color"];
    }

    if (settings["css-date-background"] != "Theme Default") {
      dateBackground = settings["css-date-background"];
    }

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");
    style.id = "roamstudio-css-date";
    switch (settings["css-appearance"]) {
      case "Auto":
        style.textContent =
            `:is(span[data-link-uid*="-17"],span[data-link-uid*="-18"],span[data-link-uid*="-19"],span[data-link-uid*="-20"],span[data-link-uid*="-21"]) .rm-page-ref,:is(span[data-link-uid*="-17"],span[data-link-uid*="-18"],span[data-link-uid*="-19"],span[data-link-uid*="-20"],span[data-link-uid*="-21"]) .rm-page-ref:hover {padding: ${datePadding};}` +
            `:root {--bd-main__date-link: ${dateRadius}px;--bd-main__date-link--hover: ${dateRadius}px;--fs-main__date-link: ${dateFontSize};--bb-main__date-link: ${this.compileBorder(dateBorderStyle, dateColor, dateColorBorderLightness, false)};--bb-main__date-link--hover: ${this.compileBorder(dateBorderStyle, dateColor, dateColorBorderLightness, false)};--co-main__date-link: ${this.compileColor(dateColor, dateColorLightness, false)};--co-main__date-link--hover: ${this.compileColor(dateColor, dateColorLightness, false)};--bc-main__date-link: ${this.compileColor(dateBackground, dateBackgroundLightness, false)};--bc-main__date-link--hover: ${this.compileColor(dateBackground, dateBackgroundLightness, false)};}` +
            `@media (prefers-color-scheme: dark) {:is(span[data-link-uid*="-17"],span[data-link-uid*="-18"],span[data-link-uid*="-19"],span[data-link-uid*="-20"],span[data-link-uid*="-21"]) .rm-page-ref,:is(span[data-link-uid*="-17"],span[data-link-uid*="-18"],span[data-link-uid*="-19"],span[data-link-uid*="-20"],span[data-link-uid*="-21"]) .rm-page-ref:hover {padding: ${datePadding};}` +
            `:root {--bd-main__date-link: ${dateRadius}px;--bd-main__date-link--hover: ${dateRadius}px;--fs-main__date-link: ${dateFontSize};--bb-main__date-link: ${this.compileBorder(dateBorderStyle, dateColor, dateColorBorderLightnessDark, true)};--bb-main__date-link--hover: ${this.compileBorder(dateBorderStyle, dateColor, dateColorBorderLightnessDark, true)};--co-main__date-link: ${this.compileColor(dateColor, dateColorLightnessDark, true)};--co-main__date-link--hover: ${this.compileColor(dateColor, dateColorLightnessDark, true)};--bc-main__date-link: ${this.compileColor(dateBackground, dateBackgroundLightness, true)};--bc-main__date-link--hover: ${this.compileColor(dateBackground, dateBackgroundLightness, true)};}}`;
        break;
      case "Dark":
        style.textContent =
            `:is(span[data-link-uid*="-17"],span[data-link-uid*="-18"],span[data-link-uid*="-19"],span[data-link-uid*="-20"],span[data-link-uid*="-21"]) .rm-page-ref,:is(span[data-link-uid*="-17"],span[data-link-uid*="-18"],span[data-link-uid*="-19"],span[data-link-uid*="-20"],span[data-link-uid*="-21"]) .rm-page-ref:hover {padding: ${datePadding};}` +
            `:root {--bd-main__date-link: ${dateRadius}px;--bd-main__date-link--hover: ${dateRadius}px;--fs-main__date-link: ${dateFontSize};--bb-main__date-link: ${this.compileBorder(dateBorderStyle, dateColor, dateColorBorderLightnessDark, true)};--bb-main__date-link--hover: ${this.compileBorder(dateBorderStyle, dateColor, dateColorBorderLightnessDark, true)};--co-main__date-link: ${this.compileColor(dateColor, dateColorLightnessDark, true)};--co-main__date-link--hover: ${this.compileColor(dateColor, dateColorLightnessDark, true)};--bc-main__date-link: ${this.compileColor(dateBackground, dateBackgroundLightness, true)};--bc-main__date-link--hover: ${this.compileColor(dateBackground, dateBackgroundLightness, true)};}`;
        break;
      case "Light":
        style.textContent =
            `:is(span[data-link-uid*="-17"],span[data-link-uid*="-18"],span[data-link-uid*="-19"],span[data-link-uid*="-20"],span[data-link-uid*="-21"]) .rm-page-ref,:is(span[data-link-uid*="-17"],span[data-link-uid*="-18"],span[data-link-uid*="-19"],span[data-link-uid*="-20"],span[data-link-uid*="-21"]) .rm-page-ref:hover {padding: ${datePadding};}` +
            `:root {--bd-main__date-link: ${dateRadius}px;--bd-main__date-link--hover: ${dateRadius}px;--fs-main__date-link: ${dateFontSize};--bb-main__date-link: ${this.compileBorder(dateBorderStyle, dateColor, dateColorBorderLightness, false)};--bb-main__date-link--hover: ${this.compileBorder(dateBorderStyle, dateColor, dateColorBorderLightness, false)};--co-main__date-link: ${this.compileColor(dateColor, dateColorLightness, false)};--co-main__date-link--hover: ${this.compileColor(dateColor, dateColorLightness, false)};--bc-main__date-link: ${this.compileColor(dateBackground, dateBackgroundLightness, false)};--bc-main__date-link--hover: ${this.compileColor(dateBackground, dateBackgroundLightness, false)};}`;
        break;
    }
    head.appendChild(style);
  }

  /**
   * Change date icon styling - extracted from build.ts line 1670
   */
  changeDateIcon(): void {
    const settings = this.settingsManager.getAllSettings();
    const modules = this.settingsManager.getAllModules();

    console.log(
        "Switching date icon: " +
        settings["css-date-icon"] +
        " " +
        modules["css-feather-icons"]
    );

    const head = document.getElementsByTagName("head")[0];
    const style = document.createElement("style");

    if (document.getElementById("roamstudio-css-date-icon")) {
      document.getElementById("roamstudio-css-date-icon").remove();
    }

    if (settings["css-date-icon"] && !modules["css-feather-icons"]) {
      style.id = "roamstudio-css-date-icon";
      style.textContent = `:is(span[data-link-uid*="-17"],span[data-link-uid*="-18"],span[data-link-uid*="-19"],span[data-link-uid*="-20"],span[data-link-uid*="-21"]) .rm-page-ref:before {
      font-family: "Icons16",sans-serif;
      font-size: var(--fs-main__date-link);
      font-style: normal;
      font-weight: 400;
      line-height: 1;
      -moz-osx-font-smoothing: grayscale;
      -webkit-font-smoothing: antialiased;
      color: var(--co-main__date-link);
      content: '\\e62b';
      padding-right: 4px;
  }`;
      head.appendChild(style);
    }

    if (settings["css-date-icon"] && modules["css-feather-icons"]) {
      style.id = "roamstudio-css-date-icon";
      style.textContent = `:is(span[data-link-uid*="-17"],span[data-link-uid*="-18"],span[data-link-uid*="-19"],span[data-link-uid*="-20"],span[data-link-uid*="-21"]) .rm-page-ref:before {
      width: var(--fs-main__date-link);
      height: var(--fs-main__date-link);
      margin-bottom: calc(-1 * var(--fs-main__date-link)/8);
      margin-right: calc(var(--fs-main__date-link)/4);
      display: inline-block;
      content: "";
      background-color: var(--co-main__date-link);
      -webkit-mask-size: cover;
      mask-size: cover;
      -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='var(--fs-main__date-link)' height='var(--fs-main__date-link)' viewBox='0 0 24 24' fill='none' stroke='currentColor'  stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='feather feather-calendar'%3E%3Crect x='3' y='4' width='18' height='18' rx='2' ry='2'%3E%3C/rect%3E%3Cline x1='16' y1='2' x2='16' y2='6'%3E%3C/line%3E%3Cline x1='8' y1='2' x2='8' y2='6'%3E%3C/line%3E%3Cline x1='3' y1='10' x2='21' y2='10'%3E%3C/line%3E%3C/svg%3E")
      no-repeat 50% 50%;
      mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='var(--fs-main__date-link)' height='var(--fs-main__date-link)' viewBox='0 0 24 24' fill='none' stroke='currentColor'  stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='feather feather-calendar'%3E%3Crect x='3' y='4' width='18' height='18' rx='2' ry='2'%3E%3C/rect%3E%3Cline x1='16' y1='2' x2='16' y2='6'%3E%3C/line%3E%3Cline x1='8' y1='2' x2='8' y2='6'%3E%3C/line%3E%3Cline x1='3' y1='10' x2='21' y2='10'%3E%3C/line%3E%3C/svg%3E")
      no-repeat 50% 50%;
  }`;
      head.appendChild(style);
    }
  }
}