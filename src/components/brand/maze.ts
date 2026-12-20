/**
 * ELIANO brand geometry — shared by the React logo components (`Logo.tsx`),
 * the 3D hero sculpture (`HeroCanvas.tsx`) and any other place the mark is
 * drawn. Kept free of React / Next imports so it is safe to use anywhere.
 */

/* ------------------------------------------------------------------ */
/*  ELIANO mark — the maze monogram from the brand sheet (68 × 61)     */
/* ------------------------------------------------------------------ */

/**
 * Structure:
 * - Left column (x 0–17) and right column (x 52–68): full-height bars,
 *   each interrupted by two 4px horizontal notches cut from the OUTER edge
 *   (at y 17–21 and y 39–43), leaving only an inner spine at those levels.
 * - Centre column (x 21–48): three stacked bars (heights 17 / 18 / 18).
 * - Two asymmetric bridges: the top bar fuses to the right column for the
 *   first 8px, and the bottom bar fuses to the left column for the last 9px.
 */
export const MAZE_VIEWBOX = "0 0 68 61";

/** Every bar of the mark as [x, y, width, height] in the 68 × 61 space. */
export const MAZE_RECTS = [
  // Left column
  [0, 0, 17, 17],
  [9, 17, 8, 4],
  [0, 21, 17, 18],
  [9, 39, 8, 4],
  [0, 43, 17, 18],
  // Bottom bridge: joins the left column to the centre bottom bar
  [17, 52, 4, 9],
  // Centre column
  [21, 0, 27, 17],
  [21, 21, 27, 18],
  [21, 43, 27, 18],
  // Top bridge: joins the centre top bar to the right column
  [48, 0, 4, 8],
  // Right column
  [52, 0, 16, 17],
  [52, 17, 8, 4],
  [52, 21, 16, 18],
  [52, 39, 8, 4],
  [52, 43, 16, 18],
] as const satisfies readonly (readonly [number, number, number, number])[];

export const MAZE_PATH = MAZE_RECTS.map(
  ([x, y, w, h]) => `M${x} ${y}h${w}v${h}h-${w}z`,
).join("");

/* ------------------------------------------------------------------ */
/*  ELIANO wordmark — custom letterforms traced from the brand sheet   */
/* ------------------------------------------------------------------ */

/**
 * Six custom uppercase glyphs on a 119 × 22 grid, traced from the brand
 * sheet's scanlines (cap height 21; the O overshoots to 22). Use with
 * `fillRule="evenodd"` — A, N and O carry their counters/notches as
 * sub-paths.
 *
 * - E: stem x2–8; top/bottom arms x2–19 (5 thick, y0–5 and y17–21);
 *      the middle bar is shifted left (x0–18, y8–13) so it protrudes
 *      2 units past the stem and stops 1 short of the arms on the right.
 * - L: 6-unit stem x22–28, foot x22–38 × y16–21.
 * - I: 6-unit stem x40–46.
 * - A: flat 5-unit apex, 23-unit base; triangular counter (y6.2–13),
 *      4-unit crossbar (y13–17), and a second notch between the legs
 *      below the crossbar (y17–21).
 * - N: 20×21 block with 6-unit stems (x73–79, x87–93); the diagonal is
 *      carved out as two triangular notches — top-right, bottom-left.
 * - O: 23×22 ellipse centred (107.5, 11) minus an 11×12.8 counter.
 */
export const WORDMARK_VIEWBOX = "0 0 119 22";

export const WORDMARK_PATH = [
  // E
  "M2 0H19V5H8V8H18V13H8V17H19V21H2V13H0V8H2Z",
  // L
  "M22 0H28V16H38V21H22Z",
  // I
  "M40 0H46V21H40Z",
  // A — outer, counter, notch below the crossbar
  "M56.5 0H61.5L70.5 21H47.5Z",
  "M59.5 6.2L63 13H56Z",
  "M55 17H64L66 21H53Z",
  // N — outer block, top-right notch, bottom-left notch
  "M73 0H93V21H73Z",
  "M78 0H87V10.5Z",
  "M79 10V21H87V18.9Z",
  // O — outer ellipse, counter ellipse
  "M96 11a11.5 11 0 1 0 23 0a11.5 11 0 1 0-23 0Z",
  "M102 11a5.5 6.4 0 1 0 11 0a5.5 6.4 0 1 0-11 0Z",
].join("");
