import * as Device from 'expo-device';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Minus } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';

const VisiteTabletCard = () => {
    return (
        <Pressable
            onPress={() => router.push("/")}            
            className='p-2.5 bg-turquoise-5/40 w-full rounded-xl flex-row items-center justify-between gap-2'
        >                
            <LinearGradient
                colors={['#22589A', '#063162']}
                style={{
                    paddingVertical: 16,
                    paddingHorizontal: 28,
                    borderRadius: 12,
                    alignItems: 'center',
                    justifyContent: 'center',
                }}                    
            >                    
                <Text className='text-xl text-white font-medium'>
                    {
                        new Date().toLocaleString('fr-FR', { weekday: 'short'})
                    }
                </Text>
                <Text className='text-4xl text-white font-semibold'>{new Date().getDate()}</Text>
            </LinearGradient>
            <View className='flex-1 flex-col items-center justify-center gap-3'>
                <View className='w-full flex-row items-center justify-between'>
                    <View className='border-r border-gris-8 flex-1 flex-col items-center justify-end'>
                        <Text className='text-xl text-white font-medium'>
                            {
                                new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
                            }
                        </Text>
                        <Text className='text-base text-white font-regular'>Arrivée</Text>
                    </View>
                    <View className='border-r border-gris-8 flex-1 flex-col items-center justify-center'>
                        <Text className='text-xl text-white font-medium'>
                            {
                                new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
                            }
                        </Text>
                        <Text className='text-base text-white font-regular'>Départ</Text>
                    </View>
                    <View className='flex-1 flex-col items-center justify-center'>
                        <Text className='text-xl text-white font-medium'>
                            07:47
                        </Text>
                        <Text className='text-base text-white font-regular'>Durée totale</Text>
                    </View>
                </View>
                <View className='flex-row gap-1.5 items-center justify-center'>                    
                    <Text className={`text-sm text-white font-regular capitalize ${Device.deviceType === 2 ? "text-lg" : "text-sm"}`}>
                        {/* Visiteur: {                            
                            Device.deviceType === 2 ? 
                                visite?.visiteurInfo : visite?.visiteurInfo.split(" ").slice(0, 2).join(" ") + "..."
                        } */}
                        Visiteur: XXXX XXXX
                    </Text>
                    <Minus color="#EEEEF0" size={16} />
                    <Text className={`text-sm text-white font-regular capitalize ${Device.deviceType === 2 ? "text-lg" : "text-sm"}`}>
                        {/* Hôte: {
                            Device.deviceType === 2 ? 
                                visite?.employeHoteInfo : visite?.employeHoteInfo.split(" ").slice(0, 2).join(" ") + "..."
                        } */}
                        Hôte: XXXX XXXX
                    </Text>
                </View>
            </View>
        </Pressable>

    )
}

export default VisiteTabletCard