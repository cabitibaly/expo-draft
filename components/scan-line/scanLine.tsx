
import { useEffect } from "react";
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

interface ScanLineProps {
    height: number;
    duration?: number;
    color?: string;
}

export function ScanLine({
    height,
    duration = 2000,
    color = "#00E5FF",
}: ScanLineProps) {
    const translateY = useSharedValue(0);

    useEffect(() => {
        translateY.value = withRepeat(
            withTiming(height, {
                duration,
                easing: Easing.linear,
            }),
            -1,
            true            
        );

        return () => {
            translateY.value = 0;
        };
    }, [height, duration]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
    }));

    return (
            <Animated.View
                className="absolute left-0 right-0 top-0 h-[2px] z-50"
                style={[
                    { 
                        backgroundColor: color,
                        shadowColor: color,
                        shadowOpacity: 0.9,
                        shadowRadius: 10,
                        elevation: 5,
                    },
                    animatedStyle,
                ]}
            />
    );
}
