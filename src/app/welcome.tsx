import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { Stamp } from '@/components/stamp';
import { Txt } from '@/components/txt';
import { useGymStore } from '@/features/gym/store/gym-store';

export default function WelcomeScreen() {
  const finishWelcome = useGymStore((s) => s.finishWelcome);

  const start = () => {
    finishWelcome();
    router.replace('/');
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-6 pt-safe-offset-12 pb-safe-offset-6 gap-8 flex-grow">
      <View className="items-center gap-6 flex-1 justify-center">
        <View className="flex-row items-center gap-3" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Stamp size={72} filled={false} />
          <Stamp size={112} />
          <Stamp size={72} filled={false} />
        </View>
        <View className="gap-3">
          <Txt variant="display" className="text-center" accessibilityRole="header">
            Gym Buddy Stamps
          </Txt>
          <Txt variant="heading" className="text-center text-muted">
            Tap a machine, log it with big buttons, and get a stamp for every gym day.
          </Txt>
        </View>
      </View>
      <View className="gap-3">
        <BigButton label="Let's go" icon="arrow-forward" size="xl" onPress={start} />
        <Txt variant="meta" className="text-center text-muted">
          No sign-up. Everything stays on this phone.
        </Txt>
      </View>
    </ScrollView>
  );
}
