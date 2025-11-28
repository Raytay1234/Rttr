import React, { useMemo } from "react";

export default function Sparkline({
  data = [],
  width = 100,
  height = 30,
  color = "#34D399",
  strokeWidth = 2,
  fill = false,          // optional filled graph
  smoothing = false      // optional curve smoothing
}) {
  const points = useMemo(() => {
    if (!data || data.length <= 1) return "";

    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    return data
      .map((val, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * height;
        return `${x},${y}`;
      })
      .join(" ");
  }, [data, width, height]);

  if (!points) return null;

  return (
    <svg width={width} height={height} className="overflow-visible">
      {/* Filled area */}
      {fill && (
        <polyline
          points={`${points} ${width},${height} 0,${height}`}
          fill={color + "33"} 
          stroke="none"
        />
      )}

      {/* Line */}
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={smoothing ? "transition-all duration-300" : ""}
      />
    </svg>
  );
}
