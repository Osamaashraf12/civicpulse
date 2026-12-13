import {
  face,
  gradients,
  line,
  palm,
  path,
  radial,
  roundWindow,
  shadow,
  shine,
  windows,
} from "@/components/art/artParts";
import { art } from "@/theme";

export const AUTH_ART_WIDTH = 390;
export const AUTH_ART_HEIGHT = 280;
export const AUTH_GLOW_HEIGHT = 200;

const { white, edge, trim, trunk } = art;
const roofLines = line(white, 1.2, 0.25);
const doorway = `fill="${art.doorway}" fill-opacity="0.92" stroke="${edge}" stroke-opacity="0.6" stroke-width="1.2"`;

const leftHouses = [
  palm("translate(64 26)", [
    "rotate(-78) scale(0.8)",
    "rotate(-42) scale(0.95)",
    "rotate(-8) scale(0.9)",
    "rotate(26) scale(0.7)",
    "scale(-1 1) rotate(-62) scale(0.9)",
    "scale(-1 1) rotate(-22) scale(0.95)",
    "scale(-1 1) rotate(20) scale(0.8)",
  ]),
  path("M64 26 C63 44 60 62 58 76", line(trunk, 5, 0.75)),

  shadow("M-28 88 14 62 34 52 76 78 V300 L56 310 H-28 Z", 5, 4),
  path("M56 88 76 78 V300 L56 310 Z", face("sd", 0.9, edge, 0.55)),
  path("M-28 88 14 62 56 88 V310 H-28 Z", face("fa", 0.88, white, 0.7, 1.2)),
  shine("M-28 88 14 62 56 88 V184 Z"),
  path("M14 62 34 52 82 81.71 62 91.71 Z", face("rf", 1, edge, 0.6)),
  path("M30 71.9 50 61.9 M46 81.81 66 71.81", roofLines),
  path("M62 91.71 82 81.71 M14 62 34 52", line(trim, 2.6)),
  path("M-34 91.71 14 62 62 91.71", line(trim, 5)),
  roundWindow(14, 82.28, 5),
  windows(18, 24, 6, [
    [4, 108, 0], [32, 108, 1], [4, 148, 1], [32, 148, 0],
    [4, 188, 0], [32, 188, 0], [4, 228, 0], [32, 228, 1],
  ]),

  shadow("M46 176 79 156 95 148 128 168 V300 L112 308 H46 Z", 5, 4),
  path("M112 176 128 168 V300 L112 308 Z", face("sd", 0.85, edge, 0.55)),
  path("M46 176 79 156 112 176 V308 H46 Z", face("fb", 0.74, white, 0.7, 1.2)),
  shine("M46 176 79 156 112 176 V236 Z", 0.8),
  path("M79 156 95 148 133 171.03 117 179.03 Z", face("rf", 1, edge, 0.6)),
  path("M91.67 163.68 107.67 155.68 M104.33 171.35 120.33 163.35", roofLines),
  path("M117 179.03 133 171.03 M79 156 95 148", line(trim, 2.4)),
  path("M41 179.03 79 156 117 179.03", line(trim, 4.5)),
  roundWindow(79, 171.6, 4),
  windows(16, 22, 6, [[58, 192, 0], [84, 192, 1], [58, 230, 1], [84, 230, 0]]),
].join("");

const rightHouses = [
  palm("translate(316 30)", [
    "scale(-1 1) rotate(-76) scale(0.8)",
    "scale(-1 1) rotate(-40) scale(0.95)",
    "scale(-1 1) rotate(-6) scale(0.9)",
    "scale(-1 1) rotate(26) scale(0.7)",
    "rotate(-60) scale(0.9)",
    "rotate(-20) scale(0.95)",
    "rotate(22) scale(0.8)",
  ]),
  path("M316 30 C317 48 318 64 318 76", line(trunk, 5, 0.75)),

  shadow("M300 78 342 52 362 62 404 88 V310 H320 L300 300 Z", 5, 4),
  path("M320 88 300 78 V300 L320 310 Z", face("sd", 0.9, edge, 0.55)),
  path("M320 88 362 62 404 88 V310 H320 Z", face("fa", 0.88, white, 0.7, 1.2)),
  shine("M320 88 362 62 404 88 V184 Z"),
  path("M362 62 342 52 294 81.71 314 91.71 Z", face("rf", 1, edge, 0.6)),
  path("M346 71.9 326 61.9 M330 81.81 310 71.81", roofLines),
  path("M314 91.71 294 81.71 M362 62 342 52", line(trim, 2.6)),
  path("M314 91.71 362 62 410 91.71", line(trim, 5)),
  roundWindow(362, 82.28, 5),
  windows(18, 24, 6, [[334, 108, 1], [362, 108, 0], [334, 148, 0], [362, 148, 1]]),

  shadow("M274 181 311 159 329 168 366 190 V300 H292 L274 291 Z", 5, 4),
  path("M292 190 274 181 V291 L292 300 Z", face("sd", 0.9, edge, 0.55)),
  path("M292 190 329 168 366 190 V300 H292 Z", face("fb", 0.8, white, 0.7, 1.4)),
  path("M305 300 V222 A24 24 0 0 1 353 222 V300 Z", doorway),
  shine("M292 190 329 168 366 190 V260 Z"),
  path("M313 266 V232 A16 16 0 0 1 345 232 V266", line(art.leafEnd, 2, 0.55)),
  path("M329 168 311 159 269 183.97 287 192.97 Z", face("rf", 1, edge, 0.6)),
  path("M315 176.32 297 167.32 M301 184.65 283 175.65", roofLines),
  path("M287 192.97 269 183.97 M329 168 311 159", line(trim, 2.4)),
  path("M287 192.97 329 168 371 192.97", line(trim, 4.5)),
  roundWindow(329, 185.16, 4),
].join("");

// Thin vertical stripes over the sky, one pair every 8 points.
const stripes = Array.from({ length: 49 }, (_, index) => {
  const x = index * 8;

  return `<rect x="${x}" width="1.5" height="${AUTH_ART_HEIGHT}" fill="${white}" fill-opacity="0.12"/><rect x="${x + 5}" width="2" height="${AUTH_ART_HEIGHT}" fill="${art.stripe}" fill-opacity="0.025"/>`;
}).join("");

const sky = `<radialGradient id="sky" gradientUnits="userSpaceOnUse" cx="195" cy="-34" fx="195" fy="-34" rx="507" ry="350"><stop offset="0" stop-color="${art.skyTop}"/><stop offset="0.42" stop-color="${art.skyMiddle}"/><stop offset="1" stop-color="${art.skyBottom}"/></radialGradient>`;

// Header of Log in and Register.
export const authHeaderArt = `<svg viewBox="0 0 ${AUTH_ART_WIDTH} ${AUTH_ART_HEIGHT}"><defs>${gradients}${sky}</defs><rect width="${AUTH_ART_WIDTH}" height="${AUTH_ART_HEIGHT}" fill="url(#sky)"/>${stripes}<g transform="translate(-8 0)">${leftHouses}</g><g transform="translate(14 0)">${rightHouses}</g></svg>`;

const glowDefinitions = [
  radial("gw", [[0, art.glow, 0.14], [1, art.glow, 0]]),
  radial("gc", [[0, art.glow, 0.07], [1, art.glow, 0]]),
].join("");

// Soft light under the header.
export const authGlowArt = `<svg viewBox="0 0 ${AUTH_ART_WIDTH} ${AUTH_GLOW_HEIGHT}" preserveAspectRatio="none"><defs>${glowDefinitions}</defs><ellipse cx="60" cy="0" rx="170" ry="150" fill="url(#gw)"/><ellipse cx="330" cy="0" rx="170" ry="150" fill="url(#gw)"/><ellipse cx="195" cy="0" rx="250" ry="120" fill="url(#gc)"/></svg>`;
