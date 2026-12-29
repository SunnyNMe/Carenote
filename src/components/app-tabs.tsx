import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useThemeColor } from 'heroui-native';

import { Palette } from '@/constants/theme';

// `disableAutomaticContentInsets` on EVERY Trigger: the screens' safe-area classes are the one inset mechanism.
export default function AppTabs() {
  const accent = useThemeColor('accent');
  return (
    <NativeTabs backgroundColor={Palette.card} tintColor={accent} labelStyle={{ fontSize: 12, fontWeight: '600' }}>
      <NativeTabs.Trigger name="index" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>Today</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="figure.walk" md="directions_walk" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="stamps" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>Stamps</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="star.circle.fill" md="stars" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="history" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>History</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="calendar" md="calendar_month" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="settings" disableAutomaticContentInsets>
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="gearshape.fill" md="settings" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
