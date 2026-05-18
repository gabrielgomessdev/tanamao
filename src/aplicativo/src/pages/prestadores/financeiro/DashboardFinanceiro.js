import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useMemo, useState } from "react";

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";

import { LineChart, BarChart } from "react-native-chart-kit";
import { Ionicons } from "@expo/vector-icons";

import { buscarMovimentacoes } from "./ServicoFinanceiro";
import {
  calcularFluxoMensal,
  calcularPorCategoria,
  calcularResumo,
  filtrarMovimentacoes,
  formatarMoeda,
  formatarNumeroMoeda,
  MESES_COMPLETOS,
  MESES_CURTOS,
  obterAnosDisponiveis,
  ordenarPorData,
} from "./utilsFinanceiro";

const screenWidth = Dimensions.get("window").width;

export default function DashboardFinanceiro({ route, navigation }) {
  const params = route.params || {};

  const [movimentacoes, setMovimentacoes] = useState(
    params.movimentacoes || []
  );
  const [mesSelecionado, setMesSelecionado] = useState(
    params.mesSelecionado ?? null
  );
  const [anoSelecionado, setAnoSelecionado] = useState(
    params.anoSelecionado || new Date().getFullYear()
  );
  const [mostrarMeses, setMostrarMeses] = useState(false);
  const [mostrarAnos, setMostrarAnos] = useState(false);

  async function carregarDados() {
    const dados = await buscarMovimentacoes();
    setMovimentacoes(dados || []);
  }

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  const meses = useMemo(
    () => [
      { label: "Ano inteiro", value: null },
      ...MESES_COMPLETOS.map((label, index) => ({
        label,
        value: index,
      })),
    ],
    []
  );

  const anos = useMemo(
    () => obterAnosDisponiveis(movimentacoes),
    [movimentacoes]
  );

  const movimentacoesFiltradas = useMemo(
    () =>
      filtrarMovimentacoes(movimentacoes, {
        ano: anoSelecionado,
        mes: mesSelecionado,
      }),
    [movimentacoes, anoSelecionado, mesSelecionado]
  );

  const resumo = useMemo(
    () => calcularResumo(movimentacoesFiltradas),
    [movimentacoesFiltradas]
  );

  const fluxoMensal = useMemo(
    () => calcularFluxoMensal(movimentacoes, anoSelecionado),
    [movimentacoes, anoSelecionado]
  );

  const categorias = useMemo(
    () => calcularPorCategoria(movimentacoesFiltradas).slice(0, 5),
    [movimentacoesFiltradas]
  );

  const ultimasMovimentacoes = useMemo(
    () => ordenarPorData(movimentacoesFiltradas, "desc").slice(0, 5),
    [movimentacoesFiltradas]
  );

  const margem =
    resumo.recebido > 0 ? (resumo.realizado / resumo.recebido) * 100 : 0;

  const dadosLinha = {
    labels: MESES_CURTOS,
    datasets: [
      {
        data: fluxoMensal.receitas,
        color: (opacity = 1) => `rgba(22, 163, 74, ${opacity})`,
        strokeWidth: 3,
      },
      {
        data: fluxoMensal.despesas,
        color: (opacity = 1) => `rgba(220, 38, 38, ${opacity})`,
        strokeWidth: 3,
      },
    ],
    legend: ["Receitas", "Despesas"],
  };

  const dadosBarra = {
    labels: ["Recebido", "Pago", "A receber", "A pagar"],
    datasets: [
      {
        data: [resumo.recebido, resumo.pago, resumo.aReceber, resumo.aPagar],
      },
    ],
  };

  const chartConfig = {
    backgroundGradientFrom: "#FFFFFF",
    backgroundGradientTo: "#FFFFFF",
    decimalPlaces: 2,
    color: (opacity = 1) => `rgba(9, 58, 107, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(51,65,85,${opacity})`,
    formatYLabel: (valor) => formatarNumeroMoeda(valor),
    formatTopBarValue: (valor) => formatarMoeda(valor),
    propsForBackgroundLines: {
      strokeDasharray: "",
      stroke: "#E2E8F0",
    },
    style: {
      borderRadius: 20,
    },
    propsForDots: {
      r: "4",
      strokeWidth: "2",
    },
  };

  function formatarData(data) {
    return new Date(data).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  const periodoLabel =
    mesSelecionado === null
      ? String(anoSelecionado)
      : `${MESES_COMPLETOS[mesSelecionado]} ${anoSelecionado}`;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#FFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitulo}>Dashboard</Text>

        <Ionicons name="analytics" size={24} color="#FFF" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>Resumo Financeiro</Text>
          <Text style={styles.welcomeSub}>Periodo: {periodoLabel}</Text>
        </View>

        <View style={styles.filtrosContainer}>
          <View style={styles.dropdownWrapper}>
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => {
                setMostrarMeses(!mostrarMeses);
                setMostrarAnos(false);
              }}
            >
              <Text style={styles.dropdownText}>
                {meses.find((m) => m.value === mesSelecionado)?.label}
              </Text>

              <Ionicons name="chevron-down" size={18} color="#334155" />
            </TouchableOpacity>

            {mostrarMeses && (
              <View style={styles.dropdownList}>
                {meses.map((mes) => (
                  <TouchableOpacity
                    key={mes.label}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setMesSelecionado(mes.value);
                      setMostrarMeses(false);
                    }}
                  >
                    <Text>{mes.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          <View style={styles.dropdownWrapper}>
            <TouchableOpacity
              style={styles.dropdownButton}
              onPress={() => {
                setMostrarAnos(!mostrarAnos);
                setMostrarMeses(false);
              }}
            >
              <Text style={styles.dropdownText}>{anoSelecionado}</Text>
              <Ionicons name="chevron-down" size={18} color="#334155" />
            </TouchableOpacity>

            {mostrarAnos && (
              <View style={styles.dropdownList}>
                {anos.map((ano) => (
                  <TouchableOpacity
                    key={ano}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setAnoSelecionado(ano);
                      setMostrarAnos(false);
                    }}
                  >
                    <Text>{ano}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        {movimentacoesFiltradas.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="bar-chart" size={42} color="#CBD5E1" />
            <Text style={styles.emptyText}>
              Nenhuma movimentacao encontrada
            </Text>
          </View>
        )}

        {movimentacoesFiltradas.length > 0 && (
          <>
            <View style={styles.cardsContainer}>
              <Indicador
                titulo="Recebido"
                valor={resumo.recebido}
                icon="trending-up"
                cor="#16A34A"
                estilo={styles.receber}
              />

              <Indicador
                titulo="Pago"
                valor={resumo.pago}
                icon="trending-down"
                cor="#DC2626"
                estilo={styles.pagar}
              />
            </View>

            <View style={styles.cardsContainer}>
              <Indicador
                titulo="A receber"
                valor={resumo.aReceber}
                icon="time"
                cor="#0891B2"
                estilo={styles.previsto}
              />

              <Indicador
                titulo="A pagar"
                valor={resumo.aPagar}
                icon="alert-circle"
                cor="#D97706"
                estilo={styles.pendente}
              />
            </View>

            <View style={styles.saldoCard}>
              <Text style={styles.saldoTitulo}>Saldo realizado</Text>
              <Text
                style={[
                  styles.saldoValor,
                  { color: resumo.realizado >= 0 ? "#16A34A" : "#DC2626" },
                ]}
              >
                {formatarMoeda(resumo.realizado)}
              </Text>

              <View style={styles.metricasLinha}>
                <Text style={styles.metricaTexto}>
                  Previsto: {formatarMoeda(resumo.previsto)}
                </Text>
                <Text style={styles.metricaTexto}>
                  Margem: {margem.toFixed(0)}%
                </Text>
              </View>

              {resumo.vencido > 0 && (
                <Text style={styles.vencidoTexto}>
                  Vencido: {formatarMoeda(resumo.vencido)}
                </Text>
              )}
            </View>

            <Text style={styles.graficoTitulo}>Receitas x Despesas</Text>

            <LineChart
              data={dadosLinha}
              width={screenWidth - 24}
              height={210}
              yAxisLabel="R$ "
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />

            <Text style={styles.graficoTitulo}>Composicao do periodo</Text>

            <BarChart
              data={dadosBarra}
              width={screenWidth - 24}
              height={190}
              yAxisLabel="R$ "
              yAxisSuffix=""
              chartConfig={chartConfig}
              fromZero
              showValuesOnTopOfBars
              style={styles.chart}
            />

            {categorias.length > 0 && (
              <>
                <Text style={styles.graficoTitulo}>Categorias principais</Text>

                <View style={styles.categoriasContainer}>
                  {categorias.map((item) => (
                    <View key={item.categoria} style={styles.categoriaLinha}>
                      <View style={styles.categoriaTextoArea}>
                        <Text style={styles.categoriaTitulo}>
                          {item.categoria}
                        </Text>
                        <Text style={styles.categoriaSub}>
                          Receitas {formatarMoeda(item.receber)} | Despesas{" "}
                          {formatarMoeda(item.pagar)}
                        </Text>
                      </View>

                      <Text
                        style={[
                          styles.categoriaSaldo,
                          { color: item.saldo >= 0 ? "#16A34A" : "#DC2626" },
                        ]}
                      >
                        {formatarMoeda(item.saldo)}
                      </Text>
                    </View>
                  ))}
                </View>
              </>
            )}

            <Text style={styles.graficoTitulo}>Ultimas movimentacoes</Text>

            <View style={styles.timelineContainer}>
              {ultimasMovimentacoes.map((item) => (
                <View key={item.id} style={styles.timelineItem}>
                  <View
                    style={
                      item.tipo === "receber"
                        ? styles.timelineDot
                        : styles.timelineDotRed
                    }
                  />

                  <View style={styles.timelineCard}>
                    <View style={styles.timelineHeader}>
                      <Text style={styles.timelineTitulo}>
                        {item.titulo || "Movimentacao"}
                      </Text>

                      <Text
                        style={
                          item.tipo === "receber"
                            ? styles.timelineValorReceita
                            : styles.timelineValorDespesa
                        }
                      >
                        {formatarMoeda(item.valor)}
                      </Text>
                    </View>

                    <Text style={styles.timelineDescricao}>
                      {formatarData(item.vencimento)} - {item.status}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

function Indicador({ titulo, valor, icon, cor, estilo }) {
  return (
    <View style={[styles.card, estilo]}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitulo}>{titulo}</Text>
        <Ionicons name={icon} size={20} color={cor} />
      </View>

      <Text style={styles.cardValor}>{formatarMoeda(valor)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  header: {
    backgroundColor: "#093A6B",
    paddingTop: 50,
    paddingBottom: 18,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  headerTitulo: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "700",
  },

  welcome: {
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 20,
  },

  welcomeTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#0F172A",
  },

  welcomeSub: {
    marginTop: 6,
    color: "#64748B",
  },

  filtrosContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 20,
    zIndex: 999,
  },

  dropdownWrapper: {
    width: "48%",
  },

  dropdownButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 3,
  },

  dropdownText: {
    color: "#334155",
    fontWeight: "600",
  },

  dropdownList: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginTop: 8,
    paddingVertical: 8,
    elevation: 4,
  },

  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  emptyContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    padding: 40,
    borderRadius: 24,
    alignItems: "center",
  },

  emptyText: {
    marginTop: 12,
    color: "#64748B",
    fontSize: 15,
  },

  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 14,
  },

  card: {
    width: "48%",
    borderRadius: 18,
    padding: 16,
    elevation: 3,
  },

  receber: {
    backgroundColor: "#DCFCE7",
  },

  pagar: {
    backgroundColor: "#FEE2E2",
  },

  previsto: {
    backgroundColor: "#E0F2FE",
  },

  pendente: {
    backgroundColor: "#FEF3C7",
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardTitulo: {
    fontSize: 14,
    color: "#555",
  },

  cardValor: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 12,
    color: "#0F172A",
  },

  saldoCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 24,
    borderRadius: 22,
    alignItems: "center",
    elevation: 4,
  },

  saldoTitulo: {
    fontSize: 16,
    color: "#64748B",
  },

  saldoValor: {
    fontSize: 34,
    fontWeight: "700",
    marginTop: 12,
  },

  metricasLinha: {
    marginTop: 14,
    alignItems: "center",
  },

  metricaTexto: {
    color: "#475569",
    fontWeight: "600",
    marginTop: 4,
  },

  vencidoTexto: {
    marginTop: 12,
    color: "#B45309",
    fontWeight: "700",
  },

  graficoTitulo: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 12,
    marginLeft: 16,
  },

  chart: {
    borderRadius: 20,
    alignSelf: "center",
    marginBottom: 24,
  },

  categoriasContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
  },

  categoriaLinha: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2,
  },

  categoriaTextoArea: {
    flex: 1,
    paddingRight: 12,
  },

  categoriaTitulo: {
    fontWeight: "700",
    color: "#0F172A",
  },

  categoriaSub: {
    color: "#64748B",
    marginTop: 4,
    fontSize: 12,
  },

  categoriaSaldo: {
    fontWeight: "700",
  },

  timelineContainer: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },

  timelineItem: {
    flexDirection: "row",
    marginBottom: 16,
  },

  timelineDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#22C55E",
    marginTop: 8,
    marginRight: 12,
  },

  timelineDotRed: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#EF4444",
    marginTop: 8,
    marginRight: 12,
  },

  timelineCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 20,
    elevation: 2,
  },

  timelineHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  timelineTitulo: {
    fontWeight: "700",
    fontSize: 15,
    color: "#0F172A",
    flex: 1,
    paddingRight: 8,
  },

  timelineValorReceita: {
    color: "#16A34A",
    fontWeight: "700",
  },

  timelineValorDespesa: {
    color: "#DC2626",
    fontWeight: "700",
  },

  timelineDescricao: {
    marginTop: 8,
    color: "#64748B",
    fontSize: 13,
  },
});
