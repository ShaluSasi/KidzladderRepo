// src/components/CountSvg.js
export default function CountSvg({
  count = 3, // 1..n (you use 1..3)
  kind = "circle", // "circle" | "square" | "triangle" | "rectangle"
  color = "#f2d64b",
  w = 260,
  h = 160,
}) {
  const items = Math.max(1, Math.min(count, 12));
  const gap = w / (items + 1);
  const size = Math.min(56, gap * 0.6);
  const y = h / 2;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width="100%"
      height="auto"
      role="img"
      aria-label={`${items} ${kind}s`}
    >
      {Array.from({ length: items }).map((_, i) => {
        const x = (i + 1) * gap;

        if (kind === "circle") {
          return <circle key={i} cx={x} cy={y} r={size / 2} fill={color} />;
        }

        if (kind === "square") {
          return (
            <rect
              key={i}
              x={x - size / 2}
              y={y - size / 2}
              width={size}
              height={size}
              fill={color}
              rx="4"
            />
          );
        }

        if (kind === "rectangle") {
          return (
            <rect
              key={i}
              x={x - size * 0.9}
              y={y - size * 0.5}
              width={size * 1.8}
              height={size}
              fill={color}
              rx="4"
            />
          );
        }

        // triangle
        return (
          <polygon
            key={i}
            points={`${x},${y - size / 2} ${x - size / 2},${y + size / 2} ${
              x + size / 2
            },${y + size / 2}`}
            fill={color}
          />
        );
      })}
    </svg>
  );
}
