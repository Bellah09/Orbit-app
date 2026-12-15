import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, fonts, radius } from '@/src/theme/tokens';
import { Match } from '@/src/data/types';
import { Crest } from '@/src/components/ui/Crest';
import { Text } from '@/src/components/ui/Text';

function statusText(m: Match): string {
  if (m.status === 'live') return `${m.minute ?? ''}’`;
  if (m.status === 'finished') return 'FT';
  return m.kickoff;
}

export function MatchRow({ match }: { match: Match }) {
  const router = useRouter();
  const live = match.status === 'live';
  const score = (n: number | null) => (n === null ? '–' : String(n));
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${match.home.name} versus ${match.away.name}`}
      onPress={() => router.push({ pathname: '/match/[id]', params: { id: match.id } })}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.85 }]}
    >
      <Text style={{ width: 48, fontFamily: fonts.semibold, fontSize: 12, color: live ? colors.primary : colors.muted }}>
        {statusText(match)}
      </Text>
      <View style={styles.teams}>
        {[match.home, match.away].map((t) => (
          <View key={t.id} style={styles.team}>
            <Crest color={t.color} name={t.name} size={18} />
            <Text variant="strong" style={{ fontFamily: fonts.medium }}>
              {t.name}
            </Text>
          </View>
        ))}
      </View>
      <View style={styles.scores}>
        <Text style={[styles.score, { color: live ? colors.text : colors.muted }]}>{score(match.homeScore)}</Text>
        <Text style={[styles.score, { color: live ? colors.text : colors.muted }]}>{score(match.awayScore)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radius.lg,
  },
  teams: { flex: 1, gap: 8 },
  team: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  scores: { alignItems: 'flex-end', gap: 8 },
  score: { fontFamily: fonts.display, fontSize: 18, lineHeight: 18 },
});
