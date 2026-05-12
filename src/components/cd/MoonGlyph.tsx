type MoonGlyphProps = {
  /** Lunar phase in [0, 1]: 0/1 = new, 0.25 = first quarter, 0.5 = full, 0.75 = last quarter. */
  phase: number;
  /** Pixel size of the rendered SVG (square). */
  size?: number;
};

export function MoonGlyph({ phase, size = 120 }: MoonGlyphProps) {
  const r = size / 2 - 1;
  const cx = size / 2;
  const cy = size / 2;
  const p = ((phase % 1) + 1) % 1;
  const waxing = p < 0.5;
  const illum = waxing ? p * 2 : (1 - p) * 2;
  const crescent = illum < 0.5;
  const rx = r * Math.abs(1 - illum * 2);
  const outerSweep = 0;
  const termSweep = crescent ? 0 : 1;
  const path = [
    `M ${cx} ${cy - r}`,
    `A ${r} ${r} 0 0 ${outerSweep} ${cx} ${cy + r}`,
    `A ${rx} ${r} 0 0 ${termSweep} ${cx} ${cy - r}`,
    `Z`,
  ].join(" ");
  const transform = waxing ? "" : `translate(${size} 0) scale(-1 1)`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ display: "block" }}
    >
      <g transform={transform}>
        <circle cx={cx} cy={cy} r={r} fill="var(--text-primary)" />
        <path d={path} fill="var(--surface)" />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="var(--text-primary)"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}
