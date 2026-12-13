import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { useAuth } from "@/auth/AuthProvider";
import { AuthError } from "@/components/auth/AuthError";
import { AuthField } from "@/components/auth/AuthField";
import { AuthScreen } from "@/components/auth/AuthScreen";
import { registerSchema } from "@/domain/authSchemas";
import type { RegisterInput } from "@/domain/session";
import { getFieldError } from "@/utils/getFieldError";

const FIELDS = ["name", "email", "phoneNumber", "password"] as const;

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();
  const [error, setError] = useState<unknown>(null);

  const {
    control,
    handleSubmit,
    setError: setFieldError,
    formState: { isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", phoneNumber: "", password: "" },
  });

  const submit = handleSubmit(async (values) => {
    setError(null);

    try {
      await register(values);
    } catch (caught) {
      let isFieldError = false;

      for (const field of FIELDS) {
        const message = getFieldError(caught, field);

        if (message !== undefined) {
          setFieldError(field, { message });
          isFieldError = true;
        }
      }

      if (!isFieldError) {
        setError(caught);
      }
    }
  });

  return (
    <AuthScreen
      compact
      titleLines={["CREATE YOUR", "ACCOUNT"]}
      titleLabel="Create your account"
      intro="Enter your details"
      notice={error !== null ? <AuthError error={error} /> : null}
      submit={{
        label: isSubmitting ? "Creating account…" : "Create account",
        loading: isSubmitting,
        onPress: () => {
          void submit();
        },
      }}
      footer={{
        text: "Already have an account?",
        linkLabel: "Log in",
        disabled: isSubmitting,
        onPress: () => router.dismissTo("/login"),
      }}
    >
      <Controller
        control={control}
        name="name"
        render={({ field, fieldState }) => (
          <AuthField
            label="Name"
            placeholder="Your full name"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            editable={!isSubmitting}
            autoCapitalize="words"
            autoComplete="name"
          />
        )}
      />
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
        name="phoneNumber"
        render={({ field, fieldState }) => (
          <AuthField
            label="Phone number"
            placeholder="01012345678"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            editable={!isSubmitting}
            keyboardType="number-pad"
            autoComplete="tel"
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <AuthField
            label="Password"
            placeholder="Choose a password"
            isPassword
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            editable={!isSubmitting}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="new-password"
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
