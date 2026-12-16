import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { colors, fonts } from '@/theme/tokens';
import { useMatch, useMatchEvents, useMatchInfo, useMatchStats } from '@/hooks/useFootball';
import { Crest } from '@/components/ui/Crest';
import { Text } from '@/components/ui/Text';
import { DetailShell, PlaceholderPanel } from '@/components/DetailShell';
import { InfoCard } from '@/components/match/InfoCard';
import { StatBar } from '@/components/match/StatBar';
import { Timeline } from '@/components/match/Timeline';
import { VideoSection } from '@/components/match/VideoSection';

function DetailsTab({ id }: { id: string }) {
  const { t } = useTranslation();
  const events = useMatchEvents(id);
  const info = useMatchInfo(id);
  return (
    <View style={{ gap: 20 }}>
      <VideoSection />
      <View>
        <Text variant="heading" style={{ marginBottom: 8 }}>
          {t('match.timeline')}
        </Text>
        <Timeline events={events.data ?? []} />
      </View>
      <View>
        <Text variant="heading" style={{ marginBottom: 8 }}>
          {t('match.info')}
        </Text>
        {info.data ? <InfoCard info={info.data} /> : null}
      </View>
    </View>
  );
}

function StatsTab({ id }: { id: string }) {
  const { t } = useTranslation();
  const stats = useMatchStats(id);
  const rows = stats.data ?? [];
  if (rows.length === 0) return <Text muted>{t('match.noStats')}</Text>;
  return (
    <View>
      <Text variant="heading" style={{ marginBottom: 12 }}>
        {t('match.stats')}
      </Text>
      {rows.map((r) => (
        <StatBar key={r.label} row={r} />
      ))}
    </View>
  );
}

export default function MatchScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const matchId = String(id);
  const { data: m } = useMatch(matchId);

  const header = m ? (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 }}>
      <View style={{ alignItems: 'center', gap: 6, width: 90 }}>
        <Crest color={m.home.color} name={m.home.name} size={40} />
        <Text variant="strong">{m.home.name}</Text>
      </View>
      <View style={{ alignItems: 'center' }}>
        <Text style={{ fontFamily: fonts.display, fontSize: 44, lineHeight: 44 }}>
          {m.homeScore ?? '–'} – {m.awayScore ?? '–'}
        </Text>
        {m.status === 'live' ? (
          <Text color={colors.primary} variant="strong">
            {m.minute}’
          </Text>
        ) : null}
      </View>
      <View style={{ alignItems: 'center', gap: 6, width: 90 }}>
        <Crest color={m.away.color} name={m.away.name} size={40} />
        <Text variant="strong">{m.away.name}</Text>
      </View>
    </View>
  ) : null;

  return (
    <DetailShell
      title={m?.leagueName ?? 'Match'}
      subtitle={m?.country}
      tabs={['Details', 'Stats', 'Lineups', 'Standings']}
      header={header}
      render={(tab) => {
        if (tab === 'Details') return <DetailsTab id={matchId} />;
        if (tab === 'Stats') return <StatsTab id={matchId} />;
        return <PlaceholderPanel name={tab} />;
      }}
    />
  );
}
