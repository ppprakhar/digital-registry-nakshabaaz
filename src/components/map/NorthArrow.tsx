interface Props {
  x: number;
  y: number;
  size?: number;
  label?: string;
}

export default function NorthArrow({ x, y, size = 40, label = "उत्तर" }: Props) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <line x1="0" y1={size / 2} x2="0" y2={-size / 2} stroke="black" strokeWidth="1.5" />
      <polygon
        points={`0,${-size / 2} ${-size / 5},${-size / 6} ${size / 5},${-size / 6}`}
        fill="black"
      />
      <text x="0" y={size / 2 + 12} textAnchor="middle" fontSize="9" fontWeight="bold" fill="black">
        {label}
      </text>
    </g>
  );
}
