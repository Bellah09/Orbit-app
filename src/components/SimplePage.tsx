import { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, radius } from '@/src/theme/tokens';
import { Icon } from '@/src/components/ui/Icon';
import { Screen } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';

export function SimplePage({ title, note, children }: { title: string; note?: string; children?: ReactNode }) {
  const router = useRouter();
  return (
    <Screen>
      <View style={styles.bar}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={() => router.back()} style={styles.back}>
          <Icon name="back" />
        </Pressable>
        <Text variant="title">{title}</Text>
      </View>
      <View style={{ padding: 16, gap: 12 }}>
        {note ? <Text muted>{note}</Text> : null}
        {children}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, height: 60 },
  back: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
  },
});
