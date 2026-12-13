import type { BottomTabBarProps } from "expo-router/js-tabs";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Icon, type IconName } from "@/components/ui/Icon";
import { colors, opacity, sizes, typography } from "@/theme";

const INDICATOR_HEIGHT = 3;
const ITEM_GAP = 2;

// Keyed by route name.
const TAB_ICONS: Record<string, IconName> = {
  index: "clipboardList",
  notifications: "bell",
};

export function AppTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.bar,
        {
          height: sizes.tabBar + insets.bottom,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const isActive = index === state.index;
        const label = descriptors[route.key]?.options.title ?? route.name;
        const color = isActive ? colors.primary : colors.textMuted;

        function handlePress(): void {
          const event = emitter.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isActive && !event.defaultPrevented) {
            navigateToTab(route.key);
          }
        }

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: isActive }}
            onPress={handlePress}
            style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
          >
            {isActive ? <View style={styles.indicator} /> : null}
            <Icon name={TAB_ICONS[route.name] ?? "info"} color={color} />
            <Text
              numberOfLines={1}
              style={[
                isActive ? typography.tabLabelActive : typography.tabLabel,
                { color },
              ]}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: ITEM_GAP,
  },

  indicator: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: INDICATOR_HEIGHT,
    backgroundColor: colors.primary,
  },

  pressed: {
    opacity: opacity.pressed,
  },
});
