const cutHex = function (h: string) {
  return h.charAt(0) === '#' ? h.substring(1, 7) : h;
};

const hexToR = function (h: string) {
  return parseInt(cutHex(h).substring(0, 2), 16);
};

const hexToG = function (h: string) {
  return parseInt(cutHex(h).substring(2, 4), 16);
};

const hexToB = function (h: string) {
  return parseInt(cutHex(h).substring(4, 6), 16);
};

export const computeTextColor = function (color: string) {
  const r = hexToR(color);
  const g = hexToG(color);
  const b = hexToB(color);

  const c = [r / 255, g / 255, b / 255].map((c) => {
    if (c <= 0.03928) {
      return c / 12.92;
    } else {
      return Math.pow((c + 0.055) / 1.055, 2.4);
    }
  });

  const L = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];

  return L < 0.179;
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(value, max));
}

/**
 * Converts an RGB color value to HSL. Conversion formula
 * adapted from http://en.wikipedia.org/wiki/HSL_color_space.
 * Assumes r, g, and b are contained in the set [0, 255] and
 * returns h, s, and l in the set [0, 1].
 *
 * @param   {number}  _r       The red color value
 * @param   {number}  _g       The green color value
 * @param   {number}  _b       The blue color value
 * @return  {Array}           The HSL representation
 */
const rgbToHsl = (
  _r: number,
  _g: number,
  _b: number
): { h: number; s: number; l: number } => {
  const r = _r / 255;
  const g = _g / 255;
  const b = _b / 255;

  const vmax = Math.max(r, g, b);
  const vmin = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  let l = (vmax + vmin) / 2;

  if (vmax === vmin) {
    return { h, s, l }; // achromatic
  }

  const d = vmax - vmin;
  s = l > 0.5 ? d / (2 - vmax - vmin) : d / (vmax + vmin);
  if (vmax === r) h = (g - b) / d + (g < b ? 6 : 0);
  if (vmax === g) h = (b - r) / d + 2;
  if (vmax === b) h = (r - g) / d + 4;
  h /= 6;

  return { h, s, l };
};

/**
 * Converts an HSL color value to RGB. Conversion formula
 * adapted from https://en.wikipedia.org/wiki/HSL_color_space.
 * Assumes h, s, and l are contained in the set [0, 1] and
 * returns r, g, and b in the set [0, 255].
 *
 * @param   {number}  h       The hue
 * @param   {number}  s       The saturation
 * @param   {number}  l       The lightness
 * @return  {Array}           The RGB representation
 */
const hslToRgb = (
  h: number,
  s: number,
  l: number
): { r: number; g: number; b: number } => {
  let r, g, b;

  if (s === 0) {
    r = g = b = l; // achromatic
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hueToRgb(p, q, h + 1 / 3);
    g = hueToRgb(p, q, h);
    b = hueToRgb(p, q, h - 1 / 3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
};

const hueToRgb = (p: number, q: number, t: number): number => {
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
  return p;
};

const rgbToHex = (r: number, g: number, b: number): string => {
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
};

/**
 * Adjusts the luminance of a color to be within a specified range.
 *
 * @param color - The input hex color (e.g., "#0099FF").
 * @param start - The minimum luminance value (0 to 1).
 * @param end - The maximum luminance value (0 to 1).
 * @returns The adjusted hex color with the luminance within the specified range.
 */
export const cleanColor = (
  color: string,
  start: number,
  end: number
): string => {
  const r = hexToR(color);
  const g = hexToG(color);
  const b = hexToB(color);
  const { h, s, l } = rgbToHsl(r, g, b);
  const rgb = hslToRgb(h, s, clamp(l, start, end));
  return rgbToHex(rgb.r, rgb.g, rgb.b);
};
