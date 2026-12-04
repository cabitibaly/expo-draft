import { BarcodeScanningResult, CameraView, useCameraPermissions } from "expo-camera";
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function ExplorationCode() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [resume, setResume] = useState<string>("");

  if (!permission?.granted) {
    return <Button title="Autoriser la caméra" onPress={requestPermission} />;
  }

    const onScan = ({ type, data, raw }: BarcodeScanningResult) => {
        setScanned(true); // évite les lectures en rafale

        // const nonImprimables = [...data].filter((c) => {
        //     const code = c.charCodeAt(0);
        //     return code < 32 && c !== "\n" && c !== "\r" && c !== "\t";
        // }).length;

        // On n'affiche jamais le contenu complet : uniquement sa forme
        setResume(
            `Type : ${type}\n` +
            `Longueur : ${data.length}\n` +
            // `Caractères non imprimables : ${nonImprimables}\n` +
            `Début : ${data}\n` +
            `raw dispo : ${raw !== undefined}`
        );
    };

    return (
        <View style={styles.container}>
            <CameraView
                style={StyleSheet.absoluteFill}
                barcodeScannerSettings={{ 
                    barcodeTypes: [
                        "pdf417", 
                        "qr", 
                        "datamatrix"                        
                    ] 
                }}
                onBarcodeScanned={scanned ? undefined : onScan}
            />
            {scanned && (
                <View style={styles.panel}>
                    <Text>{resume}</Text>
                    <Button title="Scanner à nouveau" onPress={() => setScanned(false)} />
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    panel: { position: "absolute", bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: "white" },
});