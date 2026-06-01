import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useMemo, useState } from "react";

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Modal,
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
  obterCategorias,
  obterAnosDisponiveis,
  ordenarPorData,
  TIPOS,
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
  const [periodoModo, setPeriodoModo] = useState(
    params.mesSelecionado === null ? "ano" : "mes"
  );
  const [mesInicio, setMesInicio] = useState(0);
  const [mesFim, setMesFim] = useState(11);
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroStatus, setFiltroStatus] = useState("todos");
  const [filtroCategoria, setFiltroCategoria] = useState("todas");
  const [modalFiltros, setModalFiltros] = useState(false);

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

  const categoriasDisponiveis = useMemo(
    () => obterCategorias(movimentacoes),
    [movimentacoes]
  );

  const movimentacoesFiltradas = useMemo(
    () => {
      const anoFiltro = periodoModo === "todos" ? null : anoSelecionado;
      const mesFiltro = periodoModo === "mes" ? mesSelecionado : null;

      const filtradas = filtrarMovimentacoes(movimentacoes, {
        ano: anoFiltro,
        mes: mesFiltro,
        tipo: filtroTipo,
        status: filtroStatus,
        categoria: filtroCategoria,
      });

      return periodoModo === "intervalo"
        ? filtrarPorIntervaloMeses(filtradas, mesInicio, mesFim)
        : filtradas;
    },
    [
      movimentacoes,
      anoSelecionado,
      mesSelecionado,
      mesInicio,
      mesFim,
      periodoModo,
      filtroTipo,
      filtroStatus,
      filtroCategoria,
    ]
  );

  const movimentacoesDoAnoFiltradas = useMemo(
    () => {
      const filtradas = filtrarMovimentacoes(movimentacoes, {
        ano: anoSelecionado,
        mes: null,
        tipo: filtroTipo,
        status: filtroStatus,
        categoria: filtroCategoria,
      });

      if (periodoModo === "mes") {
        return filtrarPorIntervaloMeses(filtradas, mesSelecionado, mesSelecionado);
      }

      if (periodoModo === "intervalo") {
        return filtrarPorIntervaloMeses(filtradas, mesInicio, mesFim);
      }

      return filtradas;
    },
    [
      movimentacoes,
      anoSelecionado,
      mesSelecionado,
      mesInicio,
      mesFim,
      periodoModo,
      filtroTipo,
      filtroStatus,
      filtroCategoria,
    ]
  );

  const resumo = useMemo(
    () => calcularResumo(movimentacoesFiltradas),
    [movimentacoesFiltradas]
  );

  const fluxoMensal = useMemo(
    () => calcularFluxoMensal(movimentacoesDoAnoFiltradas, anoSelecionado),
    [movimentacoesDoAnoFiltradas, anoSelecionado]
  );

  const mesesGrafico = useMemo(
    () => obterIndicesMesesDoPeriodo(periodoModo, mesSelecionado, mesInicio, mesFim),
    [periodoModo, mesSelecionado, mesInicio, mesFim]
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
    labels: mesesGrafico.map((mes) => MESES_CURTOS[mes]),
    datasets: [
      {
        data: mesesGrafico.map((mes) => fluxoMensal.receitas[mes]),
        color: (opacity = 1) => `rgba(22, 163, 74, ${opacity})`,
        strokeWidth: 3,
      },
      {
        data: mesesGrafico.map((mes) => fluxoMensal.despesas[mes]),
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

  const [mesInicialPeriodo, mesFinalPeriodo] = normalizarIntervaloMeses(
    mesInicio,
    mesFim
  );

  const periodoLabel =
    periodoModo === "todos"
      ? "Todos os periodos"
      : periodoModo === "ano"
      ? `Ano inteiro de ${anoSelecionado}`
      : periodoModo === "intervalo"
      ? `${MESES_COMPLETOS[mesInicialPeriodo]} a ${MESES_COMPLETOS[mesFinalPeriodo]} ${anoSelecionado}`
      : `${MESES_COMPLETOS[mesSelecionado]} ${anoSelecionado}`;

  const filtrosAtivos = [
    periodoModo !== "ano" ? periodoLabel : null,
    filtroTipo !== "todos"
      ? filtroTipo === TIPOS.RECEBER
        ? "Receber"
        : "Pagar"
      : null,
    filtroStatus !== "todos" ? statusLabel(filtroStatus) : null,
    filtroCategoria !== "todas" ? filtroCategoria : null,
  ].filter(Boolean);

  function limparFiltrosDashboard() {
    setPeriodoModo("ano");
    setMesSelecionado(null);
    setMesInicio(0);
    setMesFim(11);
    setFiltroTipo("todos");
    setFiltroStatus("todos");
    setFiltroCategoria("todas");
  }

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

        <View style={styles.filtrosCard}>
          <View style={styles.filtrosHeader}>
            <View>
              <Text style={styles.filtrosTitulo}>Filtros</Text>
              <Text style={styles.filtrosSubtitulo}>
                {movimentacoesFiltradas.length} movimento
                {movimentacoesFiltradas.length !== 1 ? "s" : ""} no recorte
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.abrirFiltrosBotao}
              onPress={() => setModalFiltros(true)}
            >
              <Ionicons name="options-outline" size={17} color="#FFFFFF" />
              <Text style={styles.abrirFiltrosTexto}>Avancados</Text>
              {filtrosAtivos.length > 0 && (
                <View style={styles.filtroBadge}>
                  <Text style={styles.filtroBadgeTexto}>
                    {filtrosAtivos.length}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          <View style={styles.periodoResumo}>
            <Ionicons name="calendar-outline" size={17} color="#1976D2" />
            <Text style={styles.periodoResumoTexto}>{periodoLabel}</Text>
          </View>

          {filtrosAtivos.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtrosAtivosLinha}
            >
              {filtrosAtivos.map((filtro) => (
                <View key={filtro} style={styles.filtroAtivoResumo}>
                  <Text style={styles.filtroAtivoResumoTexto}>{filtro}</Text>
                </View>
              ))}

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.filtroResumoLimpar}
                onPress={limparFiltrosDashboard}
              >
                <Ionicons name="close" size={14} color="#1976D2" />
                <Text style={styles.filtroResumoLimparTexto}>Limpar</Text>
              </TouchableOpacity>
            </ScrollView>
          )}
        </View>

        <Modal visible={modalFiltros} transparent animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.filtrosModal}>
              <View style={styles.modalHeader}>
                <View>
                  <Text style={styles.modalTitulo}>Filtros avancados</Text>
                  <Text style={styles.modalSubtitulo}>{periodoLabel}</Text>
                </View>

                <TouchableOpacity
                  style={styles.modalClose}
                  onPress={() => setModalFiltros(false)}
                >
                  <Ionicons name="close" size={20} color="#64748B" />
                </TouchableOpacity>
              </View>

              <ScrollView showsVerticalScrollIndicator={false}>
                <FiltroSecao titulo="Periodo">
                  <View style={styles.opcoesGrid}>
                    <FiltroDashboard
                      titulo="Mes"
                      ativo={periodoModo === "mes"}
                      onPress={() => {
                        setPeriodoModo("mes");
                        setMesSelecionado(mesSelecionado ?? new Date().getMonth());
                      }}
                    />
                    <FiltroDashboard
                      titulo="Intervalo"
                      ativo={periodoModo === "intervalo"}
                      onPress={() => setPeriodoModo("intervalo")}
                    />
                    <FiltroDashboard
                      titulo="Ano inteiro"
                      ativo={periodoModo === "ano"}
                      onPress={() => {
                        setPeriodoModo("ano");
                        setMesSelecionado(null);
                      }}
                    />
                  </View>
                </FiltroSecao>

                {periodoModo === "mes" && (
                  <FiltroSecao titulo="Mes">
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={styles.opcoesLinha}
                    >
                      {MESES_COMPLETOS.map((mes, index) => (
                        <FiltroDashboard
                          key={mes}
                          titulo={mes}
                          ativo={mesSelecionado === index}
                          onPress={() => setMesSelecionado(index)}
                        />
                      ))}
                    </ScrollView>
                  </FiltroSecao>
                )}

                {periodoModo === "intervalo" && (
                  <>
                    <FiltroSecao titulo="De">
                      <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.opcoesLinha}
                      >
                        {MESES_COMPLETOS.map((mes, index) => (
                          <FiltroDashboard
                            key={mes}
                            titulo={mes}
                            ativo={mesInicio === index}
                            onPress={() => setMesInicio(index)}
                          />
                        ))}
                      </ScrollView>
                    </FiltroSecao>

                    <FiltroSecao titulo="Ate">
                      <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.opcoesLinha}
                      >
                        {MESES_COMPLETOS.map((mes, index) => (
                          <FiltroDashboard
                            key={mes}
                            titulo={mes}
                            ativo={mesFim === index}
                            onPress={() => setMesFim(index)}
                          />
                        ))}
                      </ScrollView>
                    </FiltroSecao>
                  </>
                )}

                <FiltroSecao titulo="Ano">
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.opcoesLinha}
                  >
                    {anos.map((ano) => (
                      <FiltroDashboard
                        key={ano}
                        titulo={String(ano)}
                        ativo={anoSelecionado === ano}
                        onPress={() => setAnoSelecionado(ano)}
                      />
                    ))}
                  </ScrollView>
                </FiltroSecao>

                <FiltroSecao titulo="Tipo">
                  <View style={styles.opcoesGrid}>
                    <FiltroDashboard
                      titulo="Todos"
                      ativo={filtroTipo === "todos"}
                      onPress={() => setFiltroTipo("todos")}
                    />
                    <FiltroDashboard
                      titulo="Receber"
                      ativo={filtroTipo === TIPOS.RECEBER}
                      onPress={() => setFiltroTipo(TIPOS.RECEBER)}
                    />
                    <FiltroDashboard
                      titulo="Pagar"
                      ativo={filtroTipo === TIPOS.PAGAR}
                      onPress={() => setFiltroTipo(TIPOS.PAGAR)}
                    />
                  </View>
                </FiltroSecao>

                <FiltroSecao titulo="Status">
                  <View style={styles.opcoesGrid}>
                    <FiltroDashboard
                      titulo="Todos"
                      ativo={filtroStatus === "todos"}
                      onPress={() => setFiltroStatus("todos")}
                    />
                    <FiltroDashboard
                      titulo="Pendentes"
                      ativo={filtroStatus === "pendente"}
                      onPress={() => setFiltroStatus("pendente")}
                    />
                    <FiltroDashboard
                      titulo="Concluidas"
                      ativo={filtroStatus === "concluido"}
                      onPress={() => setFiltroStatus("concluido")}
                    />
                    <FiltroDashboard
                      titulo="Vencidas"
                      ativo={filtroStatus === "vencido"}
                      onPress={() => setFiltroStatus("vencido")}
                    />
                  </View>
                </FiltroSecao>

                {categoriasDisponiveis.length > 0 && (
                  <FiltroSecao titulo="Categoria">
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={styles.opcoesLinha}
                    >
                      <FiltroDashboard
                        titulo="Todas"
                        ativo={filtroCategoria === "todas"}
                        onPress={() => setFiltroCategoria("todas")}
                      />

                      {categoriasDisponiveis.map((categoria) => (
                        <FiltroDashboard
                          key={categoria}
                          titulo={categoria}
                          ativo={filtroCategoria === categoria}
                          onPress={() => setFiltroCategoria(categoria)}
                        />
                      ))}
                    </ScrollView>
                  </FiltroSecao>
                )}
              </ScrollView>

              <View style={styles.modalActions}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.modalLimpar}
                  onPress={limparFiltrosDashboard}
                >
                  <Text style={styles.modalLimparTexto}>Limpar</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.modalAplicar}
                  onPress={() => setModalFiltros(false)}
                >
                  <Text style={styles.modalAplicarTexto}>Aplicar filtros</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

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

function statusLabel(status) {
  const labels = {
    pendente: "Pendentes",
    concluido: "Concluidas",
    vencido: "Vencidas",
  };

  return labels[status] || status;
}

function normalizarIntervaloMeses(mesInicio, mesFim) {
  return [Math.min(mesInicio, mesFim), Math.max(mesInicio, mesFim)];
}

function filtrarPorIntervaloMeses(movimentacoes, mesInicio, mesFim) {
  const [inicio, fim] = normalizarIntervaloMeses(mesInicio, mesFim);

  return movimentacoes.filter((item) => {
    const data = new Date(item.vencimento);
    if (Number.isNaN(data.getTime())) return false;

    const mes = data.getMonth();
    return mes >= inicio && mes <= fim;
  });
}

function obterIndicesMesesDoPeriodo(
  periodoModo,
  mesSelecionado,
  mesInicio,
  mesFim
) {
  if (periodoModo === "mes" && mesSelecionado !== null) {
    return [mesSelecionado];
  }

  if (periodoModo === "intervalo") {
    const [inicio, fim] = normalizarIntervaloMeses(mesInicio, mesFim);
    return Array.from({ length: fim - inicio + 1 }, (_, index) => inicio + index);
  }

  return MESES_CURTOS.map((_, index) => index);
}

function FiltroSecao({ titulo, children }) {
  return (
    <View style={styles.filtroSecao}>
      <Text style={styles.filtroSecaoTitulo}>{titulo}</Text>
      {children}
    </View>
  );
}

function FiltroDashboard({ titulo, ativo, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.filtroChip, ativo && styles.filtroChipAtivo]}
      onPress={onPress}
    >
      <Text
        style={[styles.filtroChipTexto, ativo && styles.filtroChipTextoAtivo]}
      >
        {titulo}
      </Text>
    </TouchableOpacity>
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

  filtrosCard: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DCE5F0",
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 20,
    paddingVertical: 16,
  },

  filtrosHeader: {
    paddingHorizontal: 16,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },

  filtrosTitulo: {
    color: "#1D1D1D",
    fontSize: 16,
    fontWeight: "700",
  },

  filtrosSubtitulo: {
    color: "#64748B",
    fontSize: 12,
    marginTop: 2,
  },

  abrirFiltrosBotao: {
    minHeight: 38,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#1976D2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },

  abrirFiltrosTexto: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },

  filtroBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },

  filtroBadgeTexto: {
    color: "#1976D2",
    fontSize: 11,
    fontWeight: "800",
  },

  periodoResumo: {
    marginHorizontal: 16,
    minHeight: 38,
    borderRadius: 12,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#DCE5F0",
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  periodoResumoTexto: {
    color: "#1E293B",
    fontSize: 13,
    fontWeight: "700",
  },

  filtrosIcone: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#EBF3FF",
    alignItems: "center",
    justifyContent: "center",
  },

  limparFiltros: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: "#EBF3FF",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  limparFiltrosTexto: {
    color: "#1976D2",
    fontSize: 12,
    fontWeight: "700",
  },

  filtrosAtivosLinha: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    gap: 8,
  },

  filtroAtivoResumo: {
    height: 32,
    borderRadius: 10,
    backgroundColor: "#EAF2FF",
    borderWidth: 1,
    borderColor: "#CFE2FF",
    paddingHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  filtroAtivoResumoTexto: {
    color: "#1D4ED8",
    fontSize: 12,
    fontWeight: "700",
  },

  filtroResumoLimpar: {
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DCE5F0",
    paddingHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 4,
  },

  filtroResumoLimparTexto: {
    color: "#1976D2",
    fontSize: 12,
    fontWeight: "700",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.45)",
    justifyContent: "flex-end",
  },

  filtrosModal: {
    maxHeight: "86%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 18,
    paddingHorizontal: 18,
    paddingBottom: 18,
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  modalTitulo: {
    color: "#0F172A",
    fontSize: 20,
    fontWeight: "800",
  },

  modalSubtitulo: {
    color: "#64748B",
    fontSize: 12,
    marginTop: 2,
  },

  modalClose: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },

  filtroSecao: {
    borderTopWidth: 1,
    borderTopColor: "#EEF2F7",
    paddingTop: 14,
    paddingBottom: 12,
  },

  filtroSecaoTitulo: {
    color: "#1E293B",
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 10,
  },

  opcoesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  opcoesLinha: {
    gap: 8,
    paddingRight: 18,
  },

  modalActions: {
    flexDirection: "row",
    gap: 10,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#EEF2F7",
  },

  modalLimpar: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },

  modalLimparTexto: {
    color: "#475569",
    fontSize: 14,
    fontWeight: "800",
  },

  modalAplicar: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: "#1976D2",
    alignItems: "center",
    justifyContent: "center",
  },

  modalAplicarTexto: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
  },

  filtroGrupoTitulo: {
    color: "#475569",
    fontSize: 12,
    fontWeight: "700",
    paddingHorizontal: 16,
    marginBottom: 8,
  },

  filtrosLinha: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },

  filtroChip: {
    height: 34,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: "#ECEFF3",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },

  filtroChipAtivo: {
    backgroundColor: "#0B1F3A",
    borderColor: "#0B1F3A",
  },

  filtroChipTexto: {
    color: "#475569",
    fontSize: 12,
    fontWeight: "700",
  },

  filtroChipTextoAtivo: {
    color: "#FFFFFF",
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
