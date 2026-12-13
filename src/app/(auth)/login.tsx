import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { useAuth } from "@/auth/AuthProvider";
import { AuthError } from "@/components/auth/AuthError";
import { AuthField } from "@/components/auth/AuthField";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { Banner } from "@/components/ui/Banner";
import { loginSchema } from "@/domain/authSchemas";
import type { LoginInput } from "@/domain/session";

export default function LoginScreen() {
  const router = useRouter();
  const { login, sessionExpired } = useAuth();
  const [error, setError] = useState<unknown>(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const submit = handleSubmit(async (values) => {
    setError(null);

    try {
      await login(values);
    } catch (caught) {
      setError(caught);
    }
  });

  function renderNotice() {
    if (error !== null) {
      return <AuthError error={error} />;
    }

    if (sessionExpired) {
      return (
        <Banner kind="info" message="Your session ended. Please log in again." />
      );
    }

    return null;
  }

  return (
    <AuthScreen
      titleLines={["LOG IN TO", "YOUR ACCOUNT"]}
      titleLabel="Log in to your account"
      intro="Enter your email and password"
      notice={renderNotice()}
      submit={{
        label: isSubmitting ? "Logging in…" : "Log in",
        loading: isSubmitting,
        onPress: () => {
          void submit();
        },
      }}
      footer={{
        text: "Don’t have an account?",
        linkLabel: "Sign up",
        disabled: isSubmitting,
        onPress: () => router.push("/register"),
      }}
    >
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <AuthField
            label="Email"
            placeholder="you@example.com"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            editable={!isSubmitting}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <AuthField
            label="Password"
            placeholder="Your password"
            isPassword
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            editable={!isSubmitting}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="current-password"
            returnKeyType="go"
            onSubmitEditing={() => {
              void submit();
            }}
          />
        )}
      />
    </AuthScreen>
  );
}
