import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { colors, fonts } from '@/src/theme/tokens';
import { Icon } from '@/src/components/ui/Icon';
import { Screen } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';

export default function SearchScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <Screen>
      <View style={styles.row}>
        <View style={styles.field}>
          <Icon name="search" size={18} color={colors.muted} />
          <TextInput
            autoFocus
            placeholder={t('home.search')}
            placeholderTextColor={colors.muted}
            accessibilityLabel={t('home.search')}
            style={styles.input}
          />
        </View>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={{ height: 44, justifyContent: 'center' }}>
          <Text style={{ fontFamily: fonts.semibold, color: colors.primary }}>{t('common.cancel')}</Text>
        </Pressable>
      </View>
      <View style={{ padding: 16 }}>
        <Text muted>Recent searches, trending teams, and results grouped by Teams, Leagues, Players, and Matches go here.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingTop: 12 },
  field: {
    flex: 1,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    backgroundColor: colors.card,
    borderColor: colors.primary,
    borderWidth: 1,
    borderRadius: 22,
  },
  input: { flex: 1, color: colors.text, fontFamily: fonts.body, fontSize: 14 },
});
