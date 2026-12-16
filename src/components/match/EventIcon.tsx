import { View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors } from '@/theme/tokens';

export type EventKind = 'goal' | 'yellow' | 'red' | 'sub' | 'foul';

export function EventIcon({ kind }: { kind: EventKind }) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={{ width: 20, height: 20, alignItems: 'center', justifyContent: 'center' }}
    >
      {kind === 'goal' ? (
        <Svg width={20} height={20} viewBox="0 0 24 24">
          <Circle cx="12" cy="12" r="10" fill={colors.text} />
          <Path d="M12 7l4 3-1.5 5h-5L8 10z" fill={colors.bg} />
        </Svg>
      ) : null}
      {kind === 'sub' ? (
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <Path d="M4 8h14M14 4l4 4-4 4" stroke="#2BD36E" />
          <Path d="M20 16H6M10 12l-4 4 4 4" stroke={colors.danger} />
        </Svg>
      ) : null}
      {kind === 'yellow' ? <View style={{ width: 11, height: 15, borderRadius: 2, backgroundColor: colors.warning }} /> : null}
      {kind === 'red' ? <View style={{ width: 11, height: 15, borderRadius: 2, backgroundColor: colors.danger }} /> : null}
      {kind === 'foul' ? (
        <View style={{ width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: colors.muted }} />
      ) : null}
    </View>
  );
}
