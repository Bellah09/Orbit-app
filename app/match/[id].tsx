import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { colors } from '@/src/theme/tokens';
import { useMatch } from '@/src/hooks/useFootball';
import { Crest } from '@/src/components/ui/Crest';
import { Text } from '@/src/components/ui/Text';
import { DetailShell, PlaceholderPanel } from '@/src/components/DetailShell';

export default function MatchScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: m } = useMatch(String(id));

  const header = m ? (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 }}>
      <View style={{ alignItems: 'center', gap: 6, width: 90 }}>
        <Crest color={m.home.color} name={m.home.name} size={40} />
        <Text variant="strong">{m.home.name}</Text>
      </View>
      <View style={{ alignItems: 'center' }}>
        <Text style={{ fontFamily: 'BarlowCondensed_700Bold', fontSize: 44, lineHeight: 44 }}>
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
      render={(tab) => <PlaceholderPanel name={tab} />}
    />
  );
}
