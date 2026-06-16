export default function GameteSvg({ gamete, size = 84 }) {
  const allele1 = gamete[0];
  const allele2 = gamete[1];

  function getColor(allele) {
    if (allele === "L") return "#4F8EF7";
    if (allele === "l") return "#A9C7FF";

    if (allele === "G") return "#F2C94C";
    return "#A5D66F";
  }

  return (
    // Fix #8: added aria-label so screen readers can identify the gamete.
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={`Gamete ${gamete}`}
    >
      <rect
        x="8"
        y="8"
        width="84"
        height="84"
        rx="16"
        fill="#fafafa"
        stroke="#ddd"
      />

      <circle cx="35" cy="50" r="18" fill={getColor(allele1)} stroke="#222" />

      <circle cx="65" cy="50" r="18" fill={getColor(allele2)} stroke="#222" />

      <text
        x="35"
        y="56"
        textAnchor="middle"
        fontSize="18"
        fontFamily="Menlo, Consolas, monospace"
        fontWeight="700"
      >
        {allele1}
      </text>

      <text
        x="65"
        y="56"
        textAnchor="middle"
        fontSize="18"
        fontFamily="Menlo, Consolas, monospace"
        fontWeight="700"
      >
        {allele2}
      </text>
    </svg>
  );
}
