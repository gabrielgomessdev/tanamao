import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";

import {
  salvarMovimentacao,
  excluirMovimentacao,
} from "../pages/prestadores/financeiro/ServicoFinanceiro";
import {
  isPendente,
  obterStatusFinal,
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
            ? "CONTA A RECEBER"
            : "CONTA A PAGAR"}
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
            {Number(
              item.valor
            ).toLocaleString(
              "pt-BR",
              {
                style: "currency",
                currency: "BRL",
              }
            )}
          </Text>
        </Text>

        <Text style={styles.info}>
          Vencimento:{" "}
          {new Date(
            item.vencimento
          ).toLocaleDateString(
            "pt-BR"
          )}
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
          <Text style={styles.textoBotao}>
            EDITAR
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
          <Text style={styles.textoBotao}>
            {statusPendente
              ? contaReceber
                ? "RECEBIDO"
                : "PAGAR"
              : "DESFAZER"}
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
          <Text style={styles.textoBotao}>
            DETALHES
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
          <Text
            style={
              styles.textoBotaoExcluir
            }
          >
            EXCLUIR
          </Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={modalDetalhes}
        transparent
        animationType="slide"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitulo}>
              {item.titulo}
            </Text>

            <Text style={styles.modalItem}>
              Valor:{" "}
              {Number(
                item.valor
              ).toLocaleString(
                "pt-BR",
                {
                  style: "currency",
                  currency: "BRL",
                }
              )}
            </Text>

            <Text style={styles.modalItem}>
              Vencimento:{" "}
              {new Date(
                item.vencimento
              ).toLocaleDateString(
                "pt-BR"
              )}
            </Text>

            <Text style={styles.modalItem}>
              Status:{" "}
              {statusPendente
                ? "Pendente"
                : statusFinal}
            </Text>

            <Text style={styles.modalItem}>
              Categoria:{" "}
              {item.categoria || "Sem categoria"}
            </Text>

            <TouchableOpacity
              style={styles.btnFechar}
              onPress={() =>
                setModalDetalhes(false)
              }
            >
              <Text
                style={{
                  color: "#fff",
                  fontWeight: "bold",
                }}
              >
                FECHAR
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

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 10,
    marginVertical: 6,
    padding: 14,
    borderRadius: 18,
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
    fontSize: 16,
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
    justifyContent:
      "space-between",
    alignItems: "center",
    marginTop: 4,
  },

  botao: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    minWidth: 70,
    alignItems: "center",
  },

  botaoEditar: {
    backgroundColor: "#E0E0E0",
  },

  botaoPagar: {
    backgroundColor: "#C8E6C9",
  },

  botaoDetalhes: {
    backgroundColor: "#BBDEFB",
  },

  botaoExcluir: {
    backgroundColor: "#FFCDD2",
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
    width: "85%",
    backgroundColor: "#fff",
    padding: 22,
    borderRadius: 18,
  },

  modalTitulo: {
    fontWeight: "bold",
    fontSize: 20,
    color: "#0B1F3A",
    marginBottom: 14,
  },

  modalItem: {
    marginBottom: 8,
    color: "#444",
    fontSize: 15,
  },

  btnFechar: {
    backgroundColor: "#0B1F3A",
    padding: 12,
    alignItems: "center",
    borderRadius: 12,
    marginTop: 20,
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
