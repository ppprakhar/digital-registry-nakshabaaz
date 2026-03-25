
interface Props {
  x: number;
  y: number;
  width: number;
  height: number;
  northLen: number;
  southLen: number;
  eastWidth: number;
  westWidth: number;
}

export default function PlotShape({
  x,
  y,
  width,
  height,
  northLen,
  southLen,
  eastWidth,
  westWidth,
}: Props) {
  const hasData = northLen > 0 || southLen > 0 || eastWidth > 0 || westWidth > 0;

  if (!hasData) {
    return (
      <rect x={x} y={y} width={width} height={height} fill="#f0f0f0" stroke="black" strokeWidth="2" />
    );
  }

  const scaleX = width / Math.max(eastWidth, westWidth, 1);
  const scaleY = height / Math.max(northLen, southLen, 1);
  const scale = Math.min(scaleX, scaleY, 1);

  const w = Math.max(eastWidth, westWidth) * scale;
  const h = Math.max(northLen, southLen) * scale;

  const cx = x + width / 2;
  const cy = y + height / 2;

  const px = cx - w / 2;
  const py = cy - h / 2;

  const nw = northLen * scale;
  const sw = southLen * scale;
  const ew = eastWidth * scale;
  const ww = westWidth * scale;

  const points = [
    `${px},${py}`,
    `${px + nw},${py}`,
    `${px + sw + (nw - sw) / 2 + (sw - nw) / 2 + ew - ew},${py + ew}`,
    `${px},${py + ww}`,
  ];

  const topLeft = { x: px, y: py };
  const topRight = { x: px + nw, y: py };
  const bottomRight = { x: px + sw, y: py + Math.min(ew, ww) };
  const bottomLeft = { x: px, y: py + Math.min(ew, ww) };

  const polyPoints = `${topLeft.x},${topLeft.y} ${topRight.x},${topRight.y} ${bottomRight.x},${bottomRight.y} ${bottomLeft.x},${bottomLeft.y}`;

  void points;

  return (
    <polygon
      points={polyPoints}
      fill="#fffbeb"
      stroke="black"
      strokeWidth="2"
    />
  );
}
