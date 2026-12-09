// Small colour helpers shared by the colour generator and the contrast checker.
// No dependencies: OKLCH to sRGB (Bjorn Ottosson's matrices) and WCAG 2 contrast.

const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const fromLinear = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);

/** OKLCH (L 0..1, C, H degrees) to linear sRGB. Values outside 0..1 are out of gamut. */
export function oklchToLinear(L, C, H) {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const EPS = 1e-4;
export const inGamut = (rgb) => rgb.every((v) => v >= -EPS && v <= 1 + EPS);

/** Lowers chroma until the colour fits in sRGB, so browsers never need to gamut-map it. */
export function fitChroma(L, C, H) {
  let c = C;
  while (c > 0 && !inGamut(oklchToLinear(L, c, H))) c -= 0.002;
  return Math.max(0, c);
}

/** Relative luminance (WCAG) of an OKLCH colour. */
export function luminanceOklch(L, C, H) {
  const [r, g, b] = oklchToLinear(L, C, H).map((v) => Math.min(1, Math.max(0, v)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function luminanceHex(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => toLinear(v / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(l1, l2) {
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

export const fmt = (n, d = 3) => String(Number(n.toFixed(d)));
export { fromLinear };
