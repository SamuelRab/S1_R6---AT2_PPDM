import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ onStart }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Geo Câmera</Text>
      <Text style={styles.subtitle}>
        Tire uma foto e veja a localização sobreposta na imagem.
      </Text>

      <TouchableOpacity style={styles.button} onPress={onStart}>
        <Text style={styles.buttonText}>Abrir câmera</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#fff",
  },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#555", textAlign: "center", marginBottom: 24 },
  button: { backgroundColor: "#2563eb", padding: 16, borderRadius: 8, width: "100%", alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});