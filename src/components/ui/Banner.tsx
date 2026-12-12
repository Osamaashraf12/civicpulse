import { Pressable, StyleSheet, Text, View } from "react-native";

import { Icon, type IconName } from "@/components/ui/Icon";
import {
    colors,
    iconSizes,
    opacity,
    radius,
    sizes,
    spacing,
    typography,
} from "@/theme";

export type BannerKind = "info" | "warning" | "error";

type BannerProps = {
  kind: BannerKind;
  message: string;
  // Optional link under the message, for example "Try again".
  action?: { label: string; onPress: () => void } | undefined;
  // Adds the shadow used when the banner sits on top of a map.
  floating?: boolean | undefined;
};

const BANNER_PADDING_X = 14;
const BORDER_WIDTH = 1;
const ICON_TOP_NUDGE = 1;
const SHADOW_OFFSET_Y = 2;
const SHADOW_OPACITY = 0.15;
const SHADOW_RADIUS = 8;
const SHADOW_ELEVATION = 3;

const KIND_ICONS: Record<BannerKind, IconName> = {
  info: "info",
  warning: "warning",
  error: "alertCircle",
};

function getBannerColors(kind: BannerKind) {
  const set =
    kind === "info"
      ? colors.status.info
      : kind === "warning"
        ? colors.status.warning
        : colors.status.danger;

  return { bg: set.bg, fg: set.fg, border: set.border };
}

export function Banner({
  kind,
  message,
  action,
  floating = false,
}: BannerProps) {
  const { bg, fg, border } = getBannerColors(kind);

  return (
    <View
      accessibilityRole={kind === "error" ? "alert" : undefined}
      accessibilityLiveRegion="polite"
      style={[
        styles.banner,
        { backgroundColor: bg, borderColor: border },
        floating && styles.floating,
      ]}
    >
      <View style={styles.icon}>
        <Icon
          name={KIND_ICONS[kind]}
          size={iconSizes.sm}
          color={fg}
        />
      </View>

      <View style={styles.body}>
        <Text style={[styles.message, { color: fg }]}>
          {message}
        </Text>

        {action !== undefined ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={action.label}
            onPress={action.onPress}
            style={({ pressed }) => [
              styles.link,
              pressed && styles.pressed,
            ]}
          >
            <Text style={[styles.linkLabel, { color: fg }]}>
              {action.label}
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
    paddingVertical: spacing.md,
    paddingHorizontal: BANNER_PADDING_X,
    borderRadius: radius.md,
    borderWidth: BORDER_WIDTH,
  },

  floating: {
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: SHADOW_OFFSET_Y },
    shadowOpacity: SHADOW_OPACITY,
    shadowRadius: SHADOW_RADIUS,
    elevation: SHADOW_ELEVATION,
  },

  icon: {
    marginTop: ICON_TOP_NUDGE,
  },

  body: {
    flex: 1,
    minWidth: 0,
  },

  message: {
    ...typography.bodyMedium,
  },

  link: {
    minHeight: sizes.touch,
    alignSelf: "flex-start",
    justifyContent: "center",
  },

  linkLabel: {
    ...typography.label,
    textDecorationLine: "underline",
  },

  pressed: {
    opacity: opacity.pressed,
  },
});