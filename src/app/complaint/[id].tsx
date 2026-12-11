import { StyleSheet, Text, View } from "react-native";

import { useLocalSearchParams } from "expo-router";

import {
    colors,
    typography,
} from "@/theme";

export default function ComplaintDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {id}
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