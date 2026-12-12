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

import { DraftComplaintProvider } from "@/state/DraftComplaintContext";

// Keep splash screen visible while loading fonts.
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

    // Hide splash screen after fonts load or fail.
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Wait for fonts before rendering the application.
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <DraftComplaintProvider>
        <Stack>
          <Stack.Screen
            name="index"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="new-complaint"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="location"
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="complaint/[id]"
            options={{ headerShown: false }}
          />
        </Stack>
      </DraftComplaintProvider>
    </QueryClientProvider>
  );
}
