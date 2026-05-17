import { useFocusEffect } from "@react-navigation/native";
import React, {
  useCallback,
  useMemo,
  useState,
} from "react";

import {
  buscarMovimentacoes,
} from "./ServicoFinanceiro";

import MovimentacaoCard from "../../../components/MovimentacaoCard";

import {
  View,
  FlatList,
  TouchableOpacity,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";

const { width } =
  Dimensions.get("window");

const CARD_WIDTH =
  (width - 32) / 2;

export default function FinanceiroHome({
  navigation,
}) {
  const [movimentacoes, setMovimentacoes] =
    useState([]);

  const [filtroTipo, setFiltroTipo] =
    useState("todos");

  const [filtroStatus, setFiltroStatus] =
    useState("todos");

  const [mesSelecionado, setMesSelecionado] =
    useState(
      new Date().getMonth() + 1
    );

  async function carregarDados() {
    const dados =
      await buscarMovimentacoes();

    setMovimentacoes(dados || []);
  }

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  function removerMovimentacaoLocal(
    id
  ) {
    setMovimentacoes((prev) =>
      prev.filter(
        (item) =>
          String(item.id) !==
          String(id)
      )
    );
  }

  function atualizarMovimentacaoLocal(
    movAtualizada
  ) {
    setMovimentacoes((prev) =>
      prev.map((item) =>
        String(item.id) ===
          String(movAtualizada.id)
          ? movAtualizada
          : item
      )
    );
  }

  function formatarMoeda(valor) {
    return Number(
      valor || 0
    ).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  const meses = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  const movimentacoesFiltradas =
    useMemo(() => {
      return movimentacoes.filter(
        (item) => {
          const data =
            new Date(
              item.vencimento
            );

          const mes =
            data.getMonth() + 1;

          const matchMes =
            mes === mesSelecionado;

          const matchTipo =
            filtroTipo === "todos"
              ? true
              : item.tipo ===
              filtroTipo;

          const matchStatus =
            filtroStatus ===
              "todos"
              ? true
              : filtroStatus ===
                "pendente"
                ? item.status ===
                "Pendente"
                : item.status !==
                "Pendente";

          return (
            matchMes &&
            matchTipo &&
            matchStatus
          );
        }
      );
    }, [
      movimentacoes,
      filtroTipo,
      filtroStatus,
      mesSelecionado,
    ]);

  function calcularTotais() {
    let totalReceber = 0;
    let totalPagar = 0;

    movimentacoesFiltradas.forEach(
      (item) => {
        const valor =
          Number(item.valor) || 0;

        if (
          item.tipo === "receber"
        ) {
          totalReceber += valor;
        }

        if (
          item.tipo === "pagar"
        ) {
          totalPagar += valor;
        }
      }
    );

    return {
      receber: totalReceber,
      pagar: totalPagar,
      saldo:
        totalReceber -
        totalPagar,
    };
  }

  const totais =
    calcularTotais();

  return (
    <View style={styles.container}>
      <FlatList
        data={
          movimentacoesFiltradas
        }
        keyExtractor={(item) =>
          String(item.id)
        }
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingTop: 8,
          paddingBottom: 100,
        }}
        ListHeaderComponent={
          <>
            <View
              style={
                styles.resumoContainer
              }
            >
              <View
                style={
                  styles.cardReceber
                }
              >
                <Text
                  style={
                    styles.valorReceber
                  }
                >
                  {formatarMoeda(
                    totais.receber
                  )}
                </Text>

                <Text
                  style={styles.label}
                >
                  A RECEBER
                </Text>
              </View>

              <View
                style={
                  styles.cardPagar
                }
              >
                <Text
                  style={
                    styles.valorPagar
                  }
                >
                  {formatarMoeda(
                    totais.pagar
                  )}
                </Text>

                <Text
                  style={styles.label}
                >
                  A PAGAR
                </Text>
              </View>
            </View>

            <View
              style={
                styles.saldoContainer
              }
            >
              <Text
                style={
                  styles.saldoLabel
                }
              >
                SALDO DO MÊS
              </Text>

              <Text
                style={[
                  styles.saldoValor,
                  {
                    color:
                      totais.saldo >= 0
                        ? "#2EAD4B"
                        : "#C62828",
                  },
                ]}
              >
                {formatarMoeda(
                  totais.saldo
                )}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.dashboardButton}
              onPress={() =>
                navigation.navigate(
  'DashboardFinanceiro',
  {
    movimentacoes,
  }
)
              }
            >
              <Text
                style={
                  styles.dashboardButtonText
                }
              >
                Dashboard
              </Text>
            </TouchableOpacity>

            <View
              style={
                styles.filtrosContainer
              }
            >
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={
                  false
                }
                contentContainerStyle={
                  styles.areaFiltros
                }
              >
                <Filtro
                  titulo="Receber"
                  ativo={
                    filtroTipo ===
                    "receber"
                  }
                  onPress={() =>
                    setFiltroTipo(
                      filtroTipo ===
                        "receber"
                        ? "todos"
                        : "receber"
                    )
                  }
                />

                <Filtro
                  titulo="Pagar"
                  ativo={
                    filtroTipo ===
                    "pagar"
                  }
                  onPress={() =>
                    setFiltroTipo(
                      filtroTipo ===
                        "pagar"
                        ? "todos"
                        : "pagar"
                    )
                  }
                />

                <Filtro
                  titulo="Pendentes"
                  ativo={
                    filtroStatus ===
                    "pendente"
                  }
                  onPress={() =>
                    setFiltroStatus(
                      filtroStatus ===
                        "pendente"
                        ? "todos"
                        : "pendente"
                    )
                  }
                />

                <Filtro
                  titulo="Concluídas"
                  ativo={
                    filtroStatus ===
                    "concluido"
                  }
                  onPress={() =>
                    setFiltroStatus(
                      filtroStatus ===
                        "concluido"
                        ? "todos"
                        : "concluido"
                    )
                  }
                />
              </ScrollView>
            </View>

            <View
              style={styles.areaMes}
            >
              <TouchableOpacity
                style={
                  styles.botaoMesOff
                }
                onPress={() => {
                  if (
                    mesSelecionado >
                    1
                  ) {
                    setMesSelecionado(
                      mesSelecionado -
                      1
                    );
                  }
                }}
              >
                <Text
                  style={
                    styles.textoMesOff
                  }
                >
                  ←
                </Text>
              </TouchableOpacity>

              <Text
                style={styles.mesAtual}
              >
                {
                  meses[
                  mesSelecionado -
                  1
                  ]
                }
              </Text>

              <TouchableOpacity
                style={
                  styles.botaoMesOn
                }
                onPress={() => {
                  if (
                    mesSelecionado <
                    12
                  ) {
                    setMesSelecionado(
                      mesSelecionado +
                      1
                    );
                  }
                }}
              >
                <Text
                  style={
                    styles.textoMesOn
                  }
                >
                  →
                </Text>
              </TouchableOpacity>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <MovimentacaoCard
            item={item}
            navigation={
              navigation
            }
            onRemover={
              removerMovimentacaoLocal
            }
            onAtualizar={
              atualizarMovimentacaoLocal
            }
          />
        )}
      />

      <TouchableOpacity
        style={styles.botaoAdd}
        onPress={() =>
          navigation.navigate(
            "NovaMovimentacao"
          )
        }
      >
        <Text
          style={styles.textoAdd}
        >
          +
        </Text>
      </TouchableOpacity>
    </View>
  );
}

function Filtro({
  titulo,
  ativo,
  onPress,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[
        styles.filtro,
        ativo &&
        styles.filtroAtivo,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.filtroTexto,
          ativo &&
          styles.filtroTextoAtivo,
        ]}
      >
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F9",
  },

  resumoContainer: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    paddingHorizontal: 12,
    marginTop: 4,
  },

  cardReceber: {
    width: CARD_WIDTH,
    backgroundColor: "#EAF7EC",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },

  cardPagar: {
    width: CARD_WIDTH,
    backgroundColor: "#FDECEC",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },

  valorReceber: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2EAD4B",
  },

  valorPagar: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#C62828",
  },

  label: {
    marginTop: 2,
    color: "#666",
    fontWeight: "600",
    fontSize: 11,
  },

  saldoContainer: {
    alignItems: "center",
    marginTop: 12,
    marginBottom: 10,
  },

  saldoLabel: {
    color: "#666",
    fontSize: 11,
  },

  saldoValor: {
    fontSize: 24,
    fontWeight: "bold",
  },

  filtrosContainer: {
    marginTop: 4,
    marginBottom: 10,
  },

  areaFiltros: {
    paddingHorizontal: 14,
    paddingBottom: 2,
  },

  filtro: {
    backgroundColor: "#ECEFF3",
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  filtroAtivo: {
    backgroundColor: "#0B1F3A",
    borderColor: "#0B1F3A",
  },

  filtroTexto: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
  },

  filtroTextoAtivo: {
    color: "#FFF",
  },

  areaMes: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
    marginBottom: 8,
  },

  botaoMesOff: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#ECEFF3",
    justifyContent: "center",
    alignItems: "center",
  },

  botaoMesOn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#14B8A6",
    justifyContent: "center",
    alignItems: "center",
  },

  textoMesOff: {
    color: "#64748B",
    fontSize: 16,
    fontWeight: "bold",
  },

  textoMesOn: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  mesAtual: {
    marginHorizontal: 18,
    fontSize: 15,
    fontWeight: "600",
    color: "#0B1F3A",
  },

  botaoAdd: {
    position: "absolute",
    right: 20,
    bottom: 82,
    width: 58,
    height: 58,
    borderRadius: 16,
    backgroundColor: "#093A6B",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },

  textoAdd: {
    color: "#FFF",
    fontSize: 30,
    fontWeight: "400",
  },

  dashboardButton: {
    backgroundColor: "#093A6B",
    marginHorizontal: 16,
    marginBottom: 12,
    paddingVertical: 12,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },


  dashboardButtonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
  },
});