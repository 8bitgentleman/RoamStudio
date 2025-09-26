/**
 * CSS Imports - Modular CSS file imports for RoamStudio
 *
 * This file imports all CSS files from the modular theme structure
 * and provides them to the CSS Manager. This enables the proper
 * modular theme system with auto-discovery capabilities.
 */

// Helper function to safely convert CSS imports to strings
function safeCSS(cssRaw: any): string {
  if (!cssRaw) {
    console.warn('CSS import is null/undefined');
    return '';
  }
  if (typeof cssRaw === 'string') return cssRaw;
  if (cssRaw.default && typeof cssRaw.default === 'string') return cssRaw.default;
  if (typeof cssRaw.toString === 'function') return cssRaw.toString();
  console.warn('Unable to convert CSS import to string, received:', typeof cssRaw, cssRaw);
  return '';
}

// System CSS (shared across all themes)
// @ts-ignore
import systemCSSRaw from './RoamStudio/system/system.css';
const systemCSS = safeCSS(systemCSSRaw);

// Common CSS (shared across all themes)
// @ts-ignore
import fixesCSSRaw from './RoamStudio/common/fixes.css';
const fixesCSS = safeCSS(fixesCSSRaw);
// @ts-ignore
import fontsCSSRaw from './RoamStudio/common/fonts.css';
const fontsCSS = safeCSS(fontsCSSRaw);
// @ts-ignore
import colorsCSSRaw from './RoamStudio/common/colors.css';
const colorsCSS = safeCSS(colorsCSSRaw);

// Apple Theme CSS (modular structure)
// @ts-ignore
import appleAutoCSSRaw from './themes/apple/css/auto.css';
const appleAutoCSS = safeCSS(appleAutoCSSRaw);
// @ts-ignore
import appleCommonCSSRaw from './themes/apple/css/common.css';
const appleCommonCSS = safeCSS(appleCommonCSSRaw);
// @ts-ignore
import appleDarkCSSRaw from './themes/apple/css/dark.css';
const appleDarkCSS = safeCSS(appleDarkCSSRaw);
// @ts-ignore
import appleLightCSSRaw from './themes/apple/css/light.css';
const appleLightCSS = safeCSS(appleLightCSSRaw);

// Bear Theme CSS (modular structure)
// @ts-ignore
import bearAutoCSSRaw from './themes/bear/css/auto.css';
const bearAutoCSS = safeCSS(bearAutoCSSRaw);
// @ts-ignore
import bearCommonCSSRaw from './themes/bear/css/common.css';
const bearCommonCSS = safeCSS(bearCommonCSSRaw);
// @ts-ignore
import bearDarkCSSRaw from './themes/bear/css/dark.css';
const bearDarkCSS = safeCSS(bearDarkCSSRaw);
// @ts-ignore
import bearLightCSSRaw from './themes/bear/css/light.css';
const bearLightCSS = safeCSS(bearLightCSSRaw);

// Craft Theme CSS (modular structure)
// @ts-ignore
import craftAutoCSSRaw from './themes/craft/css/auto.css';
const craftAutoCSS = safeCSS(craftAutoCSSRaw);
// @ts-ignore
import craftCommonCSSRaw from './themes/craft/css/common.css';
const craftCommonCSS = safeCSS(craftCommonCSSRaw);
// @ts-ignore
import craftDarkCSSRaw from './themes/craft/css/dark.css';
const craftDarkCSS = safeCSS(craftDarkCSSRaw);
// @ts-ignore
import craftLightCSSRaw from './themes/craft/css/light.css';
const craftLightCSS = safeCSS(craftLightCSSRaw);

// LessWrong Theme CSS (modular structure)
// @ts-ignore
import lesswrongAutoCSSRaw from './themes/lesswrong/css/auto.css';
const lesswrongAutoCSS = safeCSS(lesswrongAutoCSSRaw);
// @ts-ignore
import lesswrongCommonCSSRaw from './themes/lesswrong/css/common.css';
const lesswrongCommonCSS = safeCSS(lesswrongCommonCSSRaw);
// @ts-ignore
import lesswrongDarkCSSRaw from './themes/lesswrong/css/dark.css';
const lesswrongDarkCSS = safeCSS(lesswrongDarkCSSRaw);
// @ts-ignore
import lesswrongLightCSSRaw from './themes/lesswrong/css/light.css';
const lesswrongLightCSS = safeCSS(lesswrongLightCSSRaw);

// Quattro Theme CSS (modular structure)
// @ts-ignore
import quattroAutoCSSRaw from './themes/quattro/css/auto.css';
const quattroAutoCSS = safeCSS(quattroAutoCSSRaw);
// @ts-ignore
import quattroCommonCSSRaw from './themes/quattro/css/common.css';
const quattroCommonCSS = safeCSS(quattroCommonCSSRaw);
// @ts-ignore
import quattroDarkCSSRaw from './themes/quattro/css/dark.css';
const quattroDarkCSS = safeCSS(quattroDarkCSSRaw);
// @ts-ignore
import quattroLightCSSRaw from './themes/quattro/css/light.css';
const quattroLightCSS = safeCSS(quattroLightCSSRaw);

// Things Theme CSS (modular structure)
// @ts-ignore
import thingsAutoCSSRaw from './themes/things/css/auto.css';
const thingsAutoCSS = safeCSS(thingsAutoCSSRaw);
// @ts-ignore
import thingsCommonCSSRaw from './themes/things/css/common.css';
const thingsCommonCSS = safeCSS(thingsCommonCSSRaw);
// @ts-ignore
import thingsDarkCSSRaw from './themes/things/css/dark.css';
const thingsDarkCSS = safeCSS(thingsDarkCSSRaw);
// @ts-ignore
import thingsLightCSSRaw from './themes/things/css/light.css';
const thingsLightCSS = safeCSS(thingsLightCSSRaw);

// Debug logging for CSS imports
console.log('CSS Import Debug:', {
  systemCSS: systemCSS.length,
  fixesCSS: fixesCSS.length,
  fontsCSS: fontsCSS.length,
  colorsCSS: colorsCSS.length,
  quattroCommon: quattroCommonCSS.length,
  quattroDark: quattroDarkCSS.length
});

// Export all CSS as a registry object
export const cssRegistry: { [key: string]: string } = {
  // System CSS (shared)
  'system': systemCSS,

  // Common CSS (shared)
  'fixes': fixesCSS,
  'fonts': fontsCSS,
  'colors': colorsCSS,

  // Apple Theme (from modular structure)
  'apple-auto': appleAutoCSS,
  'apple-common': appleCommonCSS,
  'apple-dark': appleDarkCSS,
  'apple-light': appleLightCSS,

  // Bear Theme (from modular structure)
  'bear-auto': bearAutoCSS,
  'bear-common': bearCommonCSS,
  'bear-dark': bearDarkCSS,
  'bear-light': bearLightCSS,

  // Craft Theme (from modular structure)
  'craft-auto': craftAutoCSS,
  'craft-common': craftCommonCSS,
  'craft-dark': craftDarkCSS,
  'craft-light': craftLightCSS,

  // LessWrong Theme (from modular structure)
  'lesswrong-auto': lesswrongAutoCSS,
  'lesswrong-common': lesswrongCommonCSS,
  'lesswrong-dark': lesswrongDarkCSS,
  'lesswrong-light': lesswrongLightCSS,

  // Quattro Theme (from modular structure)
  'quattro-auto': quattroAutoCSS,
  'quattro-common': quattroCommonCSS,
  'quattro-dark': quattroDarkCSS,
  'quattro-light': quattroLightCSS,

  // Things Theme (from modular structure)
  'things-auto': thingsAutoCSS,
  'things-common': thingsCommonCSS,
  'things-dark': thingsDarkCSS,
  'things-light': thingsLightCSS,
};