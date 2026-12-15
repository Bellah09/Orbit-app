import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors, fonts } from '@/src/theme/tokens';
import { Text } from './Text';

type Variant = 'live' | 'neutral' | 'outline' | 'sponsored';

const box: Record<Variant, ViewStyle> = {
  live: { backgroundColor: colors.primary },
  neutral: { backgroundColor: colors.secondary },
  outline: { borderWidth: 1, borderColor: colors.outline },
  sponsored: { backgroundColor: 'rgba(43,255,136,0.12)' },
};
const ink: Record<Variant, string> = {
  live: colors.primaryText,
  neutral: colors.text,
  outline: colors.muted,
  sponsored: colors.primary,
};

export function Badge({ label, variant = 'neutral' }: { label: string; variant?: Variant }) {
  return (
    <View style={[styles.base, box[variant]]}>
      <Text style={{ fontFamily: fonts.bold, fontSize: 11, letterSpacing: 0.5, color: ink[variant] }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { height: 22, paddingHorizontal: 9, borderRadius: 11, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start' },
});
