import { Redirect } from 'expo-router';

import AppTabs from '@/components/app-tabs';
import { useCareStore } from '@/features/care/store/care-store';

export default function TabsLayout() {
  const needsWelcome = useCareStore((s) => !s.settings.onboarded && s.profiles.length === 0);
  if (needsWelcome) return <Redirect href="/welcome" />;
  return <AppTabs />;
}
