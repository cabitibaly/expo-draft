import PointageCard from '@/components/visiteTabletCard';
import { validatePassword } from '@/libs/password-validator';
import { Check, X } from 'lucide-react-native';
import { ImageBackground, Text, View } from 'react-native';

interface PasswordStrengthProps {
    password: string;
    personalInfo?: (string | null | undefined)[];
}

const ITEMS = [
    { key: "minLength", label: "Au moins 8 caractères" },
    { key: "hasLowercase", label: "Une lettre minuscule" },
    { key: "hasUppercase", label: "Une lettre majuscule" },
    { key: "hasNumber", label: "Un chiffre" },
    { key: "hasSpecial", label: "Un caractère spécial (@#$%&*!)" },
    { key: "validCharacters", label: "Aucun caractère interdit (les espaces, les accents, /, \\, =, :, ?)" },
    { key: "noPersonalInfo", label: "Aucune information personnelle" },
] as const;

const BAR_COLORS = {
    weak: "bg-rouge",
    medium: "bg-jaune",
    strong: "bg-vert",
} as const;

const TEXT_COLORS = {
    weak: "text-rouge",
    medium: "text-jaune",
    strong: "text-vert",
} as const;

const Password = ({ password, personalInfo }: PasswordStrengthProps) => {
    const validation = validatePassword("1234Chia!", ["Hello", "World"]);

    const strengthLabel = validation.isValid
        ? "Valide"
        : validation.strength === "weak"
        ? "Faible"
        : "Moyen";

    return (
        <ImageBackground
            source={require("../assets/images/main-background.jpg")}
            resizeMode="cover"
            className="px-4 py-4 flex-1 items-center justify-center gap-6 bg-turquoise-2"
        >
            <View className="w-full flex-row items-center justify-between">
                <Text className="text-sm text-gris-12">Sécurité du mot de passe</Text>
                <Text className={`text-sm ${TEXT_COLORS[validation.strength]}`}>
                    {strengthLabel}
                </Text>                
            </View>
            <View className="flex-row gap-1">
                {ITEMS.map((_, index) => (
                    <View
                        key={index}
                        className={`h-1.5 flex-1 rounded-full ${
                            validation.score >= index + 1
                                ? BAR_COLORS[validation.strength]
                                : "bg-gris-11/20"
                        }`}
                    />
                ))}
            </View>

            <View className="w-full gap-2">
                {ITEMS.map(item => {
                    const valid = validation.criteria[item.key];

                    return (
                        <View
                            key={item.key}
                            className="flex-row items-center gap-2"
                            accessible
                            accessibilityLabel={`${item.label} : ${valid ? "respecté" : "non respecté"}`}
                        >
                            <View
                                className={`size-4 shrink-0 rounded-full items-center justify-center ${
                                    valid ? "bg-vert" : "bg-gris-11/20"
                                }`}
                            >
                                {valid ? (
                                    <Check size={10} strokeWidth={1.5} color="#EEEEF0" />
                                ) : (
                                    <X size={10} strokeWidth={1.5} color="#111110" />
                                )}
                            </View>

                            <Text className={`flex-1 text-sm ${valid ? "text-vert" : "text-gris-8"}`}>
                                {item.label}
                            </Text>
                        </View>
                    );
                })}
            </View>
            <PointageCard />
        </ImageBackground>
    )
}

export default Password