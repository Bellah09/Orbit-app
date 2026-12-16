import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors, radius } from '@/theme/tokens';
import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';

// Placeholder for the publisher's player. The real Scorebat embed (in a WebView) replaces the frame later.
// Rules (requirements section 6): show the publisher's player unchanged, load it only on tap,
// and never draw our own controls over it.
export function VideoSection() {
  const { t } = useTranslation();
  return (
    <View>
      <Text variant="heading">{t('match.watchLive')}</Text>
      <Text variant="caption" style={{ marginTop: 2, marginBottom: 10 }}>
        {t('match.watchLiveHint')}
      </Text>
      <View style={styles.frame} accessibilityLabel={t('match.watchLive')}>
        <View style={styles.play}>
          <Icon name="play" size={26} color="#E8ECEA" />
        </View>
      </View>
      <Text variant="caption" style={{ marginTop: 8 }}>
        {t('match.source')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    aspectRatio: 16 / 9,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#3A4A40',
    backgroundColor: '#0D1210',
    alignItems: 'center',
    justifyContent: 'center',
  },
  play: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
