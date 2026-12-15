import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { FloatingTabBar } from '@/src/components/FloatingTabBar';

export default function TabsLayout() {
  const { t } = useTranslation();
  return (
    <Tabs tabBar={(props) => <FloatingTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: t('tabs.home') }} />
      <Tabs.Screen name="watch" options={{ title: t('tabs.watch') }} />
    </Tabs>
  );
}
