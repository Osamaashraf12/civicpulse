import { Stack } from "expo-router";

import { DraftComplaintProvider } from "@/state/DraftComplaintContext";

// Deep links into this stack keep the tabs underneath.
export const unstable_settings = {
  anchor: "(tabs)",
};

export default function AppLayout() {
  // The provider lives here, so logging out throws the unsent draft away.
  return (
    <DraftComplaintProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="complaint/[id]" />
        <Stack.Screen name="new-complaint" />
        <Stack.Screen name="location" />
      </Stack>
    </DraftComplaintProvider>
  );
}
