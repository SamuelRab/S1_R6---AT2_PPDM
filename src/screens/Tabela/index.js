import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity,
View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import api from "../../api/api";

const BRASILEIRAO_ID = 10;

const COLUNAS = [
    { chave: "vitorias", titulo: "V", largura: 24 },
    { chave: "empates", titulo: "E", largura: 24 },
    { chave: "derrotas", titulo: "D", largura: 24 },
    { chave: "saldo_gols", titulo: "SG", largura: 26, saldo: true },
    { chave: "pontos", titulo: "P", largura: 30, destaque: true },
];

const CORES_FAIXA = {
    libertadores: "#16A34A",
    "pre-libertadores": "#4ADE80",
    "sul-americana": "#2563EB",
    rebaixados: "#DC2626",
};

export default function TabelaScreen() {
    const navigation = useNavigation();

    const [times, setTimes] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [atualizando, setAtualizando] = useState(false);
    const [erro, setErro] = useState(null);

    const carregar = useCallback(async () => {
        try {
            const { data } = await api.get(
                `/campeonatos/${BRASILEIRAO_ID}/tabela`
            );

            if (!Array.isArray(data)) {
                setErro("A tabela do Brasileirão não está disponível.");
                return;
            }

            setTimes(data);
            setErro(null);
        } catch (error) {
            setErro(
                "Não foi possível carregar a tabela. Verifique sua API Key e a internet."
            );
        } finally {
            setCarregando(false);
            setAtualizando(false);
        }
    }, []);

    useEffect(() => {
        carregar();
    }, [carregar]);

    function abrirTime(item) {
        const time = item.time;
        if (!time?.time_id) return;

        navigation.navigate("Time", {
            timeId: time.time_id,
            nome: time.nome_popular ?? time.nome,
            sigla: time.sigla,
            escudo: time.escudo2 ?? time.escudo,
            estatisticas: item,
        });
    }

    const renderLinha = ({ item }) => {
        const corFaixa = CORES_FAIXA[item.faixa_classificacao];

        return (
            <TouchableOpacity
                style={styles.row}
                activeOpacity={0.7}
                onPress={() => abrirTime(item)}
            >
                <View
                    style={[
                        styles.faixa,
                        { backgroundColor: corFaixa ?? "transparent" },
                    ]}
                />
                <Text style={styles.posicao}>{item.posicao ?? "-"}</Text>

                <Text style={styles.nomeTime} numberOfLines={1}>
                    {item.time?.nome_popular ?? item.time?.nome ?? "Time"}
                </Text>

                {COLUNAS.map((coluna) => (
                    <Text
                        key={coluna.chave}
                        style={[
                            styles.coluna,
                            { width: coluna.largura },
                            coluna.destaque && styles.colunaPontos,
                        ]}
                    >
                        {coluna.saldo
                            ? formatarSaldo(item[coluna.chave])
                            : item[coluna.chave] ?? "-"}
                    </Text>
                ))}
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.screen} edges={["left", "right", "bottom"]}>
            <View style={styles.header}>
                <Text style={styles.title}>Tabela do Brasileirão</Text>
                <Text style={styles.subtitle}>Classificação atual</Text>
            </View>

            {carregando ? (
                <View style={styles.centerBox}>
                    <ActivityIndicator size="large" color="#25883E" />
                    <Text style={styles.mensagem}>Carregando classificação...</Text>
                </View>
            ) : erro ? (
                <View style={styles.centerBox}>
                    <Text style={[styles.mensagem, styles.mensagemErro]}>
                        {erro}
                    </Text>
                    <TouchableOpacity style={styles.botao} onPress={carregar}>
                        <Text style={styles.botaoTexto}>Tentar novamente</Text>
                    </TouchableOpacity>
                </View>
            ) : times.length === 0 ? (
                <View style={styles.centerBox}>
                    <Text style={styles.mensagem}>
                        A tabela ainda não tem times cadastrados.
                    </Text>
                </View>
            ) : (
                <>
                    <View style={styles.tableHeader}>
                        <Text style={[styles.tableHeaderTexto, { width: 32 }]}>
                            #
                        </Text>
                        <Text
                            style={[styles.tableHeaderTexto, styles.colunaNome]}
                        >
                            Time
                        </Text>
                        {COLUNAS.map((coluna) => (
                            <Text
                                key={coluna.chave}
                                style={[
                                    styles.tableHeaderTexto,
                                    { width: coluna.largura },
                                ]}
                            >
                                {coluna.titulo}
                            </Text>
                        ))}
                    </View>

                    <FlatList
                        data={times}
                        keyExtractor={(item, index) =>
                            String(item.time?.time_id ?? index)
                        }
                        renderItem={renderLinha}
                        contentContainerStyle={styles.lista}
                        refreshControl={
                            <RefreshControl
                                refreshing={atualizando}
                                onRefresh={() => {
                                    setAtualizando(true);
                                    carregar();
                                }}
                                colors={["#25883E"]}
                            />
                        }
                    />
                </>
            )}

            <View style={styles.legenda}>
                <Legenda cor="#16A34A" texto="Libertadores" />
                <Legenda cor="#4ADE80" texto="Pré-Libertadores" />
                <Legenda cor="#2563EB" texto="Sul-Americana" />
                <Legenda cor="#DC2626" texto="Rebaixamento" />
            </View>
        </SafeAreaView>
    );
}

function Legenda({ cor, texto }) {
    return (
        <View style={styles.legendaItem}>
            <View style={[styles.legendaCor, { backgroundColor: cor }]} />
            <Text style={styles.legendaTexto}>{texto}</Text>
        </View>
    );
}

function formatarSaldo(saldo) {
    if (saldo === null || saldo === undefined) return "-";
    return saldo > 0 ? `+${saldo}` : String(saldo);
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#F6F7F8",
    },
    header: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: "800",
        color: "#18211B",
    },
    subtitle: {
        fontSize: 13,
        color: "#66706A",
        marginTop: 4,
    },
    tableHeader: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 12,
        paddingVertical: 6,
    },
    tableHeaderTexto: {
        fontSize: 11,
        fontWeight: "700",
        color: "#8A938D",
        textAlign: "center",
    },
    colunaNome: {
        flex: 1,
        textAlign: "left",
        paddingLeft: 8,
    },
    lista: {
        paddingHorizontal: 12,
        paddingBottom: 16,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        paddingVertical: 8,
        paddingRight: 10,
        marginBottom: 6,
        borderWidth: 1,
        borderColor: "#E4E8E5",
        overflow: "hidden",
    },
    faixa: {
        width: 4,
        alignSelf: "stretch",
        marginRight: 8,
    },
    posicao: {
        width: 20,
        fontSize: 13,
        fontWeight: "800",
        color: "#18211B",
        textAlign: "center",
    },
    nomeTime: {
        flex: 1,
        fontSize: 13,
        fontWeight: "600",
        color: "#18211B",
        paddingHorizontal: 8,
    },
    coluna: {
        fontSize: 13,
        color: "#18211B",
        textAlign: "center",
    },
    colunaPontos: {
        fontWeight: "800",
        color: "#25883E",
    },
    centerBox: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 32,
        gap: 12,
    },
    mensagem: {
        color: "#66706A",
        fontSize: 15,
        textAlign: "center",
    },
    mensagemErro: {
        color: "#B12727",
    },
    botao: {
        backgroundColor: "#25883E",
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
    },
    botaoTexto: {
        color: "#FFFFFF",
        fontWeight: "700",
    },
    legenda: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 12,
        paddingVertical: 10,
        paddingHorizontal: 8,
        borderTopWidth: 1,
        borderTopColor: "#E4E8E5",
        backgroundColor: "#FFFFFF",
    },
    legendaItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    legendaCor: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    legendaTexto: {
        fontSize: 11,
        color: "#66706A",
    },
});
