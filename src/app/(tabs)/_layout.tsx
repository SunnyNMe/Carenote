import { Redirect } from 'expo-router';

import AppTabs from '@/components/app-tabs';
import { useGymStore } from '@/features/gym/store/gym-store';

export default function TabsLayout() {
  const onboarded = useGymStore((s) => s.onboarded);
  if (!onboarded) return <Redirect href="/welcome" />;
  return <AppTabs />;
}
