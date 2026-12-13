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

export const STARTUP_ART_WIDTH = 390;
export const STARTUP_ART_HEIGHT = 844;

const { white, edge, trim, trunk } = art;
const roofLines = line(white, 1.2, 0.25);

// The large house with the two door houses, top of the screen.
const upperScene = [
  `<ellipse cx="130" cy="316" rx="175" ry="16" fill="url(#gr)"/>`,
  path("M146 210 C154 170 160 130 156 94", line(trunk, 6, 0.75)),
  palm("translate(156 94) scale(0.82)", [
    "rotate(-70) scale(1.1)",
    "rotate(-30) scale(1.2)",
    "rotate(8) scale(1.15)",
    "rotate(40) scale(0.95)",
    "scale(-1 1) rotate(-44) scale(1.2)",
    "scale(-1 1) rotate(-4) scale(1.15)",
    "scale(-1 1) rotate(34) scale(0.95)",
  ]),

  // Tall house
  shadow("M-40 30 L22 -4 L84 30 L116 14 V288 Q116 296 108 298 L84 310 H-18 Q-40 310 -40 288 Z", 6, 5),
  path("M84 30 L116 14 V288 Q116 296 108 298 L84 310 Z", face("sd", 0.9, edge, 0.55)),
  path("M-40 30 L22 -4 L84 30 V310 H-18 Q-40 310 -40 288 Z", face("fa", 0.94, white, 0.7, 1.4)),
  shine("M-40 30 L22 -4 L84 30 V150 Z"),
  shadow("M22 -4 L54 -20 L124 18.4 L92 34.4 Z", 6, 5),
  path("M22 -4 L54 -20 L124 18.4 L92 34.4 Z", face("rf", 1, edge, 0.6)),
  path("M45.3 8.8 L77.3 -7.2 M68.7 21.6 L100.7 5.6", roofLines),
  path("M92 34.4 L124 18.4 M22 -4 L54 -20", line(trim, 4)),
  path("M-48 34.4 L22 -4 L92 34.4", line(trim, 9)),
  roundWindow(22, 23, 8),
  windows(24, 32, 8, [
    [8, 62, 0], [48, 62, 1], [8, 112, 1], [48, 112, 0], [8, 162, 0],
    [48, 162, 0], [8, 212, 0], [48, 212, 1], [8, 262, 1], [48, 262, 0],
  ]),

  // Right door house
  shadow("M176 310 V222 L220 194 L244 183 L288 211 V299 L264 310 Z", 6, 5),
  path("M264 222 L288 211 V299 L264 310 Z", face("sd", 0.9, edge, 0.5)),
  path("M176 310 V222 L220 194 L264 222 V310 Z", face("fb", 0.86, white, 0.75, 1.6)),
  path("M192 310 V252 A28 28 0 0 1 248 252 V310 Z", `fill="${art.doorway}" fill-opacity="0.92" stroke="${edge}" stroke-opacity="0.6" stroke-width="1.2"`),
  shine("M176 222 L220 194 L176 270 Z"),
  path("M206 292 V256 A14 14 0 0 1 234 256 V292", line(art.leafEnd, 2, 0.55)),
  path("M220 194 L244 183 L295 215.5 L271 226.5 Z", face("rf", 1, edge, 0.6)),
  path("M271 226.5 L295 215.5 M220 194 L244 183", line(trim, 3)),
  path("M169 226.5 L220 194 L271 226.5", line(trim, 7)),
  roundWindow(220, 213, 5),

  // Middle house
  shadow("M76 170 L123 140 L149 128 L196 158 V296 Q196 303 190 305 L170 312 H94 Q76 312 76 294 Z", 6, 5),
  path("M170 170 L196 158 V296 Q196 303 190 305 L170 312 Z", face("sd", 0.9, edge, 0.5)),
  path("M76 170 L123 140 L170 170 V312 H94 Q76 312 76 294 Z", face("fb", 0.9, white, 0.7, 1.4)),
  shine("M76 170 L123 140 L170 170 V230 Z", 0.8),
  path("M123 140 L149 128 L203 162.5 L177 174.5 Z", face("rf", 1, edge, 0.6)),
  path("M141 151.5 L167 139.5 M159 163 L185 151", roofLines),
  path("M177 174.5 L203 162.5 M123 140 L149 128", line(trim, 3)),
  path("M69 174.5 L123 140 L177 174.5", line(trim, 7)),
  roundWindow(123, 165, 6),
  windows(22, 30, 8, [[92, 196, 0], [130, 196, 1], [92, 246, 1], [130, 246, 0]], 0.38, 0.85),

  // Small palm on the right
  `<g transform="translate(48 2)">`,
  path("M262 306 C266 286 262 266 252 248", line(trunk, 5, 0.75)),
  palm(
    "translate(252 248)",
    [
      "rotate(-62) scale(0.6)",
      "rotate(-22) scale(0.7)",
      "rotate(20) scale(0.6)",
      "scale(-1 1) rotate(-50) scale(0.6)",
      "scale(-1 1) rotate(-12) scale(0.65)",
    ],
    0.72
  ),
  `</g>`,
].join("");

// The houses at the bottom of the screen.
const lowerScene = [
  path("M212 696 C216 654 210 614 196 580", line(trunk, 6, 0.75)),
  palm("translate(196 580) scale(0.85)", [
    "scale(-1 1) rotate(-72) scale(0.9)",
    "scale(-1 1) rotate(-36)",
    "scale(-1 1) scale(0.95)",
    "scale(-1 1) rotate(32) scale(0.8)",
    "rotate(-58) scale(0.95)",
    "rotate(-18)",
    "rotate(24) scale(0.8)",
  ]),

  // Back house
  shadow("M230 562 L305 522 L337 536 L412 576 V906 H262 V860 H230 Z", 6, 5),
  path("M262 576 L230 562 V860 H262 Z", face("sd", 0.92, edge, 0.55)),
  path("M262 576 L337 536 L412 576 V906 H262 Z", face("fa", 0.94, white, 0.7, 1.4)),
  shine("M262 576 L337 536 L412 576 V670 L262 720 Z"),
  path("M337 536 L305 522 L222 566.3 L254 580.3 Z", face("rf", 1, edge, 0.6)),
  path("M309.3 550.8 L277.3 536.8 M281.7 565.5 L249.7 551.5", roofLines),
  path("M254 580.3 L222 566.3 M337 536 L305 522", line(trim, 4)),
  path("M254 580.3 L337 536 L420 580.3", line(trim, 9)),
  roundWindow(337, 568, 9),
  windows(24, 32, 8, [
    [280, 608, 1], [318, 608, 0], [356, 608, 0],
    [280, 658, 0], [318, 658, 1], [356, 658, 0],
  ]),

  // Middle house
  shadow("M128 684 L180 652 L210 664 L262 696 V906 H158 V860 H128 Z", 6, 5),
  path("M158 696 L128 684 V860 H158 Z", face("sd", 0.9, edge, 0.5)),
  path("M158 696 L210 664 L262 696 V906 H158 Z", face("fb", 0.9, white, 0.7, 1.4)),
  shine("M158 696 L210 664 L262 696 V750 Z", 0.8),
  path("M210 664 L180 652 L121 688.3 L151 700.3 Z", face("rf", 1, edge, 0.6)),
  path("M190.3 676.1 L160.3 664.1 M170.7 688.2 L140.7 676.2", roofLines),
  path("M151 700.3 L121 688.3 M210 664 L180 652", line(trim, 3)),
  path("M151 700.3 L210 664 L269 700.3", line(trim, 7)),
  roundWindow(210, 690, 6),
  windows(24, 32, 8, [[176, 722, 0], [218, 722, 1], [176, 774, 1], [218, 774, 0]], 0.38, 0.85),

  // Door house
  shadow("M272 751 L318 721 L342 732 L388 762 V880 H272 Z", 6, 5),
  path("M296 762 L272 751 V880 H296 Z", face("sd", 0.9, edge, 0.5)),
  path("M296 880 V762 L342 732 L388 762 V880 Z", face("fb", 0.9, white, 0.75, 1.6)),
  path("M312 880 V788 A30 30 0 0 1 372 788 V880 Z", `fill="${art.doorway}" fill-opacity="0.92" stroke="${edge}" stroke-opacity="0.6" stroke-width="1.2"`),
  shine("M296 762 L342 732 L296 812 Z"),
  path("M326 832 V792 A16 16 0 0 1 358 792 V832", line(art.leafEnd, 2, 0.55)),
  path("M342 732 L318 721 L265 755.5 L289 766.5 Z", face("rf", 1, edge, 0.6)),
  path("M289 766.5 L265 755.5 M342 732 L318 721", line(trim, 3)),
  path("M289 766.5 L342 732 L395 766.5", line(trim, 7)),
  roundWindow(342, 749, 5),
].join("");

const definitions = [
  gradients,
  radial("gw", [[0, art.glow, 0.14], [0.55, art.glow, 0.06], [1, art.glow, 0]]),
  radial("gr", [[0, art.shadow, 0.22], [1, art.shadow, 0]]),
].join("");

export const startupArt = `<svg viewBox="0 0 ${STARTUP_ART_WIDTH} ${STARTUP_ART_HEIGHT}" preserveAspectRatio="xMidYMid slice"><defs>${definitions}</defs><circle cx="110" cy="110" r="260" fill="url(#gw)"/><circle cx="340" cy="730" r="260" fill="url(#gw)"/><g transform="translate(0 34)">${upperScene}</g>${lowerScene}</svg>`;
