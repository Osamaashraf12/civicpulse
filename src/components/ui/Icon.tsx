import { useEffect, useRef } from "react";
import {
    Animated,
    Easing,
} from "react-native";

import Svg, {
    Circle,
    Path,
    Rect,
} from "react-native-svg";

import { durations, iconSizes } from "@/theme";

const ICON_VIEWBOX = "0 0 24 24";
const ICON_STROKE_WIDTH = 1.75;

const icons = {
    // AI Processing
    spinner: (
        <Path d="M12 3a9 9 0 1 0 9 9" />
    ),

    // Under Review
    search: (
        <>
            <Circle cx="11" cy="11" r="6" />
            <Path d="M20 20l-4.5-4.5" />
        </>
    ),

    // Need More Information
    helpCircle: (
        <>
            <Circle cx="12" cy="12" r="9" />
            <Path d="M9.5 9.5a2.5 2.5 0 0 1 5 .5c0 1.7-2.5 2-2.5 3.5M12 17v.01" />
        </>
    ),

    // Resolved
    checkCircle: (
        <>
            <Circle cx="12" cy="12" r="9" />
            <Path d="M8 12.5l3 3 5-6" />
        </>
    ),

    // Rejected
    xCircle: (
        <>
            <Circle cx="12" cy="12" r="9" />
            <Path d="M9 9l6 6M15 9l-6 6" />
        </>
    ),

    // Blocked
    blocked: (
        <>
            <Circle cx="12" cy="12" r="9" />
            <Path d="M5.6 5.6l12.8 12.8" />
        </>
    ),

    // Closed
    lock: (
        <>
            <Rect
                height="9"
                rx="2"
                width="14"
                x="5"
                y="11"
            />
            <Path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </>
    ),

    // Reopened
    reopen: (
        <>
            <Path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <Path d="M3 3v5h5" />
        </>
    ),
    plus: <Path d="M12 5v14M5 12h14" />,

    inbox: (
        <>
            <Path d="M4 13l2-8h12l2 8v6H4z" />
            <Path d="M4 13h5l1 2h4l1-2h5" />
        </>
    ),

    wifiOff: (
        <Path d="M2 8.8a15 15 0 0 1 4.2-2.6M8.5 5.2A15 15 0 0 1 22 8.8M5 12.5a10 10 0 0 1 3.2-2M10.7 9.2A10 10 0 0 1 19 12.5M8.5 16.4a5 5 0 0 1 7 0M12 20h.01M2 2l20 20" />
    ),
    image: (
        <>
            <Rect x="3" y="4" width="18" height="16" rx="2" />
            <Circle cx="9" cy="10" r="1.5" />
            <Path d="M21 16l-5-5-8 8" />
        </>
    ),

    // Back button
    arrowLeft: (
        <Path d="M19 12H5M12 19l-7-7 7-7" />
    ),

    // Add photo, Take a photo
    camera: (
        <>
            <Path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
            <Circle cx="12" cy="13" r="3.5" />
        </>
    ),

    // Warning banner
    warning: (
        <>
            <Path d="M12 4l9.5 16h-19z" />
            <Path d="M12 10v4M12 17.5v.01" />
        </>
    ),

    // Choose location
    mapPin: (
        <>
            <Path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
            <Circle cx="12" cy="10" r="2.5" />
        </>
    ),

    // Error banner, field errors
    alertCircle: (
        <>
            <Circle cx="12" cy="12" r="9" />
            <Path d="M12 8v5M12 16.5v.01" />
        </>
    ),

    // Remove photo, close sheet
    close: (
        <Path d="M6 6l12 12M18 6L6 18" />
    ),

    // Info banner
    info: (
        <>
            <Circle cx="12" cy="12" r="9" />
            <Path d="M12 11v5M12 8v.01" />
        </>
    ),

    // Map load error
    mapOff: (
        <>
            <Path d="M9 4L3 6.5v13L9 17l6 3 6-2.5v-13L15 7 9 4z" />
            <Path d="M9 4v13M15 7v13M2 2l20 20" />
        </>
    ),

    // Photo viewer, next photo
    chevronRight: (
        <Path d="M9 5l7 7-7 7" />
    ),
} as const;

export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as IconName[];

type IconProps = {
    name: IconName;
    color: string;
    size?: number;
    spin?: boolean;
};

// Icons are decorative: the parent control carries the label.
export function Icon({
    name,
    color,
    size = iconSizes.md,
    spin = false,
}: IconProps) {
    const rotation = useRef(
        new Animated.Value(0),
    ).current;

    useEffect(() => {
        if (!spin) {
            return;
        }

        const animation = Animated.loop(
            Animated.timing(rotation, {
                toValue: 1,
                duration: durations.spinner,
                easing: Easing.linear,
                useNativeDriver: true,
            }),
        );

        animation.start();

        return () => {
            animation.stop();
        };
    }, [spin, rotation]);

    const rotate = rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ["0deg", "360deg"],
    });

    const svg = (
        <Svg
            width={size}
            height={size}
            viewBox={ICON_VIEWBOX}
            fill="none"
            stroke={color}
            strokeWidth={ICON_STROKE_WIDTH}
            strokeLinecap="round"
            strokeLinejoin="round"
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
        >
            {icons[name]}
        </Svg>
    );

    if (spin) {
        return (
            <Animated.View
                style={{
                    transform: [{ rotate }],
                }}
            >
                {svg}
            </Animated.View>
        );
    }

    return svg;
}
