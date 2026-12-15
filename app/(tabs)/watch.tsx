import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors, fonts, radius } from '@/src/theme/tokens';
import { useHighlights, useStreams } from '@/src/hooks/useFootball';
import { AppHeader } from '@/src/components/AppHeader';
import { Badge } from '@/src/components/ui/Badge';
import { Icon } from '@/src/components/ui/Icon';
import { Screen } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';

const FILTERS = ['All', 'Live', 'Highlights', 'Replays'];

export default function WatchScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState('All');
  const highlights = useHighlights();
  const streams = useStreams();

  const showHighlights = filter === 'All' || filter === 'Highlights';
  const list = (streams.data ?? []).filter((s) => {
    if (filter === 'Live') return s.live;
    if (filter === 'Replays') return s.meta.startsWith('Replay');
    if (filter === 'Highlights') return false;
    return true;
  });

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}>
        <AppHeader />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips} style={{ flexGrow: 0 }}>
          {FILTERS.map((f) => {
            const active = f === filter;
            return (
              <Pressable
                key={f}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => setFilter(f)}
                style={[styles.chip, active ? { backgroundColor: colors.primary, borderColor: colors.primary } : null]}
              >
                <Text style={{ fontFamily: fonts.semibold, fontSize: 13, color: active ? colors.primaryText : colors.text }}>{f}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {showHighlights ? (
          <View style={{ marginTop: 20 }}>
            <Text variant="heading" style={styles.h2}>
              {t('watch.highlights')}
            </Text>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={highlights.data ?? []}
              keyExtractor={(h) => h.id}
              contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
              renderItem={({ item }) => (
                <Pressable accessibilityRole="button" style={{ width: 240, gap: 8 }}>
                  <View style={styles.thumb169}>
                    <Icon name="play" size={28} color={colors.primary} />
                  </View>
                  <Text variant="strong" style={{ fontFamily: fonts.medium }}>
                    {item.title}
                  </Text>
                  <Text variant="caption">{item.subtitle}</Text>
                </Pressable>
              )}
            />
          </View>
        ) : null}

        {filter !== 'Highlights' ? (
          <View style={{ marginTop: 20, paddingHorizontal: 16, gap: 12 }}>
            <Text variant="heading">{t('watch.liveUpcoming')}</Text>
            {list.map((s) => (
              <Pressable
                key={s.id}
                accessibilityRole="button"
                onPress={() => router.push({ pathname: '/match/[id]', params: { id: s.matchId } })}
                style={styles.row}
              >
                <View style={styles.thumbSmall}>
                  <Icon name="play" size={24} color={colors.primary} />
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  {s.live ? <Badge label={t('common.live')} variant="live" /> : null}
                  <Text variant="strong" style={{ fontFamily: fonts.medium }}>
                    {s.title}
                  </Text>
                  <Text variant="caption">{s.meta}</Text>
                </View>
              </Pressable>
            ))}
            <Text variant="caption">{t('watch.attribution')}</Text>
          </View>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chips: { paddingHorizontal: 16, gap: 8, marginTop: 4 },
  chip: { height: 36, paddingHorizontal: 16, borderRadius: 18, borderWidth: 1, borderColor: colors.outline, justifyContent: 'center' },
  h2: { paddingHorizontal: 16, marginBottom: 10 },
  thumb169: {
    height: 135,
    borderRadius: radius.lg,
    backgroundColor: colors.secondary,
    borderColor: colors.border,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  thumbSmall: {
    width: 120,
    height: 68,
    borderRadius: 10,
    backgroundColor: colors.secondary,
    borderColor: colors.border,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
