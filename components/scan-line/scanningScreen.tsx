import { ScanLine } from '@/components/scan-line/scanLine';
import { Size } from '@/interfaces/frame';
import { getFrame } from '@/utils/frame';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react-native';
import { Image, View } from 'react-native';
import { FrameOverlay } from '../frame/frameOverlay';

const CORNERS = [
    { Icon: ChevronLeftIcon, position: 'left-0 top-0 rotate-45' },
    { Icon: ChevronLeftIcon, position: 'left-0 bottom-0 -rotate-45' },
    { Icon: ChevronRightIcon, position: 'right-0 top-0 -rotate-45' },
    { Icon: ChevronRightIcon, position: 'right-0 bottom-0 rotate-45' },
];

export const ScanningScreen = ({ uri, preview }: { uri: string; preview: Size }) => (
    <View className="flex-1">
        <Image source={{ uri }} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
        <FrameOverlay preview={preview}>
            <ScanLine height={getFrame(preview).height} duration={2000} color="#FF1474" />
        </FrameOverlay>
    </View>
);