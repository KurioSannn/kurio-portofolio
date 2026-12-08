function seededUnit(index: number, channel: number) {
  const value = Math.sin((index + 1) * 19.31 + channel * 91.73) * 43758.5453;
  return value - Math.floor(value);
}

const stars = Array.from({ length: 186 }, (_, index) => {
  const tone = seededUnit(index, 5);
  return {
    x: Number((seededUnit(index, 1) * 1440).toFixed(1)),
    y: Number((seededUnit(index, 2) * 900).toFixed(1)),
    radius: Number((.42 + seededUnit(index, 3) ** 1.8 * 1.38).toFixed(2)),
    opacity: Number((.32 + seededUnit(index, 4) * .56).toFixed(2)),
    color: tone > .62 ? "var(--ambient-star-gold)" : tone > .3 ? "var(--ambient-star-blue)" : "var(--ambient-star-white)",
    glint: index % 19 === 0,
  };
});

export function AmbientLiquidBackdrop() {
  return (
    <div className="ios-ambient-canvas" aria-hidden="true">
      <div className="ios-home-clouds" />
      <svg className="ios-ambient-stars" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {stars.map(({ x, y, radius, opacity, color, glint }, index) => (
          glint ? (
            <path key={index} d={`M ${x - 4.2} ${y} h 8.4 M ${x} ${y - 4.2} v 8.4`} stroke={color} strokeWidth=".8" opacity={opacity} />
          ) : (
            <circle key={index} cx={x} cy={y} r={radius} fill={color} opacity={opacity} />
          )
        ))}
      </svg>
    </div>
  );
}
