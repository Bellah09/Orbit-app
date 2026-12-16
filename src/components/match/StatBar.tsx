import { StyleSheet, View } from 'react-native';
import { colors, fonts } from '@/theme/tokens';
import { StatRow } from '@/data/types';
import { Text } from '@/components/ui/Text';

export function StatBar({ row }: { row: StatRow }) {
  return (
    <View
      style={{ marginBottom: 14 }}
      accessible
      accessibilityLabel={`${row.label}: ${row.home} to ${row.away}`}
    >
      <View style={styles.top}>
        <Text style={styles.value}>{row.home}</Text>
        <Text variant="caption">{row.label}</Text>
        <Text style={styles.value}>{row.away}</Text>
      </View>
      <View style={styles.track}>
        <View style={{ width: `${row.homeShare}%`, backgroundColor: colors.primary }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  value: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
  track: { marginTop: 6, flexDirection: 'row', height: 4, borderRadius: 2, overflow: 'hidden', backgroundColor: colors.outline },
});
