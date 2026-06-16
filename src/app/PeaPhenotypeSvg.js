export default function PeaPhenotypeSvg({ fenotipo, size = 180 }) {
  const isLiscio = fenotipo.includes("liscio");
  const isGiallo = fenotipo.includes("giallo");

  const fill = isGiallo ? "#f2c94c" : "#3fa34d";

  return (
    <svg width={size} height={size} viewBox="0 0 180 180" role="img">
      <title>{fenotipo}</title>

      {isLiscio ? (
        <circle
          cx="90"
          cy="82"
          r="48"
          fill={fill}
          stroke="#222"
          strokeWidth="4"
        />
      ) : (
        <path
          d="M91 35 C120 35 143 55 138 82 C151 105 126 134 96 128 C74 145 40 126 46 96 C28 73 52 38 91 35Z"
          fill={fill}
          stroke="#222"
          strokeWidth="4"
        />
      )}

      <ellipse cx="72" cy="64" rx="10" ry="7" fill="rgba(255,255,255,0.45)" />

      {size >= 120 && (
        <text
          x="90"
          y="160"
          textAnchor="middle"
          fontSize="15"
          fontFamily="system-ui, sans-serif"
          fontWeight="700"
        >
          {fenotipo}
        </text>
      )}
    </svg>
  );
}
