import React from "react";
import { View, Image, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function PreviewScreen({ photo, coords, onRetake, onHome }) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: photo.uri }} style={styles.image} />

      <Text style={styles.overlay}>
        {coords
          ? `Lat: ${coords.latitude.toFixed(6)}  Lng: ${coords.longitude.toFixed(6)}`
          : "Localização não disponível"}
      </Text>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={onRetake}>
          <Text style={styles.buttonText}>Tirar outra foto</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={onHome}>
          <Text style={styles.buttonText}>Início</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  image: { flex: 1 },
  overlay: {
    position: "absolute",
    bottom: 60,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    color: "#fff",
    padding: 12,
    fontSize: 16,
  },
  row: { flexDirection: "row" },
  button: { flex: 1, backgroundColor: "#2563eb", padding: 16, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
});