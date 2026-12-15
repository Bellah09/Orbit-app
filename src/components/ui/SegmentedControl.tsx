import { Pressable, StyleSheet, View } from 'react-native';
import { colors, fonts, radius } from '@/src/theme/tokens';
import { Text } from './Text';

type Props = { options: string[]; value: string; onChange: (v: string) => void };

export function SegmentedControl({ options, value, onChange }: Props) {
  return (
    <View style={styles.wrap}>
      {options.map((o) => {
        const active = o === value;
        return (
          <Pressable
            key={o}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(o)}
            style={[styles.item, active && { backgroundColor: colors.secondary }]}
          >
            <Text style={{ fontFamily: fonts.semibold, fontSize: 13, color: active ? colors.text : colors.muted }}>{o}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', padding: 4, gap: 4, backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1, borderRadius: radius.lg },
  item: { flex: 1, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});
