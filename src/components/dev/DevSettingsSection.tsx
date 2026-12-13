import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";

import { mockSettings } from "@/api/mock/settings";
import { DevChip } from "@/components/dev/DevChip";
import { DevSwitchRow } from "@/components/dev/DevSwitchRow";
import { Button } from "@/components/ui/Button";
import { complaintKeys } from "@/hooks/complaints";
import { notificationKeys } from "@/hooks/notifications";
import { colors, spacing, typography } from "@/theme";

const DELAY_OPTIONS = [0, 600, 2000, 5000];

// No seed complaint has this id.
const UNKNOWN_ID = "c-99";

type DevSettingsSectionProps = {
  // Called before leaving the screen, so the sheet closes.
  onNavigate: () => void;
};

export function DevSettingsSection({ onNavigate }: DevSettingsSectionProps) {
  const queryClient = useQueryClient();
  const router = useRouter();

  const [shouldFail, setShouldFail] = useState(mockSettings.shouldFail);
  const [emptyList, setEmptyList] = useState(mockSettings.emptyList);
  const [expireNext, setExpireNext] = useState(
    mockSettings.expireNextRequest
  );
  const [delayMs, setDelayMs] = useState(mockSettings.delayMs);

  function changeFail(value: boolean): void {
    mockSettings.shouldFail = value;
    setShouldFail(value);
  }

  function changeEmpty(value: boolean): void {
    mockSettings.emptyList = value;
    setEmptyList(value);
  }

  function changeExpire(value: boolean): void {
    mockSettings.expireNextRequest = value;
    setExpireNext(value);
  }

  function changeDelay(value: number): void {
    mockSettings.delayMs = value;
    setDelayMs(value);
  }

  // Keeps the data on screen, so a failure shows the refresh banner.
  function refreshLists(): void {
    void queryClient.invalidateQueries({ queryKey: complaintKeys.all });
    void queryClient.invalidateQueries({ queryKey: notificationKeys.all });
  }

  // Drops the data, so the screens show their skeletons again.
  function reloadLists(): void {
    void queryClient.resetQueries({ queryKey: complaintKeys.all });
    void queryClient.resetQueries({ queryKey: notificationKeys.all });
  }

  function openUnknown(): void {
    onNavigate();
    router.push({
      pathname: "/complaint/[id]",
      params: { id: UNKNOWN_ID },
    });
  }

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.title}>
        Requests
      </Text>

      <DevSwitchRow
        label="Fail all requests"
        value={shouldFail}
        onChange={changeFail}
      />

      <DevSwitchRow
        label="Empty lists"
        value={emptyList}
        onChange={changeEmpty}
      />

      <DevSwitchRow
        label="Expire session on the next request"
        value={expireNext}
        onChange={changeExpire}
      />

      <Text style={styles.caption}>Delay: {delayMs} ms</Text>

      <View style={styles.chips}>
        {DELAY_OPTIONS.map((value) => (
          <DevChip
            key={value}
            label={`${value} ms`}
            selected={value === delayMs}
            onPress={() => changeDelay(value)}
          />
        ))}
      </View>

      <Button
        label="Refresh lists"
        variant="secondary"
        onPress={refreshLists}
      />

      <Button
        label="Reload lists (skeletons)"
        variant="secondary"
        onPress={reloadLists}
      />

      <Button
        label="Open unknown complaint"
        variant="secondary"
        onPress={openUnknown}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.md,
  },

  title: {
    ...typography.sectionTitle,
    color: colors.text,
  },

  caption: {
    ...typography.caption,
    color: colors.textMuted,
  },

  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
});
