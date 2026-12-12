import { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";

import { useQueryClient } from "@tanstack/react-query";
import { useFocusEffect, useRouter } from "expo-router";

import { Button } from "@/components/ui/Button";

import { mockSettings } from "@/api/mock/settings";
import { complaintKeys } from "@/hooks/complaints";

import { spacing } from "@/theme";

// No seed complaint has this id.
const UNKNOWN_ID = "c-99";

export function DevControls() {
  const queryClient = useQueryClient();
  const router = useRouter();

  const [shouldFail, setShouldFail] = useState(
    mockSettings.shouldFail
  );

  const [emptyList, setEmptyList] = useState(
    mockSettings.emptyList
  );

  // The panel on another screen may have changed the settings.
  useFocusEffect(
    useCallback(() => {
      setShouldFail(mockSettings.shouldFail);
      setEmptyList(mockSettings.emptyList);
    }, [])
  );

  function toggleFail(): void {
    const next = !shouldFail;

    mockSettings.shouldFail = next;
    setShouldFail(next);
  }

  function toggleEmpty(): void {
    const next = !emptyList;

    mockSettings.emptyList = next;
    setEmptyList(next);
  }

  function reload(): void {
    void queryClient.resetQueries({
      queryKey: complaintKeys.all,
    });
  }

  function openUnknown(): void {
    router.push({
      pathname: "/complaint/[id]",
      params: { id: UNKNOWN_ID },
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <Button
          label={`Fail: ${shouldFail ? "on" : "off"}`}
          variant="secondary"
          onPress={toggleFail}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          label={`Empty: ${emptyList ? "on" : "off"}`}
          variant="secondary"
          onPress={toggleEmpty}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          label="Reset"
          variant="secondary"
          onPress={reload}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Button
          label="Bad id"
          variant="secondary"
          onPress={openUnknown}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },

  // Widths follow the labels, which differ in length.
  buttonContainer: {
    flexGrow: 1,
  },
});
