import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { Txt } from '@/components/txt';
import { Palette } from '@/constants/theme';

export const SAFETY_TEXT =
  'Ask gym staff how to use equipment safely. Stop if you feel pain, dizziness or shortness of breath, and get medical help if it is severe or does not go away.';

export function SafetyNote() {
  return (
    <View className="flex-row gap-3 rounded-3xl bg-sun-soft p-4" accessible accessibilityLabel={`Safety. ${SAFETY_TEXT}`}>
      <Ionicons name="shield-checkmark" size={28} color={Palette.sunDeep} />
      <View className="flex-1 gap-1">
        <Txt variant="heading">Stay safe</Txt>
        <Txt variant="body">{SAFETY_TEXT}</Txt>
      </View>
    </View>
  );
}
