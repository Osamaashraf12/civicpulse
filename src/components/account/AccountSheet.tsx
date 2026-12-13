import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useAuth } from "@/auth/AuthProvider";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import {
  colors,
  fontFamily,
  glass,
  radius,
  spacing,
  typography,
} from "@/theme";

const AVATAR_SIZE = 56;

// "Mariam Hassan" gives "MH".
function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/);
  const first = words[0]?.charAt(0) ?? "";
  const last =
    words.length > 1 ? (words[words.length - 1]?.charAt(0) ?? "") : "";

  return `${first}${last}`.toUpperCase();
}

type AccountSheetProps = {
  visible: boolean;
  onClose: () => void;
};

export function AccountSheet({ visible, onClose }: AccountSheetProps) {
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout(): Promise<void> {
    setIsLoggingOut(true);
    await logout();
  }

  return (
    <BottomSheet
      visible={visible}
      title="Account"
      onClose={onClose}
      closeDisabled={isLoggingOut}
      gap={spacing.lg}
    >
      {user !== null ? (
        <View style={styles.identity}>
          <View
            style={styles.avatar}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            <Text style={styles.initials}>{initialsOf(user.name)}</Text>
          </View>
          <View style={styles.details}>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
        </View>
      ) : null}

      <Button
        variant="secondary"
        icon="logOut"
        label={isLoggingOut ? "Logging out…" : "Log out"}
        loading={isLoggingOut}
        onPress={() => {
          void handleLogout();
        }}
      />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  identity: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.lg,
  },

  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: glass.border,
    backgroundColor: colors.primaryTint,
    alignItems: "center",
    justifyContent: "center",
  },

  initials: {
    ...typography.sectionTitle,
    fontFamily: fontFamily.bold,
    color: colors.primary,
  },

  details: {
    flex: 1,
  },

  name: {
    ...typography.sectionTitle,
    color: colors.text,
  },

  email: {
    ...typography.body,
    color: colors.textMuted,
  },
});
