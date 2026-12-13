import { Stack } from "expo-router";

import { useAuth } from "@/auth/AuthProvider";

export default function AuthLayout() {
  const { status } = useAuth();
  const isLoading = status === "loading";

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isLoading} redirectTo="/login">
        <Stack.Screen name="startup" />
      </Stack.Protected>
      <Stack.Protected guard={!isLoading} redirectTo="/startup">
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack.Protected>
    </Stack>
  );
}
