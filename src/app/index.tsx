import { useState } from "react";

import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { mockSettings } from "@/api/mock/settings";
import { isApiError } from "@/domain/errors";
import { statusConfig } from "@/domain/statusConfig";
import { useComplaints } from "@/hooks/complaints";

// Convert an unknown error into readable text.
function describeError(error: unknown): string {
  if (isApiError(error)) {
    return `${error.kind}: ${error.message}`;
  }

  return "Unexpected error";
}

export default function Index() {
  const {
    data,
    error,
    isPending,
    isError,
    refetch,
  } = useComplaints();

  const [shouldFail, setShouldFail] = useState(
    mockSettings.shouldFail
  );

  function toggleFailure() {
    const nextValue = !mockSettings.shouldFail;

    mockSettings.shouldFail = nextValue;
    setShouldFail(nextValue);

    void refetch();
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.heading}>
        CivicPulse — API Test
      </Text>

      <View style={styles.switchSection}>
        <Text>
          Mock failure: {shouldFail ? "ON" : "OFF"}
        </Text>

        <Button
          title={
            shouldFail
              ? "Turn failure OFF"
              : "Turn failure ON"
          }
          onPress={toggleFailure}
        />
      </View>

      {isPending ? (
        <Text style={styles.message}>
          Loading…
        </Text>
      ) : isError ? (
        <View style={styles.errorSection}>
          <Text style={styles.errorText}>
            {describeError(error)}
          </Text>

          <Button
            title="Try again"
            onPress={() => {
              void refetch();
            }}
          />
        </View>
      ) : (
        <View>
          <Text style={styles.sectionHeading}>
            Complaints ({data?.length ?? 0})
          </Text>

          {(data ?? []).map((complaint) => (
            <View
              key={complaint.id}
              style={styles.complaintRow}
            >
              <Text style={styles.description}>
                {complaint.description}
              </Text>

              <Text style={styles.status}>
                {statusConfig[complaint.status].label}
              </Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  container: {
    padding: 20,
    paddingBottom: 40,
  },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },

  switchSection: {
    marginBottom: 20,
  },

  sectionHeading: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },

  message: {
    fontSize: 16,
    marginVertical: 15,
  },

  errorSection: {
    marginVertical: 15,
  },

  errorText: {
    fontSize: 15,
    marginBottom: 12,
  },

  complaintRow: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },

  description: {
    fontSize: 15,
  },

  status: {
    fontSize: 13,
    marginTop: 5,
  },
});