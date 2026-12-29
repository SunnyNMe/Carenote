import '@/global.css';

import { Lexend_400Regular, Lexend_500Medium, Lexend_600SemiBold } from '@expo-google-fonts/lexend';
import { Sora_700Bold, Sora_800ExtraBold } from '@expo-google-fonts/sora';
import { useFonts } from 'expo-font';
import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { HeroUINativeProvider } from 'heroui-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import { Palette } from '@/constants/theme';
import { LockGate } from '@/features/care/components/lock-gate';
import { hideExpoDeveloperUi } from '@/lib/dev-menu';

// Handoff Sheet promises no analytics or tracking, so the starter's analytics is never started here.
hideExpoDeveloperUi();

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: Palette.background, card: Palette.background, text: Palette.pine },
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Sora_700Bold,
    Sora_800ExtraBold,
    Lexend_400Regular,
    Lexend_500Medium,
    Lexend_600SemiBold,
  });
  if (!fontsLoaded) return null;
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <KeyboardProvider>
        <HeroUINativeProvider>
          <ThemeProvider value={navTheme}>
            <LockGate>
              <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Palette.background } }} />
            </LockGate>
          </ThemeProvider>
        </HeroUINativeProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}
