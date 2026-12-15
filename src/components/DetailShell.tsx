import { ReactNode, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius } from '@/src/theme/tokens';
import { Card } from '@/src/components/ui/Card';
import { Icon } from '@/src/components/ui/Icon';
import { Screen } from '@/src/components/ui/Screen';
import { Text } from '@/src/components/ui/Text';
import { TopTabs } from '@/src/components/ui/TopTabs';

type Props = {
  title: string;
  subtitle?: string;
  tabs: string[];
  header?: ReactNode;
  render: (tab: string) => ReactNode;
};

// Shared page layout for Match, League, Team, and Player:
// pinned back bar, optional header, tabs, and a scrolling body. The first tab opens first.
export function DetailShell({ title, subtitle, tabs, header, render }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState(tabs[0]);
  return (
    <Screen>
      <View style={styles.bar}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={() => router.back()} style={styles.back}>
          <Icon name="back" />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text variant="strong" numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? <Text variant="caption">{subtitle}</Text> : null}
        </View>
      </View>
      {header}
      <TopTabs tabs={tabs} value={tab} onChange={setTab} />
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 24 }}>{render(tab)}</ScrollView>
    </Screen>
  );
}

export function PlaceholderPanel({ name }: { name: string }) {
  return (
    <Card>
      <Text variant="heading">{name}</Text>
      <Text muted style={{ marginTop: 6 }}>
        This tab is a placeholder. Build it from the matching prototype screen.
      </Text>
    </Card>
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
