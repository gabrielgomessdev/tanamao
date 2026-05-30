import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useMemo, useState } from "react";

import { buscarMovimentacoes } from "./ServicoFinanceiro";
import {
  calcularResumo,
  filtrarMovimentacoes,
  formatarMoeda,
  MESES_COMPLETOS,
  obterAnosDisponiveis,
  obterCategorias,
  ordenarPorData,
  TIPOS,
} from "./utilsFinanceiro";

import MovimentacaoCard from "../../../components/MovimentacaoCard";

import {
  View,
  FlatList,
  TouchableOpacity,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TextInput,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 42) / 2;

export default function FinanceiroHome({ navigation }) {
  const [movimentacoes, setMovimentacoes] = useState([]);
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroStatus, setFiltroStatus] = useState("todos");
  const [filtroCategoria, setFiltroCategoria] = useState("todas");
  const [busca, setBusca] = useState("");
  const [periodoModo, setPeriodoModo] = useState("mes");
  const [ordenacao, setOrdenacao] = useState("data_desc");
  const [modalFiltros, setModalFiltros] = useState(false);
  const [mesSelecionado, setMesSelecionado] = useState(new Date().getMonth());
  const [mesInicio, setMesInicio] = useState(0);
  const [mesFim, setMesFim] = useState(11);
  const [anoSelecionado, setAnoSelecionado] = useState(new Date().getFullYear());

  async function carregarDados() {
    const dados = await buscarMovimentacoes();
    setMovimentacoes(dados || []);
  }

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  function removerMovimentacaoLocal(id) {
    setMovimentacoes((prev) =>
      prev.filter((item) => String(item.id) !== String(id))
    );
  }

  function atualizarMovimentacaoLocal(movAtualizada) {
    setMovimentacoes((prev) =>
      prev.map((item) =>
        String(item.id) === String(movAtualizada.id) ? movAtualizada : item
      )
    );
  }

  const anosDisponiveis = useMemo(
    () => obterAnosDisponiveis(movimentacoes),
    [movimentacoes]
  );

  const categorias = useMemo(
    () => obterCategorias(movimentacoes),
    [movimentacoes]
  );

  const movimentacoesFiltradas = useMemo(() => {
    const anoFiltro = periodoModo === "todos" ? null : anoSelecionado;
    const mesFiltro = periodoModo === "mes" ? mesSelecionado : null;

    const filtradas = filtrarMovimentacoes(movimentacoes, {
      ano: anoFiltro,
      mes: mesFiltro,
      tipo: filtroTipo,
      status: filtroStatus,
      categoria: filtroCategoria,
      busca,
    });

    const porPeriodo =
      periodoModo === "intervalo"
        ? filtrarPorIntervaloMeses(filtradas, mesInicio, mesFim)
        : filtradas;

    return ordenarMovimentacoes(porPeriodo, ordenacao);
  }, [
    movimentacoes,
    anoSelecionado,
    mesSelecionado,
    mesInicio,
    mesFim,
    periodoModo,
    ordenacao,
    filtroTipo,
    filtroStatus,
    filtroCategoria,
    busca,
  ]);

  const resumo = useMemo(
    () => calcularResumo(movimentacoesFiltradas),
    [movimentacoesFiltradas]
  );

  function alterarMes(delta) {
    setPeriodoModo("mes");
    const proximoMes = mesSelecionado + delta;

    if (proximoMes < 0) {
      setMesSelecionado(11);
      setAnoSelecionado((ano) => ano - 1);
      return;
    }

    if (proximoMes > 11) {
      setMesSelecionado(0);
      setAnoSelecionado((ano) => ano + 1);
      return;
    }

    setMesSelecionado(proximoMes);
  }

  function limparFiltros() {
    setFiltroTipo("todos");
    setFiltroStatus("todos");
    setFiltroCategoria("todas");
    setBusca("");
    setPeriodoModo("mes");
    setOrdenacao("data_desc");
    setMesInicio(0);
    setMesFim(11);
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

  const filtrosAtivosLista = [
    busca ? `Busca: ${busca}` : null,
    periodoModo !== "mes" ? periodoLabel : null,
    filtroTipo !== "todos"
      ? filtroTipo === TIPOS.RECEBER
        ? "Receber"
        : "Pagar"
      : null,
    filtroStatus !== "todos" ? statusLabel(filtroStatus) : null,
    filtroCategoria !== "todas" ? filtroCategoria : null,
    ordenacao !== "data_desc" ? ordenacaoLabel(ordenacao) : null,
  ].filter(Boolean);

  const totalFiltrosAtivos = filtrosAtivosLista.length;

  return (
    <View style={styles.container}>
      <FlatList
        data={movimentacoesFiltradas}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 8,
          paddingBottom: 100,
        }}
        ListHeaderComponent={
          <>
            <View style={styles.periodoCard}>
              <View style={styles.periodoHeader}>
                <View>
                  <Text style={styles.periodoEyebrow}>Resumo do periodo</Text>
                  <Text style={styles.periodoTitulo}>{periodoLabel}</Text>
                </View>

                <View style={styles.periodoIcone}>
                  <Ionicons name="wallet-outline" size={24} color="#1976D2" />
                </View>
              </View>

              <View style={styles.saldosLinha}>
                <View style={styles.saldoItem}>
                  <Text style={styles.saldoLabel}>Saldo previsto</Text>
                  <Text
                    style={[
                      styles.saldoValor,
                      { color: resumo.previsto >= 0 ? "#16A34A" : "#DC2626" },
                    ]}
                  >
                    {formatarMoeda(resumo.previsto)}
                  </Text>
                </View>

                <View style={styles.saldoItem}>
                  <Text style={styles.saldoLabel}>Realizado</Text>
                  <Text
                    style={[
                      styles.saldoValorSecundario,
                      {
                        color: resumo.realizado >= 0 ? "#16A34A" : "#DC2626",
                      },
                    ]}
                  >
                    {formatarMoeda(resumo.realizado)}
                  </Text>
                </View>
              </View>

              {resumo.vencido > 0 && (
                <Text style={styles.alertaVencidoTexto}>
                  Vencido: {formatarMoeda(resumo.vencido)}
                </Text>
              )}
            </View>

            <View style={styles.resumoContainer}>
              <ResumoCard
                label="A receber"
                valor={resumo.aReceber}
                icon="time-outline"
                cor="#0891B2"
                estiloCard={styles.cardReceber}
                estiloValor={styles.valorReceber}
              />

              <ResumoCard
                label="A pagar"
                valor={resumo.aPagar}
                icon="alert-circle-outline"
                cor="#D97706"
                estiloCard={styles.cardPagar}
                estiloValor={styles.valorPagar}
              />
            </View>

            <View style={styles.resumoContainer}>
              <ResumoCard
                label="Recebido"
                valor={resumo.recebido}
                icon="checkmark-circle-outline"
                cor="#16A34A"
                estiloCard={styles.cardRealizado}
                estiloValor={styles.valorReceber}
              />

              <ResumoCard
                label="Pago"
                valor={resumo.pago}
                icon="card-outline"
                cor="#DC2626"
                estiloCard={styles.cardPago}
                estiloValor={styles.valorPagar}
              />
            </View>

            <TouchableOpacity
              style={styles.dashboardButton}
              onPress={() =>
                navigation.navigate("DashboardFinanceiro", {
                  movimentacoes,
                  anoSelecionado,
                  mesSelecionado,
                })
              }
            >
              <Ionicons name="bar-chart-outline" size={18} color="#FFFFFF" />
              <Text style={styles.dashboardButtonText}>Ver dashboard</Text>
            </TouchableOpacity>

            <View style={styles.campoBuscaArea}>
              <View style={styles.campoBusca}>
                <Ionicons name="search-outline" size={19} color="#64748B" />
                <TextInput
                  value={busca}
                  onChangeText={setBusca}
                  placeholder="Buscar por descricao ou categoria"
                  placeholderTextColor="#94A3B8"
                  style={styles.campoBuscaInput}
                />
              </View>
            </View>

            <View style={styles.filtrosHeader}>
              <View>
                <Text style={styles.filtrosTitulo}>Filtros</Text>
                <Text style={styles.filtrosSubtitulo}>
                  {movimentacoesFiltradas.length} resultado
                  {movimentacoesFiltradas.length !== 1 ? "s" : ""} na lista
                </Text>
              </View>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.abrirFiltrosBotao}
                onPress={() => setModalFiltros(true)}
              >
                <Ionicons name="options-outline" size={17} color="#FFFFFF" />
                <Text style={styles.abrirFiltrosTexto}>Avancados</Text>
                {totalFiltrosAtivos > 0 && (
                  <View style={styles.filtroBadge}>
                    <Text style={styles.filtroBadgeTexto}>
                      {totalFiltrosAtivos}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>

            {totalFiltrosAtivos > 0 && (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.filtrosResumo}
              >
                {filtrosAtivosLista.map((filtro) => (
                  <View key={filtro} style={styles.filtroResumoChip}>
                    <Text style={styles.filtroResumoTexto}>{filtro}</Text>
                  </View>
                ))}

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.filtroResumoLimpar}
                  onPress={limparFiltros}
                >
                  <Ionicons name="close" size={14} color="#1976D2" />
                  <Text style={styles.filtroResumoLimparTexto}>Limpar</Text>
                </TouchableOpacity>
              </ScrollView>
            )}

            <Text style={styles.filtroGrupoTitulo}>Periodo rapido</Text>

            <View style={styles.areaMes}>
              <TouchableOpacity
                style={styles.botaoMes}
                onPress={() => alterarMes(-1)}
              >
                <Ionicons name="chevron-back" size={18} color="#FFFFFF" />
              </TouchableOpacity>

              <View style={styles.periodoAtual}>
                <Text style={styles.mesAtual}>{periodoLabel}</Text>
                <Text style={styles.anoAtual}>{ordenacaoLabel(ordenacao)}</Text>
              </View>

              <TouchableOpacity
                style={styles.botaoMes}
                onPress={() => alterarMes(1)}
              >
                <Ionicons name="chevron-forward" size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <View style={styles.areaAnos}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {anosDisponiveis.map((ano) => (
                  <Filtro
                    key={ano}
                    titulo={String(ano)}
                    ativo={anoSelecionado === ano}
                    onPress={() => setAnoSelecionado(ano)}
                  />
                ))}
              </ScrollView>
            </View>

            <Text style={styles.contador}>
              {movimentacoesFiltradas.length}{" "}
              {movimentacoesFiltradas.length === 1
                ? "movimentacao encontrada"
                : "movimentacoes encontradas"}
            </Text>
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={38} color="#CBD5E1" />
            <Text style={styles.emptyText}>
              Nenhuma movimentacao encontrada para os filtros atuais.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <MovimentacaoCard
            item={item}
            navigation={navigation}
            onRemover={removerMovimentacaoLocal}
            onAtualizar={atualizarMovimentacaoLocal}
          />
        )}
      />

      <TouchableOpacity
        style={styles.botaoAdd}
        onPress={() => navigation.navigate("NovaMovimentacao")}
      >
        <Ionicons name="add" size={22} color="#FFFFFF" />
        <Text style={styles.textoAdd}>Nova conta</Text>
      </TouchableOpacity>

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
                  <FiltroOpcao
                    titulo="Mes"
                    ativo={periodoModo === "mes"}
                    onPress={() => setPeriodoModo("mes")}
                  />
                  <FiltroOpcao
                    titulo="Intervalo"
                    ativo={periodoModo === "intervalo"}
                    onPress={() => setPeriodoModo("intervalo")}
                  />
                  <FiltroOpcao
                    titulo="Ano inteiro"
                    ativo={periodoModo === "ano"}
                    onPress={() => setPeriodoModo("ano")}
                  />
                  <FiltroOpcao
                    titulo="Todos"
                    ativo={periodoModo === "todos"}
                    onPress={() => setPeriodoModo("todos")}
                  />
                </View>
              </FiltroSecao>

              {periodoModo === "intervalo" && (
                <>
                  <FiltroSecao titulo="De">
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={styles.opcoesLinha}
                    >
                      {MESES_COMPLETOS.map((mes, index) => (
                        <FiltroOpcao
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
                        <FiltroOpcao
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
                  {anosDisponiveis.map((ano) => (
                    <FiltroOpcao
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
                  <FiltroOpcao
                    titulo="Todos"
                    ativo={filtroTipo === "todos"}
                    onPress={() => setFiltroTipo("todos")}
                  />
                  <FiltroOpcao
                    titulo="Receber"
                    ativo={filtroTipo === TIPOS.RECEBER}
                    onPress={() => setFiltroTipo(TIPOS.RECEBER)}
                  />
                  <FiltroOpcao
                    titulo="Pagar"
                    ativo={filtroTipo === TIPOS.PAGAR}
                    onPress={() => setFiltroTipo(TIPOS.PAGAR)}
                  />
                </View>
              </FiltroSecao>

              <FiltroSecao titulo="Status">
                <View style={styles.opcoesGrid}>
                  <FiltroOpcao
                    titulo="Todos"
                    ativo={filtroStatus === "todos"}
                    onPress={() => setFiltroStatus("todos")}
                  />
                  <FiltroOpcao
                    titulo="Pendentes"
                    ativo={filtroStatus === "pendente"}
                    onPress={() => setFiltroStatus("pendente")}
                  />
                  <FiltroOpcao
                    titulo="Concluidas"
                    ativo={filtroStatus === "concluido"}
                    onPress={() => setFiltroStatus("concluido")}
                  />
                  <FiltroOpcao
                    titulo="Vencidas"
                    ativo={filtroStatus === "vencido"}
                    onPress={() => setFiltroStatus("vencido")}
                  />
                </View>
              </FiltroSecao>

              {categorias.length > 0 && (
                <FiltroSecao titulo="Categoria">
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.opcoesLinha}
                  >
                    <FiltroOpcao
                      titulo="Todas"
                      ativo={filtroCategoria === "todas"}
                      onPress={() => setFiltroCategoria("todas")}
                    />

                    {categorias.map((categoria) => (
                      <FiltroOpcao
                        key={categoria}
                        titulo={categoria}
                        ativo={filtroCategoria === categoria}
                        onPress={() => setFiltroCategoria(categoria)}
                      />
                    ))}
                  </ScrollView>
                </FiltroSecao>
              )}

              <FiltroSecao titulo="Ordenar por">
                <View style={styles.opcoesGrid}>
                  <FiltroOpcao
                    titulo="Mais recentes"
                    ativo={ordenacao === "data_desc"}
                    onPress={() => setOrdenacao("data_desc")}
                  />
                  <FiltroOpcao
                    titulo="Mais antigas"
                    ativo={ordenacao === "data_asc"}
                    onPress={() => setOrdenacao("data_asc")}
                  />
                  <FiltroOpcao
                    titulo="Maior valor"
                    ativo={ordenacao === "valor_desc"}
                    onPress={() => setOrdenacao("valor_desc")}
                  />
                  <FiltroOpcao
                    titulo="Menor valor"
                    ativo={ordenacao === "valor_asc"}
                    onPress={() => setOrdenacao("valor_asc")}
                  />
                </View>
              </FiltroSecao>
            </ScrollView>

            <View style={styles.modalActions}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.modalLimpar}
                onPress={limparFiltros}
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
    </View>
  );
}

function ResumoCard({ label, valor, icon, cor, estiloCard, estiloValor }) {
  return (
    <View style={[styles.resumoCard, estiloCard]}>
      <View style={styles.resumoCardTopo}>
        <View style={styles.resumoIcone}>
          <Ionicons name={icon} size={17} color={cor} />
        </View>
        <Text style={styles.label}>{label}</Text>
      </View>

      <Text style={estiloValor} numberOfLines={1}>
        {formatarMoeda(valor)}
      </Text>
    </View>
  );
}

function ordenarMovimentacoes(movimentacoes, ordenacao) {
  if (ordenacao === "valor_desc") {
    return [...movimentacoes].sort(
      (a, b) => (Number(b.valor) || 0) - (Number(a.valor) || 0)
    );
  }

  if (ordenacao === "valor_asc") {
    return [...movimentacoes].sort(
      (a, b) => (Number(a.valor) || 0) - (Number(b.valor) || 0)
    );
  }

  return ordenarPorData(
    movimentacoes,
    ordenacao === "data_asc" ? "asc" : "desc"
  );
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

function statusLabel(status) {
  const labels = {
    pendente: "Pendentes",
    concluido: "Concluidas",
    vencido: "Vencidas",
  };

  return labels[status] || status;
}

function ordenacaoLabel(ordenacao) {
  const labels = {
    data_desc: "Mais recentes",
    data_asc: "Mais antigas",
    valor_desc: "Maior valor",
    valor_asc: "Menor valor",
  };

  return labels[ordenacao] || "Mais recentes";
}

function FiltroSecao({ titulo, children }) {
  return (
    <View style={styles.filtroSecao}>
      <Text style={styles.filtroSecaoTitulo}>{titulo}</Text>
      {children}
    </View>
  );
}

function FiltroOpcao({ titulo, ativo, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.filtroOpcao, ativo && styles.filtroOpcaoAtiva]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.filtroOpcaoTexto,
          ativo && styles.filtroOpcaoTextoAtivo,
        ]}
      >
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

function Filtro({ titulo, ativo, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.filtro, ativo && styles.filtroAtivo]}
      onPress={onPress}
    >
      <Text style={[styles.filtroTexto, ativo && styles.filtroTextoAtivo]}>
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
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 10,
    gap: 10,
  },

  periodoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DCE5F0",
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
    padding: 16,
  },

  periodoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  periodoEyebrow: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "700",
  },

  periodoTitulo: {
    color: "#1D1D1D",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 2,
  },

  periodoIcone: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#EBF3FF",
    alignItems: "center",
    justifyContent: "center",
  },

  saldosLinha: {
    flexDirection: "row",
    gap: 12,
  },

  saldoItem: {
    flex: 1,
  },

  resumoCard: {
    width: CARD_WIDTH,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#DCE5F0",
  },

  resumoCardTopo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },

  resumoIcone: {
    width: 26,
    height: 26,
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  cardReceber: {
    backgroundColor: "#EAF7EC",
  },

  cardPagar: {
    backgroundColor: "#FDECEC",
  },

  cardRealizado: {
    backgroundColor: "#E6F6FF",
  },

  cardPago: {
    backgroundColor: "#FFF2E1",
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
    color: "#475569",
    fontWeight: "600",
    fontSize: 12,
  },

  saldoLabel: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "600",
  },

  saldoValor: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 3,
  },

  saldoValorSecundario: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 3,
  },

  alertaVencidoTexto: {
    color: "#B45309",
    fontWeight: "700",
    marginTop: 14,
  },

  campoBuscaArea: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },

  campoBusca: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 14,
    height: 52,
    borderWidth: 1,
    borderColor: "#DCE5F0",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  campoBuscaInput: {
    flex: 1,
    color: "#0F172A",
  },

  filtrosHeader: {
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 10,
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

  filtrosResumo: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },

  filtroResumoChip: {
    height: 32,
    borderRadius: 10,
    backgroundColor: "#EAF2FF",
    borderWidth: 1,
    borderColor: "#CFE2FF",
    paddingHorizontal: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  filtroResumoTexto: {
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

  filtroGrupoTitulo: {
    color: "#475569",
    fontSize: 12,
    fontWeight: "700",
    marginLeft: 16,
    marginBottom: 8,
  },

  filtrosContainer: {
    marginTop: 4,
    marginBottom: 10,
  },

  areaFiltros: {
    paddingHorizontal: 14,
    paddingBottom: 2,
  },

  areaAnos: {
    marginBottom: 8,
    paddingHorizontal: 14,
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

  botaoMes: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#093A6B",
    justifyContent: "center",
    alignItems: "center",
  },

  periodoAtual: {
    width: 220,
    alignItems: "center",
  },

  mesAtual: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0B1F3A",
  },

  anoAtual: {
    color: "#64748B",
    fontSize: 12,
    marginTop: 2,
  },

  contador: {
    paddingHorizontal: 16,
    marginBottom: 6,
    color: "#64748B",
    fontSize: 12,
    fontWeight: "600",
  },

  emptyContainer: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 12,
    marginTop: 8,
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DCE5F0",
    alignItems: "center",
  },

  emptyText: {
    color: "#64748B",
    textAlign: "center",
    marginTop: 10,
  },

  botaoAdd: {
    position: "absolute",
    right: 16,
    bottom: 82,
    height: 52,
    borderRadius: 16,
    backgroundColor: "#1976D2",
    paddingHorizontal: 16,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    elevation: 6,
  },

  textoAdd: {
    color: "#FFFFFF",
    fontSize: 14,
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

  filtroOpcao: {
    minHeight: 38,
    borderRadius: 12,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#DCE5F0",
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  filtroOpcaoAtiva: {
    backgroundColor: "#0B1F3A",
    borderColor: "#0B1F3A",
  },

  filtroOpcaoTexto: {
    color: "#475569",
    fontSize: 12,
    fontWeight: "700",
  },

  filtroOpcaoTextoAtivo: {
    color: "#FFFFFF",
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

  dashboardButton: {
    backgroundColor: "#1976D2",
    marginHorizontal: 16,
    marginBottom: 12,
    paddingVertical: 12,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    elevation: 3,
  },

  dashboardButtonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
  },
});
