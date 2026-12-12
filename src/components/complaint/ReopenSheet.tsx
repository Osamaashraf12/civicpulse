import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Keyboard, StyleSheet, View } from "react-native";

import { Banner } from "@/components/ui/Banner";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { TextAreaField } from "@/components/ui/TextAreaField";
import {
  reopenSchema,
  type ReopenFormValues,
} from "@/domain/actionSchemas";
import { opacity } from "@/theme";
import { getFieldError } from "@/utils/getFieldError";

type ReopenSheetProps = {
  visible: boolean;
  sending: boolean;
  // The error of the last send, or null.
  error: Error | null;
  onSend: (reason: string) => void;
  onClose: () => void;
};

const SHEET_GAP = 14;
const TEXTAREA_HEIGHT = 112;
const TEXTAREA_HEIGHT_COMPACT = 96;

export function ReopenSheet({
  visible,
  sending,
  error,
  onSend,
  onClose,
}: ReopenSheetProps) {
  // The sheet stays mounted when hidden, so closing it keeps the text.
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ReopenFormValues>({
    resolver: zodResolver(reopenSchema),
    defaultValues: { reason: "" },
  });

  const apiFieldError = getFieldError(error, "reason");
  const reasonError = errors.reason?.message ?? apiFieldError;
  const sendFailed = error !== null && apiFieldError === undefined;

  const submit = handleSubmit(({ reason }) => {
    Keyboard.dismiss();
    onSend(reason);
  });

  function send(): void {
    void submit();
  }

  return (
    <BottomSheet
      visible={visible}
      title="Reopen complaint"
      onClose={onClose}
      closeDisabled={sending}
      gap={SHEET_GAP}
    >
      {sendFailed ? (
        <Banner
          kind="error"
          message="Could not send. Your text is kept."
          action={{ label: "Try again", onPress: send }}
        />
      ) : null}

      <View style={sending ? styles.dimmed : undefined}>
        <Controller
          control={control}
          name="reason"
          render={({ field: { value, onChange, onBlur } }) => (
            <TextAreaField
              label="Reason"
              hint="Required"
              placeholder="Tell us what is still wrong."
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={reasonError}
              editable={!sending}
              height={
                sendFailed ? TEXTAREA_HEIGHT_COMPACT : TEXTAREA_HEIGHT
              }
            />
          )}
        />
      </View>

      <Button
        label={sending ? "Sending…" : "Send"}
        loading={sending}
        onPress={send}
      />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  dimmed: {
    opacity: opacity.dimmed,
  },
});
