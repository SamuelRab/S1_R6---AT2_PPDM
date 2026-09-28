import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.screen}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.logo}>
                    <Text style={styles.logoEmoji}>⚽</Text>
                </View>

                <Text style={styles.titulo}>Brasileirão</Text>
                <Text style={styles.subtitulo}>
                    Seu app para consultar o Brasileirão
                </Text>
                <Text style={styles.descricao}>
                    Consulte a tabela de classificação e clique em qualquer time
                    para ver os detalhes do clube.
                </Text>

                <TouchableOpacity
                    style={styles.botao}
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate("Tabela")}
                >
                    <Text style={styles.botaoTexto}>Ver tabela do Brasileirão</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#18211B",
    },
    content: {
        flexGrow: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
        paddingVertical: 32,
    },
    logo: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: "#25883E",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 24,
    },
    logoEmoji: {
        fontSize: 44,
    },
    titulo: {
        fontSize: 34,
        fontWeight: "800",
        color: "#FFFFFF",
        marginBottom: 8,
    },
    subtitulo: {
        fontSize: 16,
        fontWeight: "600",
        color: "#8FE0A3",
        textAlign: "center",
        marginBottom: 16,
    },
    descricao: {
        fontSize: 14,
        color: "#C4CCC7",
        textAlign: "center",
        lineHeight: 21,
        marginBottom: 28,
    },
    botao: {
        height: 52,
        paddingHorizontal: 32,
        borderRadius: 12,
        backgroundColor: "#25883E",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
    },
    botaoTexto: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700",
    },
});
