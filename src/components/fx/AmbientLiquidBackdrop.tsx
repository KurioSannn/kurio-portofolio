function seededUnit(index: number, channel: number) {
  const value = Math.sin((index + 1) * 19.31 + channel * 91.73) * 43758.5453;
  return value - Math.floor(value);
}

const stars = Array.from({ length: 80 }, (_, index) => ({
  x: Number((seededUnit(index, 1) * 1440).toFixed(1)),
  y: Number((seededUnit(index, 2) * 900).toFixed(1)),
  radius: Number((.45 + seededUnit(index, 3) ** 2 * .9).toFixed(2)),
  opacity: Number((.36 + seededUnit(index, 4) * .42).toFixed(2)),
}));

export function AmbientLiquidBackdrop() {
  return (
    <div className="ios-ambient-canvas" aria-hidden="true">
      <div className="ios-home-clouds" />
      <svg className="ios-ambient-stars" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {stars.map(({ x, y, radius, opacity }, index) => (
          <circle key={index} cx={x} cy={y} r={radius} fill="currentColor" opacity={opacity} />
        ))}
      </svg>
    </div>
  );
}
