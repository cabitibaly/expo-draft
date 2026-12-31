import { FlashAutoIcon } from '@/components/flashAutoIcon';
import { FlashOffIcon } from '@/components/flashOffIcon';
import { FlashOnIcon } from '@/components/flashOnIcon';
import { ScanningScreen } from '@/components/scan-line/scanningScreen';
import { useOcrService } from '@/hooks/useOcrService';
import { CapturedImage, Size } from '@/interfaces/frame';
import { getFrame, MARGIN, MAX_WIDTH, RATIO } from '@/utils/frame';
import { CameraView, FlashMode } from 'expo-camera';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { useRef, useState } from 'react';
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from 'react-native';

// Traduit le cadre de l'écran en pixels de la photo (aperçu en mode "cover")
const getCrop = (photo: Size, preview: Size) => {
    const frame = getFrame(preview);
    const scale = Math.max(preview.width / photo.width, preview.height / photo.height);
    const offsetX = (photo.width * scale - preview.width) / 2;
    const offsetY = (photo.height * scale - preview.height) / 2;

    return {
        originX: Math.round((frame.x + offsetX) / scale),
        originY: Math.round((frame.y + offsetY) / scale),
        width: Math.floor(frame.width / scale),
        height: Math.floor(frame.height / scale),
    };
};

const Camera = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [flashMode, setFlashMode] = useState<FlashMode>('auto');
    const [preview, setPreview] = useState<Size>({ width: 0, height: 0 });
    const [original, setOriginal] = useState<CapturedImage | null>(null);
    const [processed, setProcessed] = useState<CapturedImage | null>(null);
    const [scanHeight, setScanHeight] = useState<number>(0);
    const cameraRef = useRef<CameraView>(null);
    const { ocrService, isPending, isSuccess, isError, reset } = useOcrService();    

    const toggleFlashMode = () => {
        setFlashMode((current) => {
            if (current === 'auto') return 'on';
            if (current === 'on') return 'off';
            return 'auto';
        });
    };

    const takePhoto = async () => {
        if (!cameraRef.current || !preview.width || isLoading) return;
        setIsLoading(true);                
        try {
            const photo = await cameraRef.current.takePictureAsync({ quality: 1 });
            setOriginal({ uri: photo.uri, width: photo.width, height: photo.height });
            const crop = getCrop(photo, preview);

            const context = ImageManipulator.manipulate(photo.uri);
            context.crop(crop);
            if (crop.width > MAX_WIDTH) context.resize({ width: MAX_WIDTH });

            const image = await context.renderAsync();
            const result = await image.saveAsync({ compress: 0.9, format: SaveFormat.JPEG });

            setProcessed({ uri: result.uri, width: result.width, height: result.height });  
            const debut = performance.now();          
            ocrService(result.uri)          
            const duree = performance.now() - debut;
            console.log(`ocrservice : ${duree.toFixed(0)} ms`);  
        } catch (error) {
            console.error('Erreur lors de la capture :', error);
        } finally {
            setIsLoading(false);
        }
    };

    const retake = () => {
        reset();
        setOriginal(null);
        setProcessed(null);
    };

    if (original) {
        if (isError) {
            return (
                <View className="flex-1 items-center justify-center p-4">
                    <Text className="text-black">La lecture a échoué.</Text>
                    <TouchableOpacity onPress={retake} className="mt-8 rounded-full bg-black px-6 py-3">
                        <Text className="text-white">Reprendre</Text>
                    </TouchableOpacity>
                </View>
            );
        }
        
        if (processed && isSuccess) {
            return (
                <View className="flex-1 items-center justify-center p-4">
                    <Image source={{ uri: original.uri }} resizeMode="contain" className="w-[200px] h-[300px]" />
                    <Text className="mt-1 text-xs text-black">
                        Original : {original.width}×{original.height}
                    </Text>
                    <Image
                        source={{ uri: processed.uri }}
                        resizeMode="contain"
                        style={{ width: '100%', aspectRatio: RATIO, marginTop: 40}}
                    />                                            
                    <Text className="mt-1 text-xs text-black">
                        Traitée : {processed.width}×{processed.height}
                    </Text>

                    <TouchableOpacity onPress={retake} className="mt-8 rounded-full bg-black px-6 py-3">
                        <Text className="text-white">Reprendre</Text>
                    </TouchableOpacity>
                </View>
            )
        };

        return <ScanningScreen uri={original.uri} preview={preview} />;
    }

    const frame = getFrame(preview);

    return (
        <View style={{ flex: 1 }}>
                <View style={{ flex: 1 }} onLayout={(e) => setPreview(e.nativeEvent.layout)}>
                    <CameraView 
                        ref={cameraRef} 
                        style={{ flex: 1 }} 
                        facing="back" 
                        flash={flashMode} 
                        
                    />

                    <View pointerEvents="none" className="absolute inset-0">
                        <View className="flex-1 bg-black/50" />
                        <View className="flex-row" style={{ height: preview.width ? frame.height : 0 }}>
                            <View className="bg-black/50" style={{ width: MARGIN }} />
                            <View className="flex-1" />
                            <View className="bg-black/50" style={{ width: MARGIN }} />
                        </View>
                        <View className="flex-1 bg-black/50" />
                    </View>
                </View>

                <View className="absolute bottom-16 w-full flex-row items-center justify-center">
                    <TouchableOpacity onPress={toggleFlashMode} activeOpacity={0.9} className="absolute left-4">
                        {flashMode === 'auto' && <FlashAutoIcon color="#EEEEF0" size={32} />}
                        {flashMode === 'on' && <FlashOnIcon color="#EEEEF0" size={32} />}
                        {flashMode === 'off' && <FlashOffIcon color="#EEEEF0" size={32} />}
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={async () => await takePhoto()}
                        disabled={isLoading}
                        className="size-20 rounded-full border-2 border-gris-12 p-1"
                        activeOpacity={0.8}
                    >
                        <View className="flex-1 rounded-full bg-gris-12" />
                    </TouchableOpacity>
                </View>
                
                {
                    isLoading && (
                        <View className="bg-gris-1/70 absolute top-0 w-full h-full items-center justify-center">
                            <ActivityIndicator size="large" color="#EEEEF0" />
                        </View>
                    )
                }
        </View>
    );
};

export default Camera;