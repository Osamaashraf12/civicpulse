import { fontFamily } from "@/theme";

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from "@expo-google-fonts/inter";

import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

// Keep splash screen visible while loading fonts.
// This call belongs outside the component so it runs before the first render.
void SplashScreen.preventAutoHideAsync();

// Create one QueryClient for the entire application.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    [fontFamily.regular]: Inter_400Regular,
    [fontFamily.medium]: Inter_500Medium,
    [fontFamily.semiBold]: Inter_600SemiBold,
    [fontFamily.bold]: Inter_700Bold,
    [fontFamily.extraBold]: Inter_800ExtraBold,
  });

  useEffect(() => {
    // Log a failed font load.
    if (fontError) {
      console.error("Unable to load Inter fonts:", fontError);
    }

    // Hide the splash screen after loading succeeds or fails.
    // If loading fails, the app can still open with the platform font.
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Do not render the app before font loading has finished.
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <Stack />
    </QueryClientProvider>
  );
}