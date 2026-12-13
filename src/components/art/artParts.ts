// Building blocks of the startup and log in illustrations. The shapes are
// copied from the designs as SVG text and drawn with SvgXml.
import { art } from "@/theme";

const FROND = "M0 0 C16 -26 52 -30 82 -10 C54 -12 26 -8 0 0 Z";

type Stop = [offset: number, color: string, opacity?: number];

function stops(list: Stop[]): string {
  return list
    .map(
      ([offset, color, opacity = 1]) =>
        `<stop offset="${offset}" stop-color="${color}" stop-opacity="${opacity}"/>`
    )
    .join("");
}

function linear(id: string, x2: number, y2: number, list: Stop[]): string {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops(list)}</linearGradient>`;
}

export function radial(id: string, list: Stop[]): string {
  return `<radialGradient id="${id}" cx="0.5" cy="0.5" r="0.5">${stops(list)}</radialGradient>`;
}

// Gradients used by the buildings and palms.
export const gradients = [
  linear("fa", 0.4, 1, [[0, art.wallTop], [1, art.wallBottom]]),
  linear("fb", 0.3, 1, [[0, art.doorTop], [1, art.doorBottom]]),
  linear("sd", 1, 1, [[0, art.sideTop], [1, art.sideBottom]]),
  linear("lf", 1, 0, [[0, art.leafStart], [1, art.leafEnd]]),
  linear("rf", 0, 1, [[0, art.roofTop], [1, art.roofBottom]]),
  linear("gl", 1, 1, [[0, art.white, 0.6], [0.6, art.white, 0]]),
].join("");

export function path(d: string, paint: string): string {
  return `<path d="${d}" ${paint}/>`;
}

// Gradient fill with an outline.
export function face(
  gradient: string,
  opacity: number,
  stroke: string,
  strokeOpacity: number,
  strokeWidth = 1
): string {
  return `fill="url(#${gradient})" fill-opacity="${opacity}" stroke="${stroke}" stroke-opacity="${strokeOpacity}" stroke-width="${strokeWidth}"`;
}

export function line(color: string, width: number, opacity = 1): string {
  return `fill="none" stroke="${color}" stroke-width="${width}" stroke-opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"`;
}

// The light reflection on a wall.
export function shine(d: string, opacity = 1): string {
  return path(d, `fill="url(#gl)" fill-opacity="${opacity}"`);
}

// Stands in for the drop shadow filter of the designs: two faint copies.
export function shadow(d: string, dx: number, dy: number): string {
  return [1, 1.6]
    .map((step) =>
      path(
        d,
        `transform="translate(${dx * step} ${dy * step})" fill="${art.shadow}" fill-opacity="0.09"`
      )
    )
    .join("");
}

// A palm crown: one frond for each transform.
export function palm(at: string, fronds: string[], opacity = 0.74): string {
  const leaves = fronds.map((transform) =>
    path(
      FROND,
      `transform="${transform}" ${face("lf", opacity, art.white, 0.65)}`
    )
  );

  return `<g transform="${at}">${leaves.join("")}</g>`;
}

// Rows of rounded windows. A third value of 1 marks a lit window.
export function windows(
  width: number,
  height: number,
  rx: number,
  cells: [x: number, y: number, lit: 0 | 1][],
  dim = 0.4,
  bright = 0.9
): string {
  return cells
    .map(
      ([x, y, lit]) =>
        `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${rx}" fill="${lit ? art.window : art.white}" fill-opacity="${lit ? bright : dim}" stroke="${art.white}" stroke-opacity="0.6"/>`
    )
    .join("");
}

export function roundWindow(cx: number, cy: number, r: number): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${art.window}" fill-opacity="0.9" stroke="${art.white}"/>`;
}
