import { Stack } from 'expo-router';
import * as ExpoSplash from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppStoreProvider } from '@/store/useAppStore';
import { SplashScreen } from '@/components/SplashScreen';
import { WebShell } from '@/components/WebShell';
import { loadSavedLanguage } from '../i18n';
import '../i18n';

// Keep the native splash visible until we explicitly hide it.
ExpoSplash.preventAutoHideAsync();

export default function RootLayout() {
  const [appReady,    setAppReady]    = useState(false);
  const [splashGone,  setSplashGone]  = useState(false);

  useEffect(() => {
    async function prepare() {
      try {
        await Promise.all([
          loadSavedLanguage(),
          new Promise(resolve => setTimeout(resolve, 2500)), // minimum splash hold
        ]);
      } finally {
        await ExpoSplash.hideAsync();
        setAppReady(true);
      }
    }
    prepare();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
      <AppStoreProvider>
        <StatusBar style="light" />
        {/* En web: barra del portafolio y app centrada; en iOS/Android no cambia nada. */}
        <WebShell>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="game"    options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="ranking" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="legal"   options={{ animation: 'slide_from_bottom' }} />
            <Stack.Screen name="help"    options={{ animation: 'slide_from_bottom' }} />
          </Stack>
        </WebShell>

        {/* JS splash rendered on top — fades out once app is ready */}
        {!splashGone && (
          <SplashScreen
            visible={!appReady}
            onHidden={() => setSplashGone(true)}
          />
        )}
      </AppStoreProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
