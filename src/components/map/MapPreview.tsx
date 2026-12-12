import {
    Platform,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import MapView from "react-native-maps";

import { PIN_TIP_RATIO, PinMarker } from "@/components/map/PinMarker";
import { Button } from "@/components/ui/Button";
import { FieldError } from "@/components/ui/FieldError";
import { FieldLabel } from "@/components/ui/FieldLabel";
import { MAP_ZOOM } from "@/config";
import type { GeoPoint } from "@/domain/complaint";
import {
    colors,
    opacity,
    radius,
    sizes,
    spacing,
    typography,
} from "@/theme";

type MapPreviewProps =
  // Read-only: just the map card with the pin.
  | {
      readOnly: true;
      location: GeoPoint;
      height?: number | undefined;
    }
  // Form field: "Choose location" before choosing, "Change" after.
  | {
      readOnly?: false | undefined;
      location: GeoPoint | null;
      onChoose: () => void;
      error?: string | undefined;
      disabled?: boolean | undefined;
      height?: number | undefined;
    };

const DEFAULT_HEIGHT = 132;
const FIELD_GAP = 6;
const PIN_SIZE = 40;
const CARD_BORDER = 1;

type MapCardProps = {
  location: GeoPoint;
  height: number;
};

function MapCard({ location, height }: MapCardProps) {
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="Map showing the chosen location"
      style={[styles.card, { height }]}
    >
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <MapView
          key={`${location.latitude},${location.longitude}`}
          style={StyleSheet.absoluteFill}
          initialRegion={{
            latitude: location.latitude,
            longitude: location.longitude,
            latitudeDelta: MAP_ZOOM.latitudeDelta,
            longitudeDelta: MAP_ZOOM.longitudeDelta,
          }}
          liteMode={Platform.OS === "android"}
          scrollEnabled={false}
          zoomEnabled={false}
          rotateEnabled={false}
          pitchEnabled={false}
          toolbarEnabled={false}
        />
      </View>

      <View pointerEvents="none" style={styles.pin}>
        <PinMarker size={PIN_SIZE} />
      </View>
    </View>
  );
}

function ChangeLink({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Change location"
      onPress={onPress}
      style={({ pressed }) => [
        styles.change,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.changeLabel}>Change</Text>
    </Pressable>
  );
}

export function MapPreview(props: MapPreviewProps) {
  const height = props.height ?? DEFAULT_HEIGHT;

  if (props.readOnly === true) {
    return <MapCard location={props.location} height={height} />;
  }

  const { location, onChoose, error, disabled = false } = props;

  if (location === null) {
    return (
      <View style={styles.field}>
        <FieldLabel label="Location" hint="Required" />

        <Button
          label="Choose location"
          icon="mapPin"
          variant="secondary"
          onPress={onChoose}
          invalid={error !== undefined}
          disabled={disabled}
        />

        {error !== undefined ? <FieldError message={error} /> : null}
      </View>
    );
  }

  return (
    <View style={styles.field}>
      <FieldLabel
        label="Location"
        hint="Required"
        action={
          disabled ? undefined : <ChangeLink onPress={onChoose} />
        }
      />

      <View style={disabled ? undefined : styles.tuckUnderLabel}>
        <MapCard location={location} height={height} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: FIELD_GAP,
  },

  // The "Change" row is 48 high, so the map moves up by the field gap.
  tuckUnderLabel: {
    marginTop: -FIELD_GAP,
  },

  card: {
    borderRadius: radius.md,
    overflow: "hidden",
    borderWidth: CARD_BORDER,
    borderColor: colors.border,
    backgroundColor: colors.mapPlaceholder,
  },

  pin: {
    position: "absolute",
    left: "50%",
    top: "50%",
    width: PIN_SIZE,
    height: PIN_SIZE,
    marginLeft: -PIN_SIZE / 2,
    marginTop: -PIN_SIZE * PIN_TIP_RATIO,
  },

  change: {
    minHeight: sizes.touch,
    justifyContent: "center",
    paddingLeft: spacing.sm,
  },

  changeLabel: {
    ...typography.label,
    color: colors.primary,
  },

  pressed: {
    opacity: opacity.pressed,
  },
});