import type { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SvgXml } from "react-native-svg";

import {
  AUTH_ART_HEIGHT,
  AUTH_ART_WIDTH,
  AUTH_GLOW_HEIGHT,
  authGlowArt,
  authHeaderArt,
} from "@/components/art/authArt";
import { Button } from "@/components/ui/Button";
import {
  art,
  colors,
  opacity,
  sizes,
  spacing,
  typography,
} from "@/theme";

const TITLE_TOP = 86;
const TITLE_LETTER_SPACING = 0.24;
const FORM_PADDING_TOP = 26;
const COMPACT_PADDING_TOP = 22;
const COMPACT_GAP = 14;
const FOOTER_PADDING = 28;

type AuthScreenProps = {
  titleLines: readonly [string, string];
  titleLabel: string;
  intro: string;
  // Register has one more field, so its spacing is tighter.
  compact?: boolean;
  // The form fields.
  children: ReactNode;
  // Shown between the fields and the button.
  notice?: ReactNode;
  submit: { label: string; loading: boolean; onPress: () => void };
  footer: {
    text: string;
    linkLabel: string;
    onPress: () => void;
    disabled: boolean;
  };
};

export function AuthScreen({
  titleLines,
  titleLabel,
  intro,
  compact = false,
  children,
  notice,
  submit,
  footer,
}: AuthScreenProps) {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const artScale = width / AUTH_ART_WIDTH;
  const headerHeight = AUTH_ART_HEIGHT * artScale;

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        bounces={false}
      >
        <View style={styles.header}>
          <View
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            <SvgXml
              xml={authHeaderArt}
              width={width}
              height={headerHeight}
            />
          </View>
          <View
            accessible
            accessibilityRole="header"
            accessibilityLabel={titleLabel}
            style={[styles.titleBlock, { top: TITLE_TOP * artScale }]}
          >
            <Text style={styles.title}>{titleLines[0]}</Text>
            <Text style={styles.title}>{titleLines[1]}</Text>
          </View>
        </View>

        <View style={[styles.form, compact && styles.formCompact]}>
          <View
            style={styles.glow}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            <SvgXml
              xml={authGlowArt}
              width={width}
              height={AUTH_GLOW_HEIGHT}
            />
          </View>

          <Text style={[styles.intro, compact && styles.introCompact]}>
            {intro}
          </Text>

          <View style={[styles.fields, compact && styles.fieldsCompact]}>
            {children}
            {notice}
          </View>

          <View style={[styles.submit, compact && styles.submitCompact]}>
            <Button
              label={submit.label}
              loading={submit.loading}
              onPress={submit.onPress}
            />
          </View>

          <View
            style={[
              styles.footer,
              { paddingBottom: Math.max(FOOTER_PADDING, insets.bottom) },
            ]}
          >
            <Text style={styles.footerText}>{footer.text}</Text>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={footer.linkLabel}
              disabled={footer.disabled}
              onPress={footer.onPress}
              style={({ pressed }) => [
                styles.link,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.linkText}>{footer.linkLabel}</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  content: {
    flexGrow: 1,
  },

  header: {
    borderBottomWidth: 1,
    borderBottomColor: art.headerBorder,
    overflow: "hidden",
  },

  titleBlock: {
    position: "absolute",
    left: 0,
    right: 0,
  },

  title: {
    ...typography.title,
    letterSpacing: TITLE_LETTER_SPACING,
    color: colors.text,
    textAlign: "center",
  },

  form: {
    flexGrow: 1,
    paddingTop: FORM_PADDING_TOP,
    paddingHorizontal: spacing.lg,
  },

  formCompact: {
    paddingTop: COMPACT_PADDING_TOP,
  },

  glow: {
    position: "absolute",
    top: 0,
    left: 0,
    pointerEvents: "none",
  },

  intro: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: "center",
    marginBottom: spacing.xl,
  },

  introCompact: {
    marginBottom: COMPACT_GAP,
  },

  fields: {
    gap: spacing.lg,
  },

  fieldsCompact: {
    gap: COMPACT_GAP,
  },

  submit: {
    marginTop: spacing.xxl,
  },

  submitCompact: {
    marginTop: spacing.xl,
  },

  footer: {
    marginTop: "auto",
    paddingTop: spacing.lg,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.xs,
  },

  footerText: {
    ...typography.body,
    color: colors.textMuted,
  },

  link: {
    minHeight: sizes.touch,
    paddingHorizontal: spacing.xs,
    justifyContent: "center",
  },

  linkText: {
    ...typography.label,
    color: colors.primary,
  },

  pressed: {
    opacity: opacity.pressed,
  },
});
