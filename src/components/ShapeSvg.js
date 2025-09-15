export default function ShapeSvg({
  kind = "square", // "circle" | "square" | "rectangle" | "triangle"
  color = "#f2d64b",
  w = 220,
  h = 150,
}) {
  const cx = w / 2,
    cy = h / 2;
  const S = Math.min(w, h) * 0.6;

  return (
    <svg width={w} height={h} role="img" aria-label={kind}>
      {kind === "circle" && <circle cx={cx} cy={cy} r={S / 2} fill={color} />}
      {kind === "square" && (
        <rect x={cx - S / 2} y={cy - S / 2} width={S} height={S} fill={color} />
      )}
      {kind === "rectangle" && (
        <rect
          x={cx - S * 0.9}
          y={cy - S * 0.5}
          width={S * 1.8}
          height={S}
          fill={color}
          rx="4"
        />
      )}
      {kind === "triangle" && (
        <polygon
          points={`${cx},${cy - S / 2} ${cx - S / 2},${cy + S / 2} ${
            cx + S / 2
          },${cy + S / 2}`}
          fill={color}
        />
      )}
    </svg>
  );
}
