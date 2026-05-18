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
} from "react-native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 32) / 2;

export default function FinanceiroHome({ navigation }) {
  const [movimentacoes, setMovimentacoes] = useState([]);
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroStatus, setFiltroStatus] = useState("todos");
  const [filtroCategoria, setFiltroCategoria] = useState("todas");
  const [busca, setBusca] = useState("");
  const [mesSelecionado, setMesSelecionado] = useState(new Date().getMonth());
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
    const filtradas = filtrarMovimentacoes(movimentacoes, {
      ano: anoSelecionado,
      mes: mesSelecionado,
      tipo: filtroTipo,
      status: filtroStatus,
      categoria: filtroCategoria,
      busca,
    });

    return ordenarPorData(filtradas, "desc");
  }, [
    movimentacoes,
    anoSelecionado,
    mesSelecionado,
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
  }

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
            <View style={styles.resumoContainer}>
              <ResumoCard
                label="A RECEBER"
                valor={resumo.aReceber}
                estiloCard={styles.cardReceber}
                estiloValor={styles.valorReceber}
              />

              <ResumoCard
                label="A PAGAR"
                valor={resumo.aPagar}
                estiloCard={styles.cardPagar}
                estiloValor={styles.valorPagar}
              />
            </View>

            <View style={styles.resumoContainer}>
              <ResumoCard
                label="RECEBIDO"
                valor={resumo.recebido}
                estiloCard={styles.cardRealizado}
                estiloValor={styles.valorReceber}
              />

              <ResumoCard
                label="PAGO"
                valor={resumo.pago}
                estiloCard={styles.cardPago}
                estiloValor={styles.valorPagar}
              />
            </View>

            <View style={styles.saldoContainer}>
              <View>
                <Text style={styles.saldoLabel}>SALDO PREVISTO</Text>
                <Text
                  style={[
                    styles.saldoValor,
                    { color: resumo.previsto >= 0 ? "#2EAD4B" : "#C62828" },
                  ]}
                >
                  {formatarMoeda(resumo.previsto)}
                </Text>
              </View>

              <View style={styles.saldoRealizado}>
                <Text style={styles.saldoLabel}>REALIZADO</Text>
                <Text
                  style={[
                    styles.saldoValorSecundario,
                    { color: resumo.realizado >= 0 ? "#2EAD4B" : "#C62828" },
                  ]}
                >
                  {formatarMoeda(resumo.realizado)}
                </Text>
              </View>
            </View>

            {resumo.vencido > 0 && (
              <View style={styles.alertaVencido}>
                <Text style={styles.alertaVencidoTexto}>
                  Vencido: {formatarMoeda(resumo.vencido)}
                </Text>
              </View>
            )}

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
              <Text style={styles.dashboardButtonText}>Dashboard</Text>
            </TouchableOpacity>

            <View style={styles.campoBuscaArea}>
              <TextInput
                value={busca}
                onChangeText={setBusca}
                placeholder="Buscar por descricao ou categoria"
                placeholderTextColor="#94A3B8"
                style={styles.campoBusca}
              />
            </View>

            <View style={styles.areaMes}>
              <TouchableOpacity
                style={styles.botaoMes}
                onPress={() => alterarMes(-1)}
              >
                <Text style={styles.textoMes}>{"<"}</Text>
              </TouchableOpacity>

              <View style={styles.periodoAtual}>
                <Text style={styles.mesAtual}>{MESES_COMPLETOS[mesSelecionado]}</Text>
                <Text style={styles.anoAtual}>{anoSelecionado}</Text>
              </View>

              <TouchableOpacity
                style={styles.botaoMes}
                onPress={() => alterarMes(1)}
              >
                <Text style={styles.textoMes}>{">"}</Text>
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

            <View style={styles.filtrosContainer}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.areaFiltros}
              >
                <Filtro
                  titulo="Receber"
                  ativo={filtroTipo === TIPOS.RECEBER}
                  onPress={() =>
                    setFiltroTipo(
                      filtroTipo === TIPOS.RECEBER ? "todos" : TIPOS.RECEBER
                    )
                  }
                />

                <Filtro
                  titulo="Pagar"
                  ativo={filtroTipo === TIPOS.PAGAR}
                  onPress={() =>
                    setFiltroTipo(
                      filtroTipo === TIPOS.PAGAR ? "todos" : TIPOS.PAGAR
                    )
                  }
                />

                <Filtro
                  titulo="Pendentes"
                  ativo={filtroStatus === "pendente"}
                  onPress={() =>
                    setFiltroStatus(
                      filtroStatus === "pendente" ? "todos" : "pendente"
                    )
                  }
                />

                <Filtro
                  titulo="Concluidas"
                  ativo={filtroStatus === "concluido"}
                  onPress={() =>
                    setFiltroStatus(
                      filtroStatus === "concluido" ? "todos" : "concluido"
                    )
                  }
                />

                <Filtro
                  titulo="Vencidas"
                  ativo={filtroStatus === "vencido"}
                  onPress={() =>
                    setFiltroStatus(
                      filtroStatus === "vencido" ? "todos" : "vencido"
                    )
                  }
                />

                {(filtroTipo !== "todos" ||
                  filtroStatus !== "todos" ||
                  filtroCategoria !== "todas" ||
                  busca) && (
                  <Filtro titulo="Limpar" ativo={false} onPress={limparFiltros} />
                )}
              </ScrollView>
            </View>

            {categorias.length > 0 && (
              <View style={styles.filtrosContainer}>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.areaFiltros}
                >
                  <Filtro
                    titulo="Todas"
                    ativo={filtroCategoria === "todas"}
                    onPress={() => setFiltroCategoria("todas")}
                  />

                  {categorias.map((categoria) => (
                    <Filtro
                      key={categoria}
                      titulo={categoria}
                      ativo={filtroCategoria === categoria}
                      onPress={() => setFiltroCategoria(categoria)}
                    />
                  ))}
                </ScrollView>
              </View>
            )}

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
        <Text style={styles.textoAdd}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

function ResumoCard({ label, valor, estiloCard, estiloValor }) {
  return (
    <View style={estiloCard}>
      <Text style={estiloValor}>{formatarMoeda(valor)}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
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
    paddingHorizontal: 12,
    marginTop: 4,
    marginBottom: 8,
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

  cardRealizado: {
    width: CARD_WIDTH,
    backgroundColor: "#E6F6FF",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },

  cardPago: {
    width: CARD_WIDTH,
    backgroundColor: "#FFF2E1",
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
    marginTop: 4,
    marginBottom: 10,
  },

  saldoRealizado: {
    alignItems: "center",
    marginTop: 8,
  },

  saldoLabel: {
    color: "#666",
    fontSize: 11,
    textAlign: "center",
  },

  saldoValor: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },

  saldoValorSecundario: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },

  alertaVencido: {
    backgroundColor: "#FFF3CD",
    marginHorizontal: 16,
    marginBottom: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FACC15",
  },

  alertaVencidoTexto: {
    color: "#856404",
    fontWeight: "700",
    textAlign: "center",
  },

  campoBuscaArea: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },

  campoBusca: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: "#0F172A",
    borderWidth: 1,
    borderColor: "#E2E8F0",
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

  textoMes: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  periodoAtual: {
    width: 170,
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
    borderRadius: 14,
    alignItems: "center",
  },

  emptyText: {
    color: "#64748B",
    textAlign: "center",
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
