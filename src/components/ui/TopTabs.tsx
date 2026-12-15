import { Pressable, ScrollView, StyleSheet } from 'react-native';
import { colors, fonts } from '@/src/theme/tokens';
import { Text } from './Text';

type Props = { tabs: string[]; value: string; onChange: (v: string) => void };

export function TopTabs({ tabs, value, onChange }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.content}>
      {tabs.map((t) => {
        const active = t === value;
        return (
          <Pressable
            key={t}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(t)}
            style={[styles.tab, { borderBottomColor: active ? colors.primary : 'transparent' }]}
          >
            <Text style={{ fontFamily: fonts.semibold, fontSize: 14, color: active ? colors.text : colors.muted }}>{t}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0, borderBottomWidth: 1, borderBottomColor: colors.border },
  content: { paddingHorizontal: 16 },
  tab: { height: 44, paddingHorizontal: 14, justifyContent: 'center', borderBottomWidth: 2 },
});
