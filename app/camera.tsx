import { FlashAutoIcon } from '@/components/flashAutoIcon';
import { FlashOffIcon } from '@/components/flashOffIcon';
import { FlashOnIcon } from '@/components/flashOnIcon';
import { CameraView, FlashMode } from 'expo-camera';
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { useRef, useState } from 'react';
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from 'react-native';

type CapturedImage = { uri: string; width: number; height: number };

const Camera = () => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [flashMode, setFlashMode] = useState<FlashMode>("auto");
    const [original, setOriginal] = useState<CapturedImage | null>(null);
    const [processed, setProcessed] = useState<CapturedImage | null>(null);
    const cameraRef = useRef<CameraView>(null);    

    const toggleFlashMode = () => {
        setFlashMode((current) => {
            if (current === "auto") return "on";
            if (current === "on") return "off";
            return "auto";
        });
    };

    // const takePhoto = async () => {
    //     if (!cameraRef.current) return;

    //     setIsLoading(true);

    //     try {
    //         const photo = await cameraRef.current.takePictureAsync({
    //             quality: 0.8,                
    //         });
             
    //         const context = ImageManipulator.manipulate(photo?.uri);
    //         context.resize({width: 600})
    //         const image = await context.renderAsync();   
    //         console.log(`Après resize : ${image.width}x${image.height}`);         
    //         // await uploadHandler(photo.uri);
    //         // console.log("Photo capturée :", photo?.uri);
    //     } catch (error) {
    //         console.error("Erreur lors de la capture :", error);
    //     } finally {
    //         setIsLoading(false);
    //     }
    // };

    const takePhoto = async () => {
        if (!cameraRef.current) return;

        setIsLoading(true);

        try {
            const photo = await cameraRef.current.takePictureAsync({ quality: 1 });
            setOriginal({ uri: photo.uri, width: photo.width, height: photo.height });

            const context = ImageManipulator.manipulate(photo.uri);
            context.resize({ width: 1080 });

            const image = await context.renderAsync();
            const result = await image.saveAsync({
                compress: 0.7,
                format: SaveFormat.JPEG,
            });
            setProcessed({ uri: result.uri, width: result.width, height: result.height });

            // await uploadHandler(result.uri);
        } catch (error) {
            console.error("Erreur lors de la capture :", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <View style={{ flex: 1 }} className="justify-center">
           { 
                original && processed ?
                    <View className="flex-1 items-center justify-center p-2">
                        <View className="flex-1 items-center">
                            <Image
                                source={{ uri: original.uri }}
                                className="w-[200px] h-[300px] bg-neutral-800 object-cover"
                            />
                            <Text className="mt-1 text-xs text-black">
                                Original : {original.width}×{original.height}
                            </Text>
                        </View>

                        <View className="flex-1 items-center">
                            <Image
                                source={{ uri: processed.uri }}
                                className="w-[200px] h-[300px] bg-neutral-800 object-cover"
                            />
                            <Text className="mt-1 text-xs text-black">
                                Traitée : {processed.width}×{processed.height}
                            </Text>
                        </View>
                    </View>
                :
                    <CameraView
                        ref={cameraRef}
                        style={{ flex: 1 }}
                        facing="back"
                        flash={flashMode}
                    />
            }
            <View className="absolute bottom-16 w-full flex-row items-center justify-center">
                <TouchableOpacity
                    onPress={toggleFlashMode}
                    activeOpacity={0.9}
                    className="absolute left-4"
                >
                    {flashMode === "auto" && (
                        <FlashAutoIcon color="#EEEEF0" size={32} />
                    )}

                    {flashMode === "on" && (
                        <FlashOnIcon color="#EEEEF0" size={32} />
                    )}

                    {flashMode === "off" && (
                        <FlashOffIcon color="#EEEEF0" size={32} />
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={takePhoto}
                    className="size-20 rounded-full border-2 border-gris-12 p-1"
                    activeOpacity={0.8}
                >
                    <View className="flex-1 rounded-full bg-gris-12" />
                </TouchableOpacity>
            </View>
            {
                isLoading &&
                <View className="bg-gris-1/70 absolute top-0 w-full h-full items-center justify-center">
                    <ActivityIndicator size="large" color="#EEEEF0" />
                </View> 
            }           
        </View>
    );
};

export default Camera