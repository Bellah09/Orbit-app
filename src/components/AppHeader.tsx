import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { colors } from '@/src/theme/tokens';
import { Icon } from '@/src/components/ui/Icon';
import { Text } from '@/src/components/ui/Text';
import { Logo } from './Logo';

export function AppHeader() {
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <View style={styles.row}>
      <Logo />
      <Pressable
        accessibilityRole="search"
        accessibilityLabel={t('home.search')}
        onPress={() => router.push('/search')}
        style={styles.search}
      >
        <Icon name="search" size={18} color={colors.muted} />
        <Text muted numberOfLines={1} style={{ flex: 1 }}>
          {t('home.search')}
        </Text>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel={t('common.profile')} onPress={() => router.push('/profile')} style={styles.profile}>
        <Icon name="user" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, height: 56 },
  search: {
    flex: 1,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 22,
  },
  profile: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
  },
});
