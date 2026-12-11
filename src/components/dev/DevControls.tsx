import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/Button";

import { mockSettings } from "@/api/mock/settings";
import { complaintKeys } from "@/hooks/complaints";

import { spacing } from "@/theme";

export function DevControls() {
  const queryClient = useQueryClient();

  const [shouldFail, setShouldFail] = useState(
    mockSettings.shouldFail
  );

  const [emptyList, setEmptyList] = useState(
    mockSettings.emptyList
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

  buttonContainer: {
    flex: 1,
  },
});