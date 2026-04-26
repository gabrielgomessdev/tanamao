import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native";
import { salvarMovimentacao, excluirMovimentacao } from "../pages/prestadores/financeiro/ServicoFinanceiro";

export default function MovimentacaoCard({ item, navigation, onRemover, onAtualizar }) {

  const corTipo = item.tipo === "receber" ? "#4CAF50" : "#E53935";

  const [modalExcluir, setModalExcluir] = useState(false);
  const [modalDetalhes, setModalDetalhes] = useState(false);

  return (
    <View style={[styles.card, { borderLeftColor: corTipo }]}>

      <Text style={styles.titulo}>
        {item.tipo === "receber" ? "CONTA A RECEBER" : "CONTA A PAGAR"}
      </Text>

      <Text style={styles.tituloItem}>{item.titulo}</Text>
      <Text style={styles.info}>Valor: R$ {item.valor}</Text>
      <Text>
        Vencimento: {new Date(item.vencimento).toLocaleDateString('pt-BR')}
      </Text>

      <Text style={[
        styles.status,
        { color: item.status === "Pago" ? "#2e7d32" : "#c62828" }
      ]}>
        {item.status}
      </Text>

      <View style={styles.botoes}>

        <TouchableOpacity
          onPress={() => navigation.navigate("NovaMovimentacao", { movimentacao: item })}
        >
          <Text style={styles.btn}>EDITAR</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={async () => {
            const atualizado = {
              ...item,
              status: item.status === "Pendente" ? "Pago" : "Pendente"
            };

            await salvarMovimentacao(atualizado);
            onAtualizar(atualizado);
          }}
        >
          <Text style={[styles.btn, { backgroundColor: "#c8e6c9" }]}>
            {item.status === "Pendente" ? "PAGAR" : "DESFAZER"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setModalDetalhes(true)}>
          <Text style={[styles.btn, { backgroundColor: "#bbdefb" }]}>
            DETALHES
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setModalExcluir(true)}>
          <Text style={[styles.btn, { backgroundColor: "#ffcdd2", color: "#b71c1c" }]}>
            EXCLUIR
          </Text>
        </TouchableOpacity>

      </View>

      <Modal visible={modalDetalhes} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>

            <Text style={styles.modalTitulo}>{item.titulo}</Text>

            <Text style={styles.modalItem}>Valor: R$ {item.valor}</Text>
            <Text>
              Vencimento: {new Date(item.vencimento).toLocaleDateString('pt-BR')}
            </Text>
            <Text style={styles.modalItem}>Status: {item.status}</Text>
            <Text style={styles.modalItem}>Categoria: {item.categoria}</Text>

            <TouchableOpacity
              style={styles.btnFechar}
              onPress={() => setModalDetalhes(false)}
            >
              <Text style={{ color: "#fff" }}>FECHAR</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>

      <Modal visible={modalExcluir} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>

            <Text style={styles.modalTitulo}>Excluir conta</Text>

            <Text style={{ marginBottom: 15 }}>
              Tem certeza que deseja excluir?
            </Text>

            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>

              <TouchableOpacity
                style={[styles.btnModal, { backgroundColor: "#ccc" }]}
                onPress={() => setModalExcluir(false)}
              >
                <Text>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.btnModal, { backgroundColor: "#e53935" }]}
                onPress={async () => {
                  await excluirMovimentacao(item.id);
                  onRemover(item.id);
                  setModalExcluir(false);
                }}
              >
                <Text style={{ color: "#fff" }}>Excluir</Text>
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
    backgroundColor: "#f5f5f5",
    marginHorizontal: 10,
    marginVertical: 8,
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 6
  },

  titulo: {
    fontWeight: "bold",
    marginBottom: 5
  },

  tituloItem: {
    fontWeight: "bold",
    fontSize: 15
  },

  info: {
    color: "#555"
  },

  status: {
    fontWeight: "bold",
    marginTop: 5
  },

  botoes: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10
  },

  btn: {
    backgroundColor: "#ddd",
    padding: 6,
    borderRadius: 8,
    fontSize: 12
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center"
  },

  modalContent: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10
  },

  modalTitulo: {
    fontWeight: "bold",
    marginBottom: 10
  },

  modalItem: {
    marginBottom: 5,
    color: "#444"
  },

  btnFechar: {
    backgroundColor: "#333",
    padding: 10,
    alignItems: "center",
    borderRadius: 8,
    marginTop: 15
  },

  btnModal: {
    padding: 10,
    borderRadius: 8,
    width: "45%",
    alignItems: "center"
  }

});