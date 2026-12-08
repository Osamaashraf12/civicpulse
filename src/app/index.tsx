import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors, fontFamily, radius, spacing, typography } from "@/theme";

export default function Index() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.introduction}>
          <Text style={styles.title}>CivicPulse</Text>
          <Text style={styles.body}>
            A shared design system for the resident app.
          </Text>
          <Text style={styles.caption}>
            Theme and Inter font loading test
          </Text>
        </View>

        <View style={styles.primaryBox}>
          <Text style={styles.primaryLabel}>Primary color test</Text>
        </View>

        <View style={styles.fontSamples}>
          <Text style={styles.sampleRegular}>
            400 Regular — The quick brown fox jumps over the lazy dog.
          </Text>
          <Text style={styles.sampleMedium}>
            500 Medium — The quick brown fox jumps over the lazy dog.
          </Text>
          <Text style={styles.sampleSemiBold}>
            600 SemiBold — The quick brown fox jumps over the lazy dog.
          </Text>
          <Text style={styles.sampleBold}>
            700 Bold — The quick brown fox jumps over the lazy dog.
          </Text>
          <Text style={styles.sampleExtraBold}>
            800 ExtraBold — The quick brown fox jumps over the lazy dog.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.xl,
    gap: spacing.xl,
  },
  introduction: {
    gap: spacing.sm,
  },
  title: {
    ...typography.title,
    color: colors.text,
  },
  body: {
    ...typography.body,
    color: colors.textSecondary,
  },
  caption: {
    ...typography.caption,
    color: colors.textMuted,
  },
  primaryBox: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.lg,
  },
  primaryLabel: {
    ...typography.label,
    color: colors.textOnPrimary,
  },
  fontSamples: {
    gap: spacing.md,
  },
  sampleRegular: {
    ...typography.body,
    fontFamily: fontFamily.regular,
    color: colors.text,
  },
  sampleMedium: {
    ...typography.body,
    fontFamily: fontFamily.medium,
    color: colors.text,
  },
  sampleSemiBold: {
    ...typography.body,
    fontFamily: fontFamily.semiBold,
    color: colors.text,
  },
  sampleBold: {
    ...typography.body,
    fontFamily: fontFamily.bold,
    color: colors.text,
  },
  sampleExtraBold: {
    ...typography.body,
    fontFamily: fontFamily.extraBold,
    color: colors.text,
  },
});
