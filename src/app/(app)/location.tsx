import { useRouter } from "expo-router";
import { useState } from "react";
import { Linking, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { LocationMap } from "@/components/map/LocationMap";
import { Banner } from "@/components/ui/Banner";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { Icon } from "@/components/ui/Icon";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { StateView } from "@/components/ui/StateView";
import type { GeoPoint } from "@/domain/complaint";
import { LOCATION_OUTSIDE_MESSAGE } from "@/domain/newComplaintSchema";
import { useCurrentPosition, useMapLoad } from "@/hooks/location";
import { useDraftComplaint } from "@/state/DraftComplaintContext";
import {
    colors,
    iconSizes,
    spacing,
    typography,
} from "@/theme";
import { COMPOUND_CENTER, isInsideCompound } from "@/utils/compound";

const HINT_MESSAGE = "Drag the pin or tap the map where the problem is.";
const OFF_MESSAGE =
  "Location is off, so we cannot find where you are. Tap the map where the problem is.";
const ON_CURRENT_MESSAGE =
  "The pin is on your current position. You can still move it.";

const FINDING_VEIL = "rgba(255, 255, 255, 0.45)";
const PILL_HEIGHT = 56;
const PILL_PADDING_X = 20;
const PILL_SHADOW_OFFSET_Y = 4;
const PILL_SHADOW_OPACITY = 0.2;
const PILL_SHADOW_RADIUS = 16;
const PILL_ELEVATION = 6;
const PANEL_SHADOW_OFFSET_Y = -4;
const PANEL_SHADOW_OPACITY = 0.08;
const PANEL_SHADOW_RADIUS = 12;
const PANEL_ELEVATION = 8;

function FindingPill() {
  return (
    <View style={styles.veil}>
      <View
        accessibilityRole="progressbar"
        accessibilityLabel="Finding your location"
        accessibilityLiveRegion="polite"
        style={styles.pill}
      >
        <Icon
          name="spinner"
          size={iconSizes.sm}
          color={colors.primary}
          spin
        />
        <Text style={styles.pillText}>Finding your location…</Text>
      </View>
    </View>
  );
}

export default function ChooseLocationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { draft, setLocation } = useDraftComplaint();

  // When opened with "Change", start on the saved point and skip the GPS.
  const [initialPin] = useState(draft.location);
  const [manualPin, setManualPin] = useState<GeoPoint | null>(
    initialPin
  );

  const current = useCurrentPosition(initialPin === null);
  const map = useMapLoad();

  // A phone position outside the compound never becomes the pin.
  const currentPoint =
    current.status === "found" && isInsideCompound(current.point)
      ? current.point
      : null;
  const isFixRefused =
    current.status === "found" && currentPoint === null;
  const pin = manualPin ?? currentPoint;
  const isPinOutside = pin !== null && !isInsideCompound(pin);
  const showOutsideMessage =
    isPinOutside || (manualPin === null && isFixRefused);
  const isOnCurrentPosition =
    manualPin === null && currentPoint !== null;
  const isFinding = current.status === "finding";
  const isOff = current.status === "unavailable";
  const mapFailed = map.status === "failed";

  function goBack(): void {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  }

  function confirm(): void {
    if (pin === null || isPinOutside) {
      return;
    }

    setLocation(pin);
    goBack();
  }

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Choose location" onBack={goBack} />

      <View aria-busy={isFinding} style={styles.stage}>
        {mapFailed ? (
          <View style={styles.errorStage}>
            <StateView
              kind="error"
              icon="mapOff"
              title="Could not load the map"
              message="Check your connection and try again."
              onRetry={map.retry}
            />
          </View>
        ) : (
          <>
            <LocationMap
              key={map.attempt}
              initialCenter={pin ?? COMPOUND_CENTER}
              pin={pin}
              accuracyMeters={
                current.status === "found" && manualPin === null
                  ? current.accuracyMeters
                  : null
              }
              recenterOn={manualPin === null ? currentPoint : null}
              onPlacePin={setManualPin}
              onLoaded={map.onLoaded}
            />

            {isFinding ? <FindingPill /> : null}

            <View pointerEvents="box-none" style={styles.top}>
              {isOff ? (
                <Banner
                  kind="warning"
                  floating
                  message={OFF_MESSAGE}
                  action={{
                    label: "Open Settings",
                    onPress: () => {
                      void Linking.openSettings();
                    },
                  }}
                />
              ) : (
                <Banner kind="info" floating message={HINT_MESSAGE} />
              )}
            </View>
          </>
        )}
      </View>

      <View
        style={[
          styles.bottom,
          {
            paddingBottom: Math.max(insets.bottom, spacing.lg),
          },
        ]}
      >
        {isOnCurrentPosition && !mapFailed ? (
          <Text style={styles.caption}>{ON_CURRENT_MESSAGE}</Text>
        ) : null}

        {showOutsideMessage && !mapFailed ? (
          <FieldError message={LOCATION_OUTSIDE_MESSAGE} />
        ) : null}

        <Button
          label="Confirm"
          onPress={confirm}
          disabled={pin === null || isPinOutside || mapFailed}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  stage: {
    flex: 1,
    backgroundColor: colors.mapPlaceholder,
    overflow: "hidden",
  },

  errorStage: {
    flex: 1,
    backgroundColor: colors.background,
  },

  top: {
    position: "absolute",
    left: spacing.lg,
    right: spacing.lg,
    top: spacing.md,
  },

  veil: {
    ...StyleSheet.absoluteFill,
    backgroundColor: FINDING_VEIL,
    alignItems: "center",
    justifyContent: "center",
  },

  pill: {
    height: PILL_HEIGHT,
    paddingHorizontal: PILL_PADDING_X,
    borderRadius: PILL_HEIGHT / 2,
    backgroundColor: colors.surface,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: PILL_SHADOW_OFFSET_Y },
    shadowOpacity: PILL_SHADOW_OPACITY,
    shadowRadius: PILL_SHADOW_RADIUS,
    elevation: PILL_ELEVATION,
  },

  pillText: {
    ...typography.label,
    color: colors.text,
  },

  bottom: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: PANEL_SHADOW_OFFSET_Y },
    shadowOpacity: PANEL_SHADOW_OPACITY,
    shadowRadius: PANEL_SHADOW_RADIUS,
    elevation: PANEL_ELEVATION,
  },

  caption: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: "center",
  },
});
