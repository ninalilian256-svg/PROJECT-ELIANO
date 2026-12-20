/**
 * ELIANO logo — real brand geometry traced from the brand sheet.
 *
 * - `LogoIcon` renders the three-column maze monogram (68 × 61 grid).
 * - `WordmarkIcon` renders the custom vector wordmark (119 × 22 grid) —
 *   no font dependency, so it looks identical everywhere.
 * - `Logo` is the horizontal lockup: wordmark width = 1.75 × mark width.
 */
import {
  MAZE_PATH,
  MAZE_VIEWBOX,
  WORDMARK_PATH,
  WORDMARK_VIEWBOX,
} from "./maze";

type Tone = "auto" | "light" | "dark";

const toneColors = (tone: Tone) =>
  tone === "light"
    ? { mark: "#F6F8EE", text: "#F6F8EE" }
    : tone === "dark"
      ? { mark: "#122906", text: "#122906" }
      : { mark: "var(--fg)", text: "var(--fg)" };

const MARK_RATIO = 61 / 68;
const WORDMARK_RATIO = 22 / 119;

/** Maze monogram only. `size` is the rendered width in px. */
export function LogoIcon({
  size = 32,
  tone = "auto",
  className,
}: {
  size?: number;
  tone?: Tone;
  className?: string;
}) {
  const c = toneColors(tone);
  return (
    <svg
      width={size}
      height={Math.round(size * MARK_RATIO)}
      viewBox={MAZE_VIEWBOX}
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ color: c.mark }}
    >
      <path d={MAZE_PATH} fill="currentColor" />
    </svg>
  );
}

/** Custom vector wordmark. `size` is the rendered width in px. */
export function WordmarkIcon({
  size = 56,
  tone = "auto",
  className,
}: {
  size?: number;
  tone?: Tone;
  className?: string;
}) {
  const c = toneColors(tone);
  return (
    <svg
      width={size}
      height={Math.round(size * WORDMARK_RATIO)}
      viewBox={WORDMARK_VIEWBOX}
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ color: c.text }}
    >
      <path d={WORDMARK_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

/**
 * Horizontal lockup: maze mark + custom wordmark.
 * Proportions follow the brand sheet: wordmark width = 1.75 × mark width.
 */
export function Logo({
  tone = "auto",
  size = 30,
  iconClass,
  wordClass,
  className = "",
}: {
  tone?: Tone;
  size?: number;
  /** Responsive overrides for the mark (CSS beats the width/height attributes). */
  iconClass?: string;
  /** Responsive overrides for the wordmark. */
  wordClass?: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoIcon size={size} tone={tone} className={iconClass} />
      <WordmarkIcon
        size={Math.round(size * 1.75)}
        tone={tone}
        className={wordClass ?? "h-auto"}
      />
      <span className="sr-only">ELIANO — home</span>
    </span>
  );
}
