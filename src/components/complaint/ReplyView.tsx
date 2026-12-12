import { zodResolver } from "@hookform/resolvers/zod";
import {
  useCallback,
  useEffect,
  useRef,
  type ComponentRef,
} from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { ComplaintDetails } from "@/components/complaint/ComplaintDetails";
import { PhotoPicker } from "@/components/photo/PhotoPicker";
import { ActionBar } from "@/components/ui/ActionBar";
import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import { FieldLabel } from "@/components/ui/FieldLabel";
import { TextAreaField } from "@/components/ui/TextAreaField";
import {
  replySchema,
  type ReplyFormValues,
} from "@/domain/actionSchemas";
import type { Complaint } from "@/domain/complaint";
import type { useSendInfo } from "@/hooks/complaints";
import { colors, opacity, spacing, typography } from "@/theme";
import { getFieldError } from "@/utils/getFieldError";

type ReplyViewProps = {
  complaint: Complaint;
  onRetryRefresh?: (() => void) | undefined;
  // Owned by the screen, which disables Back and shows the success message.
  sendInfo: ReturnType<typeof useSendInfo>;
};

const TEXTAREA_HEIGHT = 112;
// Sizes from the "send failed" design: smaller so the banner fits.
const TEXTAREA_HEIGHT_COMPACT = 96;
const MAP_HEIGHT_COMPACT = 96;
const FIELD_GAP = 6;
const BORDER_WIDTH = 1;
// Time for the screen to resize after the keyboard appears.
const KEYBOARD_SETTLE_MS = 100;

export function ReplyView({
  complaint,
  onRetryRefresh,
  sendInfo,
}: ReplyViewProps) {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  // Measured heights and positions, used to scroll to the message.
  const layout = useRef({ viewport: 0, content: 0, form: 0, message: 0 });

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ReplyFormValues>({
    resolver: zodResolver(replySchema),
    defaultValues: { reply: "", photoUris: [] },
  });

  const sending = sendInfo.isPending;
  const apiFieldError = getFieldError(sendInfo.error, "reply");
  const replyError = errors.reply?.message ?? apiFieldError;
  const sendFailed = sendInfo.isError && apiFieldError === undefined;

  // Send is always visible, so bring the field into view when needed.
  // The message goes to the top, which keeps it above the keyboard.
  const showMessage = useCallback(() => {
    requestAnimationFrame(() => {
      const { viewport, content, form, message } = layout.current;
      const end = Math.max(0, content - viewport);

      scrollRef.current?.scrollTo({
        y: Math.min(form + message - spacing.sm, end),
        animated: true,
      });
    });
  }, []);

  // The "send failed" design shows the end of the form.
  useEffect(() => {
    if (sendFailed) {
      requestAnimationFrame(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      });
    }
  }, [sendFailed]);

  useEffect(() => {
    if (replyError !== undefined) {
      showMessage();
    }
  }, [replyError, showMessage]);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const subscription = Keyboard.addListener("keyboardDidShow", () => {
      timer = setTimeout(showMessage, KEYBOARD_SETTLE_MS);
    });

    return () => {
      clearTimeout(timer);
      subscription.remove();
    };
  }, [showMessage]);

  const submit = handleSubmit((values) => {
    Keyboard.dismiss();
    sendInfo.mutate({ id: complaint.id, input: values });
  }, showMessage);

  function send(): void {
    void submit();
  }

  const dim = sending ? styles.dimmed : undefined;

  return (
    <>
      <ComplaintDetails
        complaint={complaint}
        onRetryRefresh={onRetryRefresh}
        scrollRef={scrollRef}
        onViewportHeight={(height) => {
          layout.current.viewport = height;
        }}
        onContentHeight={(height) => {
          layout.current.content = height;
        }}
        busy={sending}
        mapHeight={sendFailed ? MAP_HEIGHT_COMPACT : undefined}
      >
        <View
          style={styles.form}
          onLayout={(event) => {
            layout.current.form = event.nativeEvent.layout.y;
          }}
        >
          <Text accessibilityRole="header" style={styles.heading}>
            Reply to the admin
          </Text>

          {sendFailed ? (
            <Banner
              kind="error"
              message="Could not send. Your text and pictures are kept."
              action={{ label: "Try again", onPress: send }}
            />
          ) : null}

          <View
            style={dim}
            onLayout={(event) => {
              layout.current.message = event.nativeEvent.layout.y;
            }}
          >
            <Controller
              control={control}
              name="reply"
              render={({ field: { value, onChange, onBlur } }) => (
                <TextAreaField
                  label="Message"
                  hint="Required"
                  placeholder="Answer the admin’s question."
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={replyError}
                  editable={!sending}
                  height={
                    sendFailed ? TEXTAREA_HEIGHT_COMPACT : TEXTAREA_HEIGHT
                  }
                />
              )}
            />
          </View>

          <View style={[styles.field, dim]}>
            <FieldLabel label="Photos" hint="Optional" />

            <Controller
              control={control}
              name="photoUris"
              render={({ field: { value, onChange } }) => (
                <PhotoPicker
                  photos={value}
                  onChange={onChange}
                  disabled={sending}
                />
              )}
            />
          </View>
        </View>
      </ComplaintDetails>

      <ActionBar>
        <Button
          label={sending ? "Sending…" : "Send"}
          loading={sending}
          onPress={send}
        />
      </ActionBar>
    </>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: BORDER_WIDTH,
    borderTopColor: colors.border,
  },

  heading: {
    ...typography.sectionTitle,
    color: colors.text,
  },

  field: {
    gap: FIELD_GAP,
  },

  dimmed: {
    opacity: opacity.dimmed,
  },
});
