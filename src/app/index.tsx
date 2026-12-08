import { ScrollView, StyleSheet, Text, View } from "react-native";

import { seedComplaints } from "@/api/mock/seed";
import { statusConfig } from "@/domain/statusConfig";

export default function Index() {
  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      <Text style={styles.heading}>Seed Complaints</Text>

      {seedComplaints.map((complaint) => (
        <View key={complaint.id} style={styles.complaintRow}>
          <Text style={styles.description}>
            {complaint.description}
          </Text>

          <Text style={styles.status}>
            {statusConfig[complaint.status].label}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    padding: 20,
  },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },

  complaintRow: {
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E6E9ED",
    borderRadius: 12,
  },

  description: {
    fontSize: 15,
    fontWeight: "600",
    color: "#202938",
    marginBottom: 8,
  },

  status: {
    fontSize: 13,
    color: "#0B4F8A",
  },
});
