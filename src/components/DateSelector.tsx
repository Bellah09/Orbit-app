import { Pressable, StyleSheet, View } from 'react-native';
import { colors, fonts } from '@/src/theme/tokens';
import { addDays, DAY_NAMES, MONTH_NAMES } from '@/src/data/dates';
import { Icon } from '@/src/components/ui/Icon';
import { Text } from '@/src/components/ui/Text';

function label(offset: number): string {
  if (offset === 0) return 'TODAY';
  if (offset === -1) return 'YESTERDAY';
  if (offset === 1) return 'TOMORROW';
  return DAY_NAMES[addDays(new Date(), offset).getDay()];
}
function dateText(offset: number): string {
  const d = addDays(new Date(), offset);
  return `${d.getDate()} ${MONTH_NAMES[d.getMonth()]}`;
}

export function DateSelector({ offset, onChange }: { offset: number; onChange: (n: number) => void }) {
  const side = (o: number) => (
    <Pressable accessibilityRole="button" onPress={() => onChange(o)} style={styles.side}>
      <Text style={{ fontFamily: fonts.medium, fontSize: 10, color: colors.muted }}>{label(o)}</Text>
      <Text style={{ fontFamily: fonts.medium, fontSize: 14, color: colors.muted }}>{dateText(o)}</Text>
    </Pressable>
  );
  const chevron = (name: 'chevronLeft' | 'chevronRight', to: number, a11y: string) => (
    <Pressable accessibilityRole="button" accessibilityLabel={a11y} onPress={() => onChange(to)} style={styles.chevron}>
      <Icon name={name} size={20} />
    </Pressable>
  );
  return (
    <View style={styles.wrap}>
      {chevron('chevronLeft', offset - 1, 'Previous day')}
      {side(offset - 1)}
      <View accessibilityState={{ selected: true }} style={styles.center}>
        <Text style={{ fontFamily: fonts.semibold, fontSize: 10, letterSpacing: 0.6, color: colors.primary }}>{label(offset)}</Text>
        <Text style={{ fontFamily: fonts.display, fontSize: 20, lineHeight: 20 }}>{dateText(offset)}</Text>
      </View>
      {side(offset + 1)}
      {chevron('chevronRight', offset + 1, 'Next day')}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 60,
    marginHorizontal: 16,
    paddingHorizontal: 4,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 18,
  },
  chevron: { width: 40, height: 44, alignItems: 'center', justifyContent: 'center' },
  side: { flex: 1, height: 48, alignItems: 'center', justifyContent: 'center', gap: 2 },
  center: {
    flex: 1.3,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.primary,
  },
});
