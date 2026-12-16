import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors } from '@/theme/tokens';
import { MatchInfo } from '@/data/types';
import { Text } from '@/components/ui/Text';

export function InfoCard({ info }: { info: MatchInfo }) {
  const { t } = useTranslation();
  const rows: [string, string][] = [
    [t('match.competition'), info.competition],
    [t('match.matchday'), info.matchday],
    [t('match.kickoff'), info.kickoff],
    [t('match.stadium'), info.stadium],
    [t('match.city'), info.city],
    [t('match.country'), info.country],
    [t('match.referee'), info.referee],
    [t('match.attendance'), info.attendance],
  ];
  return (
    <View style={styles.card}>
      {rows.map(([label, value], i) => (
        <View key={label} style={[styles.row, i > 0 && styles.divider]}>
          <Text muted>{label}</Text>
          <Text style={{ textAlign: 'right', flexShrink: 1 }}>{value}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
  },
  row: { minHeight: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  divider: { borderTopWidth: 1, borderTopColor: colors.border },
});
