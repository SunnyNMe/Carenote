import Svg, { Circle, Path } from 'react-native-svg';

import { Palette } from '@/constants/theme';

interface StampProps {
  size: number;
  /** false draws the empty space waiting for a stamp. */
  filled?: boolean;
}

function scallopPath(cx: number, cy: number, r: number, bumps: number, depth: number): string {
  const points: string[] = [];
  const steps = bumps * 8;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const rr = r - depth + depth * Math.cos(a * bumps);
    points.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `M${points.join('L')}Z`;
}

const STAR = 'M50 27 L56.5 42.5 L73 43.5 L60.5 54 L64.5 70 L50 61.5 L35.5 70 L39.5 54 L27 43.5 L43.5 42.5 Z';

/** The sunny ink stamp: a scalloped seal with a star. */
export function Stamp({ size, filled = true }: StampProps) {
  if (!filled) {
    return (
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Circle cx={50} cy={50} r={44} fill={Palette.sunSoft} stroke={Palette.sun} strokeWidth={3} strokeDasharray="7 6" />
      </Svg>
    );
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Path d={scallopPath(50, 50, 48, 14, 3.5)} fill={Palette.sun} />
      <Circle cx={50} cy={50} r={36} fill="none" stroke={Palette.sunDeep} strokeWidth={3} />
      <Path d={STAR} fill={Palette.sunDeep} />
    </Svg>
  );
}
