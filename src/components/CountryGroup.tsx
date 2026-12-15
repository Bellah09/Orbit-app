import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, space } from '@/src/theme/tokens';
import { Match } from '@/src/data/types';
import { Text } from '@/src/components/ui/Text';
import { MatchRow } from './MatchRow';

export function CountryGroup({ country, leagueId, leagueName, matches }: { country: string; leagueId: string; leagueName: string; matches: Match[] }) {
  const router = useRouter();
  return (
    <View style={{ marginTop: space.md }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${country} ${leagueName}`}
        onPress={() => router.push({ pathname: '/league/[id]', params: { id: leagueId } })}
        style={styles.header}
      >
        <View style={styles.flag} />
        <Text variant="strong">{country}</Text>
        <Text variant="caption">{leagueName}</Text>
      </Pressable>
      <View style={{ gap: 8 }}>
        {matches.map((m) => (
          <MatchRow key={m.id} match={m} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { height: 32, flexDirection: 'row', alignItems: 'center', gap: 8 },
  flag: { width: 16, height: 16, borderRadius: 8, backgroundColor: colors.outline },
});
