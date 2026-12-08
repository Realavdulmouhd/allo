import {
  IBMPlexSansArabic_400Regular,
  IBMPlexSansArabic_600SemiBold,
  IBMPlexSansArabic_700Bold,
} from '@expo-google-fonts/ibm-plex-sans-arabic';
import { Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { Grain } from '@/components/Grain';
import { Splash } from '@/components/Splash';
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
    IBMPlexSansArabic_700Bold,
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
    AlloIcons: require('../assets/fonts/AlloIcons.ttf'),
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
        <Splash />
      </View>
    </GestureHandlerRootView>
  );
}
