import type { ExpoConfig } from 'expo/config';

// Each build variant gets its own application id so a development build,
// a preview build and the store build can sit side by side on one phone.
// The production id is final once ADR-0002 is accepted; until then only
// development and preview builds are produced.
const variant = (process.env.APP_VARIANT ?? 'development') as
  'development' | 'preview' | 'production';

const BASE_ID = 'app.allo.quran';

const ids = {
  development: `${BASE_ID}.dev`,
  preview: `${BASE_ID}.preview`,
  production: BASE_ID,
};

const names = {
  development: 'Allo (Dev)',
  preview: 'Allo (Preview)',
  production: 'Allo',
};

// A fork can build into its own Expo project with these two variables.
const easProjectId = process.env.EAS_PROJECT_ID ?? 'e341bc38-f534-487c-81ab-fd248998f2be';
const owner = process.env.EXPO_OWNER ?? 'realavdulmouhd';

const config: ExpoConfig = {
  name: names[variant],
  slug: 'allo',
  owner,
  version: '0.1.0',
  orientation: 'default',
  icon: './assets/images/icon.png',
  scheme: 'allo',
  userInterfaceStyle: 'automatic',
  ios: {
    bundleIdentifier: ids[variant],
    supportsTablet: true,
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    package: ids[variant],
    adaptiveIcon: {
      backgroundColor: '#0F3D2E',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    output: 'static',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    ['expo-localization', { supportsRTL: true }],
    [
      'expo-splash-screen',
      // Only the page colour of the paper and dark themes. The basmala and
      // name come in the app's own splash, which starts on the same colour.
      {
        backgroundColor: '#F6F1E7',
        dark: { backgroundColor: '#101113' },
      },
    ],
    'expo-font',
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  runtimeVersion: { policy: 'fingerprint' },
  updates: { url: `https://u.expo.dev/${easProjectId}` },
  extra: {
    variant,
    eas: { projectId: easProjectId },
  },
};

export default config;
