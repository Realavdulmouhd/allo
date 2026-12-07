import {
  IBMPlexSansArabic_400Regular,
  IBMPlexSansArabic_600SemiBold,
} from '@expo-google-fonts/ibm-plex-sans-arabic';
import { Amiri_400Regular, Amiri_700Bold } from '@expo-google-fonts/amiri';
import { NotoSans_400Regular, NotoSans_600SemiBold } from '@expo-google-fonts/noto-sans';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { Grain } from '@/components/Grain';
import { isRTL } from '@/i18n/languages';
import { applyDocumentDirection, matchDirectionOnLaunch } from '@/i18n/direction';
import { settingsStore, useSettings } from '@/lib/settings';
import { useTheme } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const language = useSettings((s) => s.language);
  const { name, colors } = useTheme();
  const [fontsLoaded] = useFonts({
    IBMPlexSansArabic_400Regular,
    IBMPlexSansArabic_600SemiBold,
    NotoSans_400Regular,
    NotoSans_600SemiBold,
    Amiri_400Regular,
    Amiri_700Bold,
  });

  useEffect(() => {
    matchDirectionOnLaunch(settingsStore.getState().language);
  }, []);

  useEffect(() => {
    applyDocumentDirection(language);
  }, [language]);

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style={name === 'dark' || name === 'black' ? 'light' : 'dark'} />
      {/* React Native Web turns start and end into left and right from the
          nearest dir, not from <html dir>. Native ignores the prop. */}
      <View style={{ flex: 1 }} {...({ dir: isRTL(language) ? 'rtl' : 'ltr' } as object)}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        />
        <Grain />
      </View>
    </GestureHandlerRootView>
  );
}
