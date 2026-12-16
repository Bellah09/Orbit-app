import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors, fonts } from '@/theme/tokens';
import { MatchEvent } from '@/data/types';
import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { EventIcon } from './EventIcon';

type EventRow = Extract<MatchEvent, { type: 'event' }>;

function ScorePill({ score }: { score: string }) {
  return (
    <View style={styles.pill}>
      <Icon name="play" size={12} color={colors.primary} />
      <Text style={{ fontFamily: fonts.display, fontSize: 18, lineHeight: 20 }}>{score}</Text>
    </View>
  );
}

function Row({ e }: { e: EventRow }) {
  const home = e.side === 'home';
  const minute = (
    <Text key="min" style={[styles.minute, { textAlign: home ? 'left' : 'right' }]}>
      {e.minute}’
    </Text>
  );
  const icon = <EventIcon key="icon" kind={e.kind} />;
  const pill = e.score ? <ScorePill key="pill" score={e.score} /> : null;
  const main = (
    <Text key="main" style={styles.main} numberOfLines={1}>
      {e.main}
    </Text>
  );
  const second = e.secondary ? (
    <Text key="sec" style={styles.second} numberOfLines={1}>
      {e.secondary}
    </Text>
  ) : null;

  // Home rows: minute, icon, [score], main, secondary.  Away rows mirror that: secondary, main, [score], icon, minute.
  const parts = home ? [minute, icon, pill, main, second] : [second, main, pill, icon, minute];
  return <View style={[styles.row, { justifyContent: home ? 'flex-start' : 'flex-end' }]}>{parts}</View>;
}

export function Timeline({ events }: { events: MatchEvent[] }) {
  const { t } = useTranslation();
  if (events.length === 0) return <Text muted>{t('match.noEvents')}</Text>;
  return (
    <View>
      {events.map((e, i) => {
        if (e.type === 'ht') {
          return (
            <View key={`ht-${i}`} style={styles.ht}>
              <View style={[styles.bracket, styles.bracketLeft]} />
              <Text style={{ fontFamily: fonts.bold, fontSize: 13 }}>{e.label}</Text>
              <View style={[styles.bracket, styles.bracketRight]} />
            </View>
          );
        }
        if (e.type === 'added') {
          return (
            <View key={`ad-${i}`} style={styles.addedWrap}>
              <View style={styles.added}>
                <Text style={{ fontFamily: fonts.medium, fontSize: 13 }}>{e.label}</Text>
              </View>
            </View>
          );
        }
        return <Row key={`ev-${i}`} e={e} />;
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 },
  minute: { width: 34, fontFamily: fonts.bold, fontSize: 12, color: colors.text },
  main: { flexShrink: 1, fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
  second: { flexShrink: 1, fontFamily: fonts.body, fontSize: 14, color: colors.muted },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 30,
    paddingHorizontal: 12,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  ht: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 10, marginBottom: 8 },
  bracket: { flex: 1, height: 8, borderTopWidth: 1, borderColor: colors.muted },
  bracketLeft: { borderLeftWidth: 1 },
  bracketRight: { borderRightWidth: 1 },
  addedWrap: { alignItems: 'center', marginBottom: 6 },
  added: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, backgroundColor: colors.secondary },
});
