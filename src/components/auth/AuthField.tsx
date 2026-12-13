import { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from "react-native";

import { FieldError } from "@/components/ui/FieldError";
import { FieldLabel } from "@/components/ui/FieldLabel";
import {
  colors,
  opacity,
  radius,
  sizes,
  spacing,
  typography,
} from "@/theme";

const FIELD_GAP = 6;
const INPUT_BORDER = 1.5;
const ERROR_BORDER = 2;
const INPUT_PADDING_X = 14;
const TOGGLE_WIDTH = 64;
const TOGGLE_OFFSET = 2;
const PASSWORD_PADDING_RIGHT = 76;

type AuthFieldProps = TextInputProps & {
  label: string;
  error?: string | undefined;
  // Hides the text and adds the Show button.
  isPassword?: boolean;
};

export function AuthField({
  label,
  error,
  isPassword = false,
  ...inputProps
}: AuthFieldProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <View style={styles.field}>
      <FieldLabel label={label} />

      <View>
        <TextInput
          {...inputProps}
          secureTextEntry={isPassword && !isVisible}
          placeholderTextColor={colors.textMuted}
          accessibilityLabel={label}
          style={[
            styles.input,
            isPassword && styles.passwordInput,
            error !== undefined && styles.inputError,
          ]}
        />

        {isPassword ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isVisible ? "Hide password" : "Show password"
            }
            onPress={() => setIsVisible((current) => !current)}
            style={({ pressed }) => [
              styles.toggle,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.toggleText}>
              {isVisible ? "Hide" : "Show"}
            </Text>
          </Pressable>
        ) : null}
      </View>

      {error !== undefined ? <FieldError message={error} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: FIELD_GAP,
  },

  input: {
    // No line height: it moves the text off center in a one-line input.
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    height: sizes.control,
    color: colors.text,
    backgroundColor: colors.surface,
    borderWidth: INPUT_BORDER,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    paddingHorizontal: INPUT_PADDING_X,
    paddingVertical: 0,
  },

  passwordInput: {
    paddingRight: PASSWORD_PADDING_RIGHT,
  },

  inputError: {
    borderWidth: ERROR_BORDER,
    borderColor: colors.status.danger.fg,
  },

  toggle: {
    position: "absolute",
    top: TOGGLE_OFFSET,
    right: TOGGLE_OFFSET,
    height: sizes.touch,
    minWidth: TOGGLE_WIDTH,
    paddingHorizontal: spacing.sm,
    alignItems: "center",
    justifyContent: "center",
  },

  toggleText: {
    ...typography.label,
    color: colors.primary,
  },

  pressed: {
    opacity: opacity.pressed,
  },
});
