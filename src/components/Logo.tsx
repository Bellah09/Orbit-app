import Svg, { Circle, Ellipse } from 'react-native-svg';
import { colors } from '@/src/theme/tokens';

// Placeholder logo: orbit ring and dot. Replace with the real logo file when available.
export function Logo({ size = 36 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 36 36" accessibilityLabel="Orbit">
      <Ellipse cx="18" cy="18" rx="15" ry="7" transform="rotate(-25 18 18)" fill="none" stroke={colors.primary} strokeWidth={2.5} />
      <Circle cx="18" cy="18" r="5.5" fill={colors.primary} />
      <Circle cx="30" cy="11" r="2.5" fill={colors.text} />
    </Svg>
  );
}
