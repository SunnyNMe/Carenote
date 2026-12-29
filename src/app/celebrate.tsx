import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';

import { BigButton } from '@/components/big-button';
import { Stamp } from '@/components/stamp';
import { Txt } from '@/components/txt';
import { useGymStore } from '@/features/gym/store/gym-store';
import { cardFullMessage, celebrationMessage } from '@/features/gym/utils/messages';
import { valuesOf } from '@/features/gym/utils/format';
import { CARD_SIZE } from '@/features/gym/utils/seed';
import { stampCards } from '@/features/gym/utils/stamps';
import { playStampSound, successHaptic } from '@/lib/feedback';
import { durations, easings, timing } from '@/lib/motion';

/** The stamp presses down onto the card: it accelerates into the paper, like a real rubber stamp. */
const press = { duration: durations.gentle, easing: easings.exit };

export default function CelebrateScreen() {
  const params = useLocalSearchParams<{ entryID: string; newStamp: string; cardComplete: string }>();
  const entry = useGymStore((s) => s.entries.find((e) => e.id === params.entryID));
  const machine = useGymStore((s) => s.machines.find((m) => m.id === entry?.machineID));
  const entries = useGymStore((s) => s.entries);
  const cardRewards = useGymStore((s) => s.cardRewards);
  const reward = useGymStore((s) => s.settings.reward);
  const reduced = useReducedMotion();

  const newStamp = params.newStamp === '1';
  const cardComplete = params.cardComplete === '1';
  const [message] = useState(() => (entry && machine ? celebrationMessage(machine.kind, valuesOf(entry)) : 'Nicely done!'));
  const [fullMessage] = useState(() => cardFullMessage());

  const cards = stampCards(entries, cardRewards, reward);
  const card = cardComplete ? cards[cards.length - 2] : cards[cards.length - 1];
  const filled = card?.days.length ?? 0;
  const cardReward = card?.reward ?? '';

  const scale = useSharedValue(reduced ? 1 : 1.7);
  const rotate = useSharedValue(reduced ? -8 : -24);
  const opacity = useSharedValue(reduced ? 1 : 0);
  const ring = useSharedValue(0);
  const text = useSharedValue(reduced ? 1 : 0);

  useEffect(() => {
    const landAt = reduced ? 0 : 260;
    const landed = setTimeout(() => {
      successHaptic();
      playStampSound();
    }, landAt);
    if (!reduced) {
      opacity.set(withTiming(1, timing.enter));
      scale.set(withDelay(60, withTiming(1, press)));
      rotate.set(withDelay(60, withTiming(-8, press)));
      ring.set(withDelay(landAt, withTiming(1, { duration: durations.draw, easing: easings.enter })));
      text.set(withDelay(landAt, withTiming(1, timing.enter)));
    }
    return () => clearTimeout(landed);
  }, [reduced, opacity, scale, rotate, ring, text]);

  const stampStyle = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    transform: [{ scale: scale.get() }, { rotate: `${rotate.get()}deg` }],
  }));
  const ringStyle = useAnimatedStyle(() => ({
    opacity: (1 - ring.get()) * 0.6,
    transform: [{ scale: 0.9 + ring.get() * 0.6 }],
  }));
  const textStyle = useAnimatedStyle(() => ({ opacity: text.get() }));

  const close = () => router.back();
  const openCard = () => {
    router.back();
    router.navigate('/stamps');
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="flex-grow px-5 pt-safe-offset-8 pb-safe-offset-4 gap-6 justify-center">
      <View className="items-center justify-center h-64">
        {reduced ? null : <Animated.View className="absolute w-56 h-56 rounded-full bg-sun" style={ringStyle} />}
        <Animated.View style={stampStyle} accessible accessibilityLabel={newStamp ? 'New stamp' : 'Stamp'}>
          <Stamp size={200} filled />
        </Animated.View>
      </View>

      <Animated.View className="gap-3 items-center" style={textStyle}>
        <Txt variant="display" className="text-center" accessibilityRole="header">
          {message}
        </Txt>
        <Txt variant="body" className="text-muted text-center">
          {newStamp ? `Stamp ${filled} of ${CARD_SIZE} is on your card.` : 'Today’s stamp is already on your card. Extra moves, same happy stamp.'}
        </Txt>
      </Animated.View>

      <View className="flex-row flex-wrap justify-center gap-2" accessible accessibilityLabel={`${filled} of ${CARD_SIZE} spaces filled`}>
        {Array.from({ length: CARD_SIZE }, (_, i) => (
          <Stamp key={i} size={44} filled={i < filled} />
        ))}
      </View>

      {cardComplete ? (
        <View className="rounded-3xl bg-sun p-5 gap-2 items-center">
          <Txt variant="title" className="text-center">
            {fullMessage}
          </Txt>
          <Txt variant="body" className="text-center">
            {cardReward ? `Enjoy your ${cardReward}! A fresh card starts on your next gym day.` : 'Treat yourself to something nice. A fresh card starts on your next gym day.'}
          </Txt>
        </View>
      ) : null}

      <View className="gap-3">
        <BigButton label="Back to machines" icon="home" size="xl" onPress={close} />
        <BigButton label="See my stamp card" icon="star" tone="plain" onPress={openCard} />
      </View>
    </ScrollView>
  );
}
