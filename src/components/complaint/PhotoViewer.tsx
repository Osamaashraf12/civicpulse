import { Image } from "expo-image";
import { useState } from "react";
import {
  Modal,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/ui/Icon";
import {
  colors,
  iconSizes,
  opacity,
  sizes,
  spacing,
  typography,
} from "@/theme";

type PhotoViewerProps = {
  photos: string[];
  // The photo on screen, or null while the viewer is closed.
  index: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
};

const DOTS_HEIGHT = 72;
const DOT_SIZE = 10;
const ACTIVE_DOT_WIDTH = 24;

type LargePhotoProps = {
  uri: string;
  size: number;
  label: string;
};

function LargePhoto({ uri, size, label }: LargePhotoProps) {
  const [failed, setFailed] = useState(false);

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={failed ? `${label}, could not load` : label}
      style={[styles.photo, { width: size, height: size }]}
    >
      {/* Shows while loading and if the picture cannot load. */}
      <Icon name="image" size={iconSizes.xl} color={colors.surface} />

      {failed ? null : (
        <Image
          source={{ uri }}
          style={StyleSheet.absoluteFill}
          contentFit="contain"
          onError={() => setFailed(true)}
        />
      )}
    </View>
  );
}

export function PhotoViewer({
  photos,
  index,
  onChangeIndex,
  onClose,
}: PhotoViewerProps) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const current = index ?? 0;
  const uri = photos[current];
  const position = `${current + 1} of ${photos.length}`;

  return (
    <Modal
      visible={index !== null}
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <StatusBar barStyle="light-content" />

      <View
        accessibilityViewIsModal
        style={[
          styles.root,
          { paddingTop: insets.top, paddingBottom: insets.bottom },
        ]}
      >
        <View style={styles.bar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close photo viewer"
            onPress={onClose}
            style={({ pressed }) => [
              styles.close,
              pressed && styles.pressed,
            ]}
          >
            <Icon name="close" color={colors.surface} />
          </Pressable>

          <Text accessibilityLiveRegion="polite" style={styles.position}>
            {position}
          </Text>
        </View>

        <View style={styles.stage}>
          {uri !== undefined ? (
            <LargePhoto
              key={uri}
              uri={uri}
              size={width}
              label={`Photo ${position}`}
            />
          ) : null}

          {photos.length > 1 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Next photo"
              // After the last photo it goes back to the first.
              onPress={() => onChangeIndex((current + 1) % photos.length)}
              style={({ pressed }) => [
                styles.next,
                pressed && styles.pressed,
              ]}
            >
              <Icon name="chevronRight" color={colors.surface} />
            </Pressable>
          ) : null}
        </View>

        <View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={styles.dots}
        >
          {photos.map((photo, dotIndex) => (
            <View
              key={`${dotIndex}-${photo}`}
              style={[styles.dot, dotIndex === current && styles.dotActive]}
            />
          ))}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.text,
  },

  bar: {
    height: sizes.header,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingLeft: spacing.xs,
    paddingRight: spacing.sm,
  },

  close: {
    width: sizes.touch,
    height: sizes.touch,
    borderRadius: sizes.touch / 2,
    alignItems: "center",
    justifyContent: "center",
  },

  position: {
    ...typography.label,
    color: colors.surface,
  },

  stage: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  photo: {
    alignItems: "center",
    justifyContent: "center",
  },

  next: {
    position: "absolute",
    right: spacing.md,
    top: "50%",
    marginTop: -sizes.touch / 2,
    width: sizes.touch,
    height: sizes.touch,
    borderRadius: sizes.touch / 2,
    backgroundColor: colors.onDarkControl,
    alignItems: "center",
    justifyContent: "center",
  },

  dots: {
    height: DOTS_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: DOT_SIZE,
  },

  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: colors.onDarkDot,
  },

  dotActive: {
    width: ACTIVE_DOT_WIDTH,
    backgroundColor: colors.surface,
  },

  pressed: {
    opacity: opacity.pressed,
  },
});
