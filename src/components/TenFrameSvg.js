// Draws a 2x5 ten-frame and fills the first `count` cells with dots (L→R, top→bottom)
export default function TenFrameSvg({
  count = 1,
  dotColor = "#8d7cf6",
  gridStroke = "#cfe8ff",
  gridFill = "#f2f9ff",
  cols = 5,
  rows = 2,
  w = 420, // width; scales the whole frame
  pad = 10, // inner padding inside the outer rect
}) {
  const max = Math.min(count, cols * rows);
  const cell = (w - pad * 2) / cols;
  const h = rows * cell + pad * 2;
  const r = cell * 0.32; // dot radius

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width="100%"
      height="auto"
      role="img"
      aria-label="ten frame"
    >
      {/* outer */}
      <rect x="0" y="0" width={w} height={h} fill="transparent" />
      {/* background panel */}
      <rect
        x={pad}
        y={pad}
        width={w - pad * 2}
        height={h - pad * 2}
        fill={gridFill}
        stroke={gridStroke}
        strokeWidth="3"
        rx="4"
      />
      {/* grid lines */}
      {[...Array(cols - 1)].map((_, i) => {
        const x = pad + (i + 1) * cell;
        return (
          <line
            key={`v${i}`}
            x1={x}
            y1={pad}
            x2={x}
            y2={h - pad}
            stroke={gridStroke}
            strokeWidth="3"
          />
        );
      })}
      <line
        x1={pad}
        y1={pad + cell}
        x2={w - pad}
        y2={pad + cell}
        stroke={gridStroke}
        strokeWidth="3"
      />
      {/* dots */}
      {Array.from({ length: max }).map((_, i) => {
        const row = Math.floor(i / cols);
        const col = i % cols;
        const cx = pad + col * cell + cell / 2;
        const cy = pad + row * cell + cell / 2;
        return <circle key={`d${i}`} cx={cx} cy={cy} r={r} fill={dotColor} />;
      })}
    </svg>
  );
}
