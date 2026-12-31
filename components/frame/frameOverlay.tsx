import { Size } from "@/interfaces/frame";
import { getFrame, MARGIN } from "@/utils/frame";
import { View } from "react-native";

export const FrameOverlay = ({ preview, children }: { preview: Size; children?: React.ReactNode }) => (
    <View pointerEvents="none" className="absolute inset-0">
        <View className="flex-1 bg-black/50" />
        <View className="flex-row" style={{ height: preview.width ? getFrame(preview).height : 0 }}>
            <View className="bg-black/50" style={{ width: MARGIN }} />
            <View className="flex-1">{children}</View>
            <View className="bg-black/50" style={{ width: MARGIN }} />
        </View>
        <View className="flex-1 bg-black/50" />
    </View>
);