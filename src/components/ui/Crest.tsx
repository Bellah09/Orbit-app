import { View } from 'react-native';
import { fonts } from '@/src/theme/tokens';
import { Text } from './Text';

// Placeholder club badge: a coloured circle with the first letter.
// Replace with real, licensed crests later (see requirements section 6).
export function Crest({ color, name, size = 36 }: { color: string; name: string; size?: number }) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}
    >
      <Text style={{ fontFamily: fonts.display, fontSize: size / 2, color: '#FFFFFF' }}>{name.charAt(0)}</Text>
    </View>
  );
}
