import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { colors } from '@/src/theme/tokens';

export type IconName = 'home' | 'watch' | 'search' | 'user' | 'back' | 'chevronLeft' | 'chevronRight' | 'play' | 'share';

// Hand-drawn Lucide-style icons. Swap for lucide-react-native later if you prefer.
function shape(name: IconName, color: string) {
  switch (name) {
    case 'home':
      return <Path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />;
    case 'watch':
      return (
        <>
          <Rect x="3" y="5" width="18" height="14" rx="3" />
          <Path d="M10 9l5 3-5 3z" />
        </>
      );
    case 'search':
      return (
        <>
          <Circle cx="11" cy="11" r="7" />
          <Path d="M20 20l-4-4" />
        </>
      );
    case 'user':
      return (
        <>
          <Circle cx="12" cy="8" r="4" />
          <Path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
        </>
      );
    case 'back':
    case 'chevronLeft':
      return <Path d="M15 5l-7 7 7 7" />;
    case 'chevronRight':
      return <Path d="M9 5l7 7-7 7" />;
    case 'play':
      return <Path d="M7 4l13 8-13 8z" fill={color} stroke="none" />;
    case 'share':
      return (
        <>
          <Circle cx="18" cy="5" r="2.5" />
          <Circle cx="6" cy="12" r="2.5" />
          <Circle cx="18" cy="19" r="2.5" />
          <Path d="M8.2 10.9l7.6-4.3M8.2 13.1l7.6 4.3" />
        </>
      );
  }
}

export function Icon({ name, size = 22, color = colors.text }: { name: IconName; size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
      {shape(name, color)}
    </Svg>
  );
}
