import { StyleSheet, TextInput, View } from "react-native";

import { FieldError } from "@/components/ui/FieldError";
import { FieldLabel } from "@/components/ui/FieldLabel";
import { colors, radius, spacing, typography } from "@/theme";

type TextAreaFieldProps = {
  label: string;
  hint?: string | undefined;
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: (() => void) | undefined;
  placeholder?: string | undefined;
  error?: string | undefined;
  editable?: boolean | undefined;
  height?: number | undefined;
};

const DEFAULT_HEIGHT = 132;
const FIELD_GAP = 6;
const INPUT_BORDER = 1.5;
const ERROR_BORDER = 2;
const INPUT_PADDING_X = 14;

export function TextAreaField({
  label,
  hint,
  value,
  onChangeText,
  onBlur,
  placeholder,
  error,
  editable = true,
  height = DEFAULT_HEIGHT,
}: TextAreaFieldProps) {
  const accessibilityLabel =
    hint !== undefined ? `${label}, ${hint}` : label;

  return (
    <View style={styles.field}>
      <FieldLabel label={label} hint={hint} />

      <TextInput
        multiline
        textAlignVertical="top"
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        editable={editable}
        accessibilityLabel={accessibilityLabel}
        style={[
          styles.input,
          { height },
          error !== undefined && styles.inputError,
        ]}
      />

      {error !== undefined ? (
        <FieldError message={error} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: FIELD_GAP,
  },

  input: {
    ...typography.body,
    color: colors.text,
    backgroundColor: colors.surface,
    borderWidth: INPUT_BORDER,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: INPUT_PADDING_X,
  },

  inputError: {
    borderWidth: ERROR_BORDER,
    borderColor: colors.status.danger.fg,
  },
});