import { StyleSheet, Text, View } from "react-native";

import {
  colors,
  iconSizes,
  spacing,
  typography,
} from "@/theme";

import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";

type StateViewProps =
  | {
      kind: "loading";
      message?: string;
    }
  | {
      kind: "empty";
      title: string;
      message: string;
      action?: {
        label: string;
        onPress: () => void;
        icon?: IconName;
      };
    }
  | {
      kind: "error";
      title: string;
      message: string;
      onRetry: () => void;
      isRetrying?: boolean;
      // Replaces the default wifiOff icon.
      icon?: IconName | undefined;
    };

type StateRingProps = {
  kind: "empty" | "error";
  icon?: IconName | undefined;
};

const RING_SIZE = 88;
const BOTTOM_OFFSET = 40;
const LOADING_LABEL = "Loading";

function StateRing({ kind, icon }: StateRingProps) {
  const isError = kind === "error";

  const backgroundColor = isError
    ? colors.status.danger.bg
    : colors.primaryTint;

  const iconColor = isError
    ? colors.status.danger.fg
    : colors.primary;

  const iconName: IconName =
    icon ?? (isError ? "wifiOff" : "inbox");

  return (
    <View style={[styles.ring, { backgroundColor }]}>
      <Icon
        name={iconName}
        size={iconSizes.xl}
        color={iconColor}
      />
    </View>
  );
}

export function StateView(props: StateViewProps) {
  if (props.kind === "loading") {
    return (
      <View
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={props.message ?? LOADING_LABEL}
        accessibilityState={{ busy: true }}
        accessibilityLiveRegion="polite"
        style={styles.container}
      >
        <Icon
          name="spinner"
          size={iconSizes.xl}
          color={colors.primary}
          spin
        />

        {props.message !== undefined ? (
          <Text style={styles.message}>{props.message}</Text>
        ) : null}
      </View>
    );
  }

  return (
    <View accessibilityLiveRegion="polite" style={styles.container}>
      <StateRing
        kind={props.kind}
        icon={props.kind === "error" ? props.icon : undefined}
      />

      <Text accessibilityRole="header" style={styles.title}>
        {props.title}
      </Text>

      <Text style={styles.message}>{props.message}</Text>

      {props.kind === "error" ? (
        <View style={styles.action}>
          <Button
            label="Try again"
            onPress={props.onRetry}
            loading={props.isRetrying}
          />
        </View>
      ) : props.action !== undefined ? (
        <View style={styles.action}>
          <Button
            label={props.action.label}
            onPress={props.action.onPress}
            icon={props.action.icon}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.md,
    paddingHorizontal: spacing.xxxl,
    paddingBottom: BOTTOM_OFFSET,
  },

  ring: {
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    ...typography.title,
    color: colors.text,
    textAlign: "center",
  },

  message: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
  },

  action: {
    marginTop: spacing.md,
    alignSelf: "stretch",
  },
});
