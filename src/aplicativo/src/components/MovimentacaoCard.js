import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import {
  salvarMovimentacao,
  excluirMovimentacao,
} from "../pages/prestadores/financeiro/ServicoFinanceiro";
import {
  isPendente,
  obterStatusFinal,
  formatarMoeda,
} from "../pages/prestadores/financeiro/utilsFinanceiro";

export default function MovimentacaoCard({
  item,
  navigation,
  onRemover,
  onAtualizar,
}) {
  const [modalExcluir, setModalExcluir] = useState(false);
  const [modalDetalhes, setModalDetalhes] = useState(false);

  const contaReceber = item.tipo === "receber";

  const corTipo = contaReceber
    ? "#2EAD4B"
    : "#E53935";

  const statusFinal = obterStatusFinal(item);
  const statusPendente = isPendente(item);
  const valorFormatado = formatarMoeda(item.valor);
  const dataFormatada = new Date(item.vencimento).toLocaleDateString("pt-BR");

  return (
    <View
      style={[
        styles.card,
        {
          borderLeftColor: corTipo,
        },
      ]}
    >
      <View style={styles.topo}>
        <Text style={styles.titulo}>
          {contaReceber
            ? "Conta a receber"
            : "Conta a pagar"}
        </Text>

        <View
          style={[
            styles.badge,
            {
              backgroundColor:
                statusPendente
                  ? "#FFF3CD"
                  : "#D4EDDA",
            },
          ]}
        >
          <Text
            style={[
              styles.badgeTexto,
              {
                color: statusPendente
                  ? "#856404"
                  : "#155724",
              },
            ]}
          >
            {statusPendente
              ? "Pendente"
              : statusFinal}
          </Text>
        </View>
      </View>

      <Text style={styles.tituloItem}>
        {item.titulo}
      </Text>

      <View style={styles.infoArea}>
        <Text style={styles.info}>
          Valor:{" "}
          <Text style={styles.valor}>
            {valorFormatado}
          </Text>
        </Text>

        <Text style={styles.info}>
          Vencimento: {dataFormatada}
        </Text>
      </View>

      <View style={styles.botoes}>
        <TouchableOpacity
          style={[
            styles.botao,
            styles.botaoEditar,
          ]}
          onPress={() =>
            navigation.navigate(
              "NovaMovimentacao",
              {
                movimentacao: item,
              }
            )
          }
        >
          <Ionicons name="create-outline" size={14} color="#334155" />
          <Text style={styles.textoBotao}>
            Editar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botao,
            styles.botaoPagar,
          ]}
          onPress={async () => {
            const atualizado = {
              ...item,
              status:
                isPendente(item)
                  ? statusFinal
                  : "Pendente",
            };

            await salvarMovimentacao(
              atualizado
            );

            onAtualizar(atualizado);
          }}
        >
          <Ionicons
            name={statusPendente ? "checkmark-circle-outline" : "refresh-outline"}
            size={14}
            color="#166534"
          />
          <Text style={styles.textoBotao}>
            {statusPendente
              ? contaReceber
                ? "Recebido"
                : "Pagar"
              : "Desfazer"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botao,
            styles.botaoDetalhes,
          ]}
          onPress={() =>
            setModalDetalhes(true)
          }
        >
          <Ionicons name="information-circle-outline" size={14} color="#1D4ED8" />
          <Text style={styles.textoBotao}>
            Detalhes
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botao,
            styles.botaoExcluir,
          ]}
          onPress={() =>
            setModalExcluir(true)
          }
        >
          <Ionicons name="trash-outline" size={14} color="#C62828" />
          <Text
            style={
              styles.textoBotaoExcluir
            }
          >
            Excluir
          </Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={modalDetalhes}
        transparent
        animationType="fade"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View
                style={[
                  styles.modalIcone,
                  {
                    backgroundColor: contaReceber ? "#DCFCE7" : "#FEE2E2",
                  },
                ]}
              >
                <Ionicons
                  name={contaReceber ? "trending-up" : "trending-down"}
                  size={22}
                  color={corTipo}
                />
              </View>

              <TouchableOpacity
                style={styles.modalClose}
                onPress={() => setModalDetalhes(false)}
              >
                <Ionicons name="close" size={20} color="#64748B" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalTipo}>
              {contaReceber ? "Conta a receber" : "Conta a pagar"}
            </Text>

            <Text style={styles.modalTitulo}>{item.titulo}</Text>

            <Text
              style={[
                styles.modalValor,
                { color: contaReceber ? "#16A34A" : "#DC2626" },
              ]}
            >
              {valorFormatado}
            </Text>

            <View style={styles.modalDetalhesBox}>
              <DetalheLinha
                icon="calendar-outline"
                label="Vencimento"
                value={dataFormatada}
              />

              <DetalheLinha
                icon="flag-outline"
                label="Status"
                value={statusPendente ? "Pendente" : statusFinal}
              />

              <DetalheLinha
                icon="pricetag-outline"
                label="Categoria"
                value={item.categoria || "Sem categoria"}
              />
            </View>

            <TouchableOpacity
              style={styles.btnFechar}
              onPress={() =>
                setModalDetalhes(false)
              }
            >
              <Text
                style={styles.btnFecharTexto}
              >
                Fechar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        visible={modalExcluir}
        transparent
        animationType="fade"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>
              Excluir conta
            </Text>

            <Text
              style={{
                marginBottom: 18,
                color: "#444",
              }}
            >
              Tem certeza que deseja
              excluir?
            </Text>

            <View
              style={
                styles.areaBotoesModal
              }
            >
              <TouchableOpacity
                style={[
                  styles.btnModal,
                  {
                    backgroundColor:
                      "#E0E0E0",
                  },
                ]}
                onPress={() =>
                  setModalExcluir(false)
                }
              >
                <Text>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.btnModal,
                  {
                    backgroundColor:
                      "#E53935",
                  },
                ]}
                onPress={async () => {
                  await excluirMovimentacao(
                    item.id
                  );

                  onRemover(item.id);

                  setModalExcluir(false);
                }}
              >
                <Text
                  style={{
                    color: "#fff",
                    fontWeight: "bold",
                  }}
                >
                  Excluir
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function DetalheLinha({ icon, label, value }) {
  return (
    <View style={styles.detalheLinha}>
      <View style={styles.detalheIcone}>
        <Ionicons name={icon} size={17} color="#1976D2" />
      </View>

      <View style={styles.detalheTextoArea}>
        <Text style={styles.detalheLabel}>{label}</Text>
        <Text style={styles.detalheValor}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 10,
    marginVertical: 6,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#DCE5F0",
    borderLeftWidth: 5,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },

  topo: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
    marginBottom: 6,
  },

  titulo: {
    fontWeight: "bold",
    fontSize: 14,
    color: "#111827",
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  badgeTexto: {
    fontWeight: "bold",
    fontSize: 11,
  },

  tituloItem: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#0B1F3A",
    marginBottom: 8,
  },

  infoArea: {
    marginBottom: 10,
  },

  info: {
    color: "#555",
    fontSize: 14,
    marginBottom: 2,
  },

  valor: {
    fontWeight: "bold",
    color: "#111",
  },

  botoes: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    alignItems: "center",
    marginTop: 4,
  },

  botao: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    minWidth: 78,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 5,
  },

  botaoEditar: {
    backgroundColor: "#F1F5F9",
  },

  botaoPagar: {
    backgroundColor: "#DCFCE7",
  },

  botaoDetalhes: {
    backgroundColor: "#DBEAFE",
  },

  botaoExcluir: {
    backgroundColor: "#FEE2E2",
  },

  textoBotao: {
    fontSize: 11,
    fontWeight: "600",
    color: "#222",
  },

  textoBotaoExcluir: {
    fontSize: 11,
    fontWeight: "600",
    color: "#C62828",
  },

  modalContainer: {
    flex: 1,
    backgroundColor:
      "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContent: {
    width: "88%",
    maxWidth: 420,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  modalIcone: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  modalClose: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },

  modalTipo: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 4,
  },

  modalTitulo: {
    fontWeight: "bold",
    fontSize: 20,
    color: "#0B1F3A",
    marginBottom: 8,
  },

  modalValor: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 18,
  },

  modalDetalhesBox: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#DCE5F0",
    borderRadius: 16,
    padding: 12,
  },

  detalheLinha: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },

  detalheIcone: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#EBF3FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  detalheTextoArea: {
    flex: 1,
  },

  detalheLabel: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "600",
  },

  detalheValor: {
    color: "#1E293B",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 2,
  },

  btnFechar: {
    backgroundColor: "#1976D2",
    padding: 12,
    alignItems: "center",
    borderRadius: 12,
    marginTop: 20,
  },

  btnFecharTexto: {
    color: "#fff",
    fontWeight: "bold",
  },

  areaBotoesModal: {
    flexDirection: "row",
    justifyContent:
      "space-between",
  },

  btnModal: {
    padding: 12,
    borderRadius: 10,
    width: "47%",
    alignItems: "center",
  },
});
