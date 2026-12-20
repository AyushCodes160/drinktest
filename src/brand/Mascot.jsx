import { MASCOT_D, MASCOT_H, MASCOT_W } from './mascotPath';

// The bear mascot as inline SVG. Fills with the current text color, so set color via className.
export default function Mascot({ height = 28, className = '', title }) {
  return (
    <svg
      viewBox={`0 0 ${MASCOT_W} ${MASCOT_H}`}
      height={height}
      width={(height * MASCOT_W) / MASCOT_H}
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g transform={`translate(0 ${MASCOT_H}) scale(0.1 -0.1)`} fill="currentColor">
        <path d={MASCOT_D} />
      </g>
    </svg>
  );
}
