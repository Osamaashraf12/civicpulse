import { StyleSheet, Text, View } from "react-native";

import {
    colors,
    typography,
} from "@/theme";

export default function NewComplaintScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        New complaint
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },

  text: {
    ...typography.body,
    color: colors.text,
  },
});