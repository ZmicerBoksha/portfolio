import type { Project } from '../data/projects';

/**
 * Abstract, clearly conceptual cover illustrations.
 * These are NOT product screenshots.
 */
export default function ProjectCover({ variant }: { variant: Project['cover'] }) {
  return (
    <div className="project-cover">
      <svg viewBox="0 0 480 360" role="img" aria-label="Abstract conceptual illustration" preserveAspectRatio="xMidYMid slice">
        <rect width="480" height="360" fill="#10101a" />
        {variant === 'aperture' && <ApertureCover />}
        {variant === 'frames' && <FramesCover />}
        {variant === 'grid' && <GridCover />}
        {variant === 'waveform' && <WaveformCover />}
      </svg>
    </div>
  );
}

function ApertureCover() {
  const cx = 240;
  const cy = 180;
  return (
    <g fill="none" stroke="#8286f4">
      {[130, 96, 62].map((r, i) => (
        <circle key={r} cx={cx} cy={cy} r={r} strokeWidth={i === 1 ? 1.5 : 1} opacity={0.25 + i * 0.2} />
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const angle = (Math.PI / 3) * i;
        return (
          <line
            key={i}
            x1={cx + Math.cos(angle) * 62}
            y1={cy + Math.sin(angle) * 62}
            x2={cx + Math.cos(angle + 0.9) * 130}
            y2={cy + Math.sin(angle + 0.9) * 130}
            strokeWidth="1"
            opacity="0.5"
          />
        );
      })}
      <circle cx={cx} cy={cy} r="6" fill="#8286f4" stroke="none" />
    </g>
  );
}

function FramesCover() {
  return (
    <g fill="none">
      {[
        { x: 70, y: 90, o: 0.15 },
        { x: 110, y: 66, o: 0.3 },
        { x: 150, y: 42, o: 1 },
      ].map(({ x, y, o }) => (
        <rect key={x} x={x} y={y} width="240" height="180" rx="6" stroke="#8286f4" strokeWidth="1.5" opacity={o} />
      ))}
      <line x1="170" y1="200" x2="370" y2="200" stroke="#8286f4" strokeWidth="1" opacity="0.5" />
      <circle cx="190" cy="82" r="4" fill="#8286f4" opacity="0.9" />
    </g>
  );
}

function GridCover() {
  const cells: Array<[number, number]> = [
    [1, 1],
    [3, 0],
    [4, 2],
    [2, 3],
    [5, 4],
  ];
  return (
    <g>
      {Array.from({ length: 6 }, (_, col) =>
        Array.from({ length: 5 }, (_, row) => {
          const active = cells.some(([c, r]) => c === col && r === row);
          return (
            <rect
              key={`${col}-${row}`}
              x={80 + col * 64}
              y={60 + row * 52}
              width="48"
              height="38"
              rx="4"
              fill={active ? '#8286f4' : 'none'}
              opacity={active ? 0.75 : 1}
              stroke="#8286f4"
              strokeWidth="1"
              strokeOpacity={active ? 0 : 0.22}
            />
          );
        }),
      )}
    </g>
  );
}

function WaveformCover() {
  const heights = [18, 34, 52, 78, 46, 92, 60, 110, 74, 40, 88, 56, 30, 66, 44, 24];
  return (
    <g fill="#8286f4">
      {heights.map((h, i) => (
        <rect key={i} x={72 + i * 22} y={180 - h / 2} width="8" height={h} rx="4" opacity={0.35 + (h / 110) * 0.6} />
      ))}
      <line x1="60" y1="180" x2="428" y2="180" stroke="#8286f4" strokeWidth="1" opacity="0.3" />
    </g>
  );
}