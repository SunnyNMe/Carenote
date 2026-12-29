import { useEffect } from 'react';
import { View } from 'react-native';
import { Presets } from 'react-native-pulsar';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { Image } from '@/components/image';
import { PillButton } from '@/components/pill-button';
import { Txt } from '@/components/txt';
import { durations, easings, fadeIn, timing } from '@/lib/motion';

const turtle = require('@/assets/images/art/turtle.png');

/** One time only: the first sheet ever shared. The turtle rises in with a soft lift. */
export function FirstShareCelebration({ onDone }: { onDone: () => void }) {
  const rise = useSharedValue(40);
  const tilt = useSharedValue(-6);

  useEffect(() => {
    rise.set(withTiming(0, { duration: durations.draw, easing: easings.enter }));
    tilt.set(withDelay(durations.base, withTiming(0, timing.move)));
    Presets.System.notificationSuccess();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const turtleStyle = useAnimatedStyle(() => ({ transform: [{ translateY: rise.get() }, { rotate: `${tilt.get()}deg` }] }));

  return (
    <Animated.View entering={fadeIn} className="absolute inset-0 bg-background/95 items-center justify-center px-8 gap-6">
      <Animated.View style={turtleStyle}>
        <Image source={turtle} className="w-60 h-37.5" contentFit="contain" accessibilityIgnoresInvertColors />
      </Animated.View>
      <View className="gap-2 items-center">
        <Txt variant="display" className="text-center" accessibilityRole="header">
          First sheet shared
        </Txt>
        <Txt variant="subtitle" className="text-muted text-center">
          You’ve handed over everything they need to know. Next time, duplicate this one from History and change only
          what’s new.
        </Txt>
      </View>
      <PillButton label="Done" tone="solid" onPress={onDone} className="self-stretch" />
    </Animated.View>
  );
}
