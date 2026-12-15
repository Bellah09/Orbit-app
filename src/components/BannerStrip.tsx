import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { colors, fonts, radius } from '@/src/theme/tokens';
import { Match } from '@/src/data/types';
import { Badge } from '@/src/components/ui/Badge';
import { Crest } from '@/src/components/ui/Crest';
import { Text } from '@/src/components/ui/Text';

type Item = { kind: 'match'; match: Match } | { kind: 'sponsor' };

export function BannerStrip({ matches }: { matches: Match[] }) {
  const router = useRouter();
  const { t } = useTranslation();
  const items: Item[] = [
    ...matches.filter((m) => m.status === 'live').map((m): Item => ({ kind: 'match', match: m })),
    ...matches.filter((m) => m.featured && m.status !== 'live').map((m): Item => ({ kind: 'match', match: m })),
    { kind: 'sponsor' },
  ];
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={items}
      keyExtractor={(it, i) => (it.kind === 'match' ? it.match.id : `sponsor-${i}`)}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
      snapToInterval={168}
      decelerationRate="fast"
      renderItem={({ item }) =>
        item.kind === 'sponsor' ? (
          <View style={styles.banner}>
            <Badge label="SPONSORED" variant="sponsored" />
            <View>
              <Text variant="strong">[SPONSOR]</Text>
              <Text variant="caption">Match of the day</Text>
            </View>
          </View>
        ) : (
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push({ pathname: '/match/[id]', params: { id: item.match.id } })}
            style={styles.banner}
          >
            <View style={styles.top}>
              {item.match.status === 'live' ? (
                <Badge label={`${t('common.live')} ${item.match.minute}’`} variant="live" />
              ) : (
                <Badge label={item.match.kickoff} variant="outline" />
              )}
              <Text variant="caption">{item.match.country.slice(0, 3).toUpperCase()}</Text>
            </View>
            <View style={{ gap: 6 }}>
              {[item.match.home, item.match.away].map((tm, i) => (
                <View key={tm.id} style={styles.line}>
                  <Crest color={tm.color} name={tm.name} size={14} />
                  <Text numberOfLines={1} style={{ flex: 1, fontFamily: fonts.medium, fontSize: 13 }}>
                    {tm.name}
                  </Text>
                  <Text style={{ fontFamily: fonts.display, fontSize: 16 }}>
                    {(i === 0 ? item.match.homeScore : item.match.awayScore) ?? '–'}
                  </Text>
                </View>
              ))}
            </View>
          </Pressable>
        )
      }
    />
  );
}

const styles = StyleSheet.create({
  banner: {
    width: 160,
    height: 96,
    padding: 10,
    justifyContent: 'space-between',
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#0F1A14',
  },
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  line: { flexDirection: 'row', alignItems: 'center', gap: 6 },
});
