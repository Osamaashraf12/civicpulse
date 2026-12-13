import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { CategoryChips } from "@/components/complaint/CategoryChips";
import { MapPreview } from "@/components/map/MapPreview";
import { PhotoPicker } from "@/components/photo/PhotoPicker";
import { ActionBar } from "@/components/ui/ActionBar";
import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { FieldLabel } from "@/components/ui/FieldLabel";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { TextAreaField } from "@/components/ui/TextAreaField";
import { isApiError } from "@/domain/errors";
import {
  LOCATION_REQUIRED_MESSAGE,
  newComplaintSchema,
  type NewComplaintFormInput,
  type NewComplaintFormValues,
} from "@/domain/newComplaintSchema";
import { useCreateComplaint } from "@/hooks/complaints";
import { useDraftComplaint } from "@/state/DraftComplaintContext";
import { colors, opacity, spacing } from "@/theme";

const FIELD_GAP = 6;
// Sizes from the "send failed" design: smaller so the banner fits.
const TEXTAREA_HEIGHT = 132;
const TEXTAREA_HEIGHT_COMPACT = 96;
const MAP_HEIGHT = 132;
const MAP_HEIGHT_COMPACT = 112;

export default function NewComplaintScreen() {
  const router = useRouter();
  const createComplaint = useCreateComplaint();
  const { draft, setDescription, setPhotoUris, setCategory, resetDraft } =
    useDraftComplaint();

  const [sendFailed, setSendFailed] = useState(false);
  const isMounted = useRef(true);

  const sending = createComplaint.isPending;
  const compact = sendFailed;

  const {
    control,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitted },
  } = useForm<NewComplaintFormInput, unknown, NewComplaintFormValues>({
    resolver: zodResolver(newComplaintSchema),
    defaultValues: {
      description: draft.description,
      photoUris: draft.photoUris,
      location: draft.location,
    },
  });

  useEffect(() => {
    isMounted.current = true;

    return () => {
      isMounted.current = false;
    };
  }, []);

  // The Choose location screen writes to the draft. Copy it into the form.
  useEffect(() => {
    setValue("location", draft.location, {
      shouldValidate: isSubmitted,
    });
  }, [draft.location, isSubmitted, setValue]);

  function goBack(): void {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  // Shows API field errors next to their fields.
  // Returns false when none of them belongs to a field here.
  function applyFieldErrors(
    fieldErrors: Record<string, string>
  ): boolean {
    let applied = false;

    const description = fieldErrors["description"];

    if (description !== undefined) {
      setError("description", {
        type: "server",
        message: description,
      });
      applied = true;
    }

    const location = fieldErrors["location"];

    if (location !== undefined) {
      setError("location", { type: "server", message: location });
      applied = true;
    }

    return applied;
  }

  const submit = handleSubmit(async (values) => {
    const location = values.location;

    if (location === null) {
      setError("location", {
        type: "validate",
        message: LOCATION_REQUIRED_MESSAGE,
      });
      return;
    }

    setSendFailed(false);
    Keyboard.dismiss();

    try {
      const complaint = await createComplaint.mutateAsync({
        description: values.description,
        photoUris: values.photoUris,
        location,
        category: draft.category,
      });

      // Replace, so Back does not return to the form.
      if (isMounted.current) {
        router.replace({
          pathname: "/complaint/[id]",
          params: { id: complaint.id },
        });
      }

      resetDraft();
    } catch (error) {
      if (
        isApiError(error) &&
        error.kind === "validation" &&
        error.fieldErrors !== undefined &&
        applyFieldErrors(error.fieldErrors)
      ) {
        return;
      }

      // Text, pictures and location stay in the form and the draft.
      setSendFailed(true);
    }
  });

  function send(): void {
    void submit();
  }

  const dim = sending ? styles.dimmed : undefined;
  const locationError = errors.location?.message;
  const hasLocation = draft.location !== null;

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <ScreenHeader
        title="New complaint"
        onBack={goBack}
        backDisabled={sending}
      />

      <SafeAreaView edges={["bottom"]} style={styles.body}>
        <ScrollView
          aria-busy={sending}
          keyboardShouldPersistTaps="handled"
          style={styles.scroll}
          contentContainerStyle={[
            styles.content,
            compact && styles.contentCompact,
          ]}
        >
          {sendFailed ? (
            <Banner
              kind="error"
              message="Could not send. Your text and pictures are kept."
              action={{ label: "Try again", onPress: send }}
            />
          ) : null}

          <View style={dim}>
            <Controller
              control={control}
              name="description"
              render={({ field: { value, onChange, onBlur } }) => (
                <TextAreaField
                  label="Description"
                  hint="Required"
                  placeholder="Tell us what is wrong and where."
                  value={value}
                  onChangeText={(text) => {
                    onChange(text);
                    setDescription(text);
                  }}
                  onBlur={onBlur}
                  error={errors.description?.message}
                  editable={!sending}
                  height={
                    compact ? TEXTAREA_HEIGHT_COMPACT : TEXTAREA_HEIGHT
                  }
                />
              )}
            />
          </View>

          <View style={[styles.field, dim]}>
            <FieldLabel label="Category" />

            <CategoryChips
              value={draft.category}
              onChange={setCategory}
              disabled={sending}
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
                  disabled={sending}
                  onChange={(next) => {
                    onChange(next);
                    setPhotoUris(next);
                  }}
                />
              )}
            />
          </View>

          <View style={[styles.field, dim]}>
            <MapPreview
              location={draft.location}
              onChoose={() => router.push("/location")}
              error={hasLocation ? undefined : locationError}
              disabled={sending}
              height={compact ? MAP_HEIGHT_COMPACT : MAP_HEIGHT}
            />

            {/* A chosen point that is refused gets its message here. */}
            {hasLocation && locationError !== undefined ? (
              <FieldError message={locationError} />
            ) : null}
          </View>
        </ScrollView>

        <ActionBar>
          <Button
            label={sending ? "Sending…" : "Send"}
            loading={sending}
            onPress={send}
          />
        </ActionBar>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  body: {
    flex: 1,
  },

  scroll: {
    flex: 1,
  },

  content: {
    padding: spacing.lg,
    gap: spacing.xl,
  },

  contentCompact: {
    gap: spacing.lg,
  },

  field: {
    gap: FIELD_GAP,
  },

  dimmed: {
    opacity: opacity.dimmed,
  },
});
