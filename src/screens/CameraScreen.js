import React, { useRef } from "react";
import { View, TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";

export default function CameraScreen({ onCaptured }) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);

  if (!permission) return null;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>Precisamos da câmera para continuar.</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Permitir câmera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  async function tirarFoto() {
    const picture = await cameraRef.current.takePictureAsync();

    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permissão negada", "Não foi possível obter a localização.");
      onCaptured(picture, null);
      return;
    }

    const gpsLigado = await Location.hasServicesEnabledAsync();
    if (!gpsLigado) {
      Alert.alert("GPS desligado", "Ative a localização do dispositivo.");
      onCaptured(picture, null);
      return;
    }

    const location = await Location.getCurrentPositionAsync({});
    onCaptured(picture, location.coords);
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing="back" />
      <TouchableOpacity style={styles.button} onPress={tirarFoto}>
        <Text style={styles.buttonText}>Tirar foto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  button: { backgroundColor: "#2563eb", padding: 16, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
});