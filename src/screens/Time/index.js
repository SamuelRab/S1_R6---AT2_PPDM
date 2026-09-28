import React, { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import api from "../../api/api";

export default function TimeScreen() {
    const navigation = useNavigation();
    const {
        timeId,
        nome: nomeTabela,
        sigla: siglaTabela,
        escudo: escudoTabela,
        estatisticas,
    } = useRoute().params ?? {};

    const [detalhe, setDetalhe] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    useEffect(() => {
        let cancelado = false;

        async function carregar() {
            if (!timeId) {
                setErro("Time não encontrado.");
                setCarregando(false);
                return;
            }

            try {
                const { data } = await api.get(`/times/${timeId}`);

                if (!cancelado && mesmoTime(data, siglaTabela, nomeTabela)) {
                    setDetalhe(data);
                }
            } catch (e) {
               setErro(
                "Não foi possível carregar a as informações do time. Verifique sua API Key e a internet."
            );
            } finally {
                if (!cancelado) setCarregando(false);
            }
        }

        carregar();

        return () => {
            cancelado = true;
        };
    }, [timeId, siglaTabela, nomeTabela]);

    const nome = nomeTabela ?? detalhe?.nome_popular ?? "Time";
    const escudo = escudoTabela ?? detalhe?.escudo2 ?? detalhe?.escudo;
    const apelido = detalhe?.apelido;
    const sigla = siglaTabela ?? detalhe?.sigla;
    const nomeOficial = detalhe?.nome;

    const aproveitamento = estatisticas?.aproveitamento
        ? Math.round(estatisticas.aproveitamento)
        : null;

    const desempenho = [
        ["Posição", estatisticas?.posicao ? `${estatisticas.posicao}º` : null],
        ["Pontos", estatisticas?.pontos],
        ["Jogos", estatisticas?.jogos],
        ["Aproveit.", aproveitamento ? `${aproveitamento}%` : null],
        ["Vitórias", estatisticas?.vitorias],
        ["Empates", estatisticas?.empates],
        ["Derrotas", estatisticas?.derrotas],
        ["Gols pró", estatisticas?.gols_pro],
        ["Gols contra", estatisticas?.gols_contra],
        ["Saldo", formatarSaldo(estatisticas?.saldo_gols)],
    ];

    return (
        <SafeAreaView style={styles.screen} edges={["left", "right", "bottom"]}>
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.capa}>
                    {escudo ? (
                        <Image
                            source={{ uri: escudo }}
                            style={styles.escudo}
                            resizeMode="contain"
                        />
                    ) : (
                        <View style={[styles.escudo, styles.escudoVazio]}>
                            <Text style={styles.escudoVazioTexto}>⚽</Text>
                        </View>
                    )}

                    <Text style={styles.nome}>{nome}</Text>
                    {nomeOficial ? (
                        <Text style={styles.nomeOficial}>{nomeOficial}</Text>
                    ) : null}

                    <View style={styles.badges}>
                        {sigla ? <Text style={styles.badge}>{sigla}</Text> : null}
                        {apelido ? (
                            <Text style={styles.badge}>{apelido}</Text>
                        ) : null}
                    </View>
                </View>

                {carregando ? (
                    <View style={styles.centerBox}>
                        <ActivityIndicator size="large" color="#25883E" />
                        <Text style={styles.mensagem}>
                            Carregando detalhes do time...
                        </Text>
                    </View>
                ) : erro ? (
                    <View style={styles.centerBox}>
                        <Text style={styles.mensagemErro}>{erro}</Text>
                    </View>
                ) : (
                    <>
                        <View style={styles.card}>
                            <Text style={styles.cardTitulo}>
                                Desempenho no Brasileirão
                            </Text>
                            <View style={styles.grade}>
                                {desempenho.map(([rotulo, valor]) => (
                                    <View key={rotulo} style={styles.gradeItem}>
                                        <Text style={styles.gradeValor}>
                                            {valor ?? "-"}
                                        </Text>
                                        <Text style={styles.gradeRotulo}>
                                            {rotulo}
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.botao}
                            activeOpacity={0.8}
                            onPress={() => navigation.goBack()}
                        >
                            <Text style={styles.botaoTexto}>
                                Voltar para a tabela
                            </Text>
                        </TouchableOpacity>
                    </>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

function mesmoTime(detalhe, siglaTabela, nomeTabela) {
    if (!detalhe) return false;
    if (siglaTabela && detalhe.sigla) return siglaTabela === detalhe.sigla;
    return (
        String(nomeTabela ?? "").toLowerCase() ===
        String(detalhe.nome_popular ?? "").toLowerCase()
    );
}

function formatarSaldo(saldo) {
    if (saldo === null || saldo === undefined) return null;
    return saldo > 0 ? `+${saldo}` : String(saldo);
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#F6F7F8",
    },
    content: {
        padding: 16,
        paddingBottom: 32,
        gap: 14,
    },
    capa: {
        backgroundColor: "#18211B",
        borderRadius: 16,
        paddingVertical: 24,
        paddingHorizontal: 16,
        alignItems: "center",
    },
    escudo: {
        width: 84,
        height: 84,
        marginBottom: 10,
    },
    escudoVazio: {
        backgroundColor: "#202C24",
        borderRadius: 42,
        alignItems: "center",
        justifyContent: "center",
    },
    escudoVazioTexto: {
        fontSize: 36,
    },
    nome: {
        fontSize: 24,
        fontWeight: "800",
        color: "#FFFFFF",
        textAlign: "center",
    },
    nomeOficial: {
        fontSize: 12,
        color: "#A7B3AB",
        textAlign: "center",
        marginTop: 4,
    },
    badges: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 8,
        marginTop: 10,
    },
    badge: {
        fontSize: 12,
        fontWeight: "700",
        color: "#8FE0A3",
        backgroundColor: "#202C24",
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
        overflow: "hidden",
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#E4E8E5",
        padding: 16,
    },
    cardTitulo: {
        fontSize: 16,
        fontWeight: "800",
        color: "#18211B",
        marginBottom: 12,
    },
    grade: {
        flexDirection: "row",
        flexWrap: "wrap",
    },
    gradeItem: {
        width: "20%",
        alignItems: "center",
        paddingVertical: 8,
    },
    gradeValor: {
        fontSize: 17,
        fontWeight: "800",
        color: "#18211B",
    },
    gradeRotulo: {
        fontSize: 10,
        color: "#8A938D",
        marginTop: 2,
        textAlign: "center",
    },
    botao: {
        height: 48,
        borderRadius: 12,
        backgroundColor: "#25883E",
        alignItems: "center",
        justifyContent: "center",
    },
    botaoTexto: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "700",
    },
    centerBox: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 40,
        paddingHorizontal: 24,
        gap: 12,
    },
    mensagem: {
        color: "#66706A",
        fontSize: 15,
        textAlign: "center",
    },
    mensagemErro: {
        color: "#B12727",
        fontSize: 15,
        textAlign: "center",
    },
});
