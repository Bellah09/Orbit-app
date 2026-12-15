import { useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/theme/tokens';
import { addDays, toDateKey } from '@/src/data/dates';
import { Match } from '@/src/data/types';
import { useMatches } from '@/src/hooks/useFootball';
import { AppHeader } from '@/src/components/AppHeader';
import { BannerStrip } from '@/src/components/BannerStrip';
import { CountryGroup } from '@/src/components/CountryGroup';
import { DateSelector } from '@/src/components/DateSelector';
import { Screen } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';

type Group = { key: string; country: string; leagueId: string; leagueName: string; matches: Match[] };

export default function HomeScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [offset, setOffset] = useState(0);
  const today = useMatches(toDateKey(new Date()));
  const day = useMatches(toDateKey(addDays(new Date(), offset)));

  const groups = useMemo(() => {
    const map = new Map<string, Group>();
    for (const m of day.data ?? []) {
      const key = `${m.country}|${m.leagueId}`;
      const g = map.get(key) ?? { key, country: m.country, leagueId: m.leagueId, leagueName: m.leagueName, matches: [] };
      g.matches.push(m);
      map.set(key, g);
    }
    return Array.from(map.values());
  }, [day.data]);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}>
        <AppHeader />
        <View style={{ marginTop: 12 }}>
          <BannerStrip matches={today.data ?? []} />
        </View>
        <View style={{ marginTop: 12 }}>
          <DateSelector offset={offset} onChange={setOffset} />
        </View>
        <View style={{ paddingHorizontal: 16, marginTop: 4 }}>
          {day.isLoading ? (
            <ActivityIndicator color={colors.primary} style={{ marginTop: 32 }} />
          ) : groups.length === 0 ? (
            <Text muted style={{ marginTop: 32, textAlign: 'center' }}>
              {t('home.noMatches')}
            </Text>
          ) : (
            groups.map((g) => (
              <CountryGroup key={g.key} country={g.country} leagueId={g.leagueId} leagueName={g.leagueName} matches={g.matches} />
            ))
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}
