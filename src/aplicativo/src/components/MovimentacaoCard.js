import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal, Alert } from "react-native";

import { salvarMovimentacao, excluirMovimentacao } from "../pages/prestadores/financeiro/ServicoFinanceiro";

export default function MovimentacaoCard({ item, navigation }) {

  const corTipo = item.tipo === "receber" ? "#4CAF50" : "#E53935";
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={[styles.card, { borderLeftColor: corTipo }]}>

      <Text style={styles.titulo}>
        {item.tipo === "receber" ? "CONTA A RECEBER" : "CONTA A PAGAR"}
      </Text>

      <Text style={styles.tituloItem}>{item.titulo}</Text>
      <Text style={styles.info}>Valor: R$ {item.valor}</Text>
      <Text style={styles.info}>Vencimento: {item.vencimento}</Text>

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
            navigation.goBack();
          }}
        >
          <Text style={[styles.btn, { backgroundColor: "#c8e6c9" }]}>
            {item.status === "Pendente" ? "PAGAR" : "DESFAZER"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setModalVisible(true)}>
          <Text style={[styles.btn, { backgroundColor: "#bbdefb" }]}>
            DETALHES
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            Alert.alert(
              "Excluir",
              "Tem certeza que deseja excluir esta conta?",
              [
                { text: "Cancelar", style: "cancel" },
                {
                  text: "Excluir",
                  style: "destructive",
                  onPress: async () => {
                    await excluirMovimentacao(item.id);
                    navigation.goBack();
                  }
                }
              ]
            );
          }}
        >
          <Text style={[styles.btn, { backgroundColor: "#ffcdd2", color: "#b71c1c" }]}>
            EXCLUIR
          </Text>
        </TouchableOpacity>

      </View>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
      >
        <View style={styles.modalContainer}>

          <View style={styles.modalContent}>

            <Text style={styles.modalTitulo}>{item.titulo}</Text>

            <Text style={styles.modalItem}>Valor: R$ {item.valor}</Text>
            <Text style={styles.modalItem}>Vencimento: {item.vencimento}</Text>
            <Text style={styles.modalItem}>Status: {item.status}</Text>
            <Text style={styles.modalItem}>Categoria: {item.categoria}</Text>

            <TouchableOpacity
              style={styles.btnFechar}
              onPress={() => setModalVisible(false)}
            >
              <Text style={{ color: "#fff" }}>FECHAR</Text>
            </TouchableOpacity>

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
    borderLeftWidth: 6,
    elevation: 2
  },

  titulo: {
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333"
  },

  tituloItem: {
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 5
  },

  info: {
    color: "#555",
    marginBottom: 2
  },

  status: {
    fontWeight: "bold",
    marginTop: 5
  },

  botoes: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    flexWrap: "wrap"
  },

  btn: {
    backgroundColor: "#ddd",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    fontSize: 12,
    marginBottom: 5
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center"
  },

  modalContent: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20
  },

  modalTitulo: {
    fontWeight: "bold",
    fontSize: 16,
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
  }

});