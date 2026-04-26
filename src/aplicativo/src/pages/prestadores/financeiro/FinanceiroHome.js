import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { buscarMovimentacoes } from "./ServicoFinanceiro";
import MovimentacaoCard from "../../../components/MovimentacaoCard";
import { View, FlatList, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function FinanceiroHome({ navigation }) {

  const [movimentacoes, setMovimentacoes] = useState([]);

  async function carregarDados() {
    const dados = await buscarMovimentacoes();
    setMovimentacoes(dados);
  }

  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  function removerMovimentacaoLocal(id) {
    setMovimentacoes(prev =>
      prev.filter(item => String(item.id) !== String(id))
    );
  }

  function atualizarMovimentacaoLocal(movAtualizada) {
    setMovimentacoes(prev =>
      prev.map(item =>
        String(item.id) === String(movAtualizada.id)
          ? movAtualizada
          : item
      )
    );
  }

  function formatarMoeda(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  function calcularTotais() {
    let totalReceber = 0;
    let totalPagar = 0;

    movimentacoes.forEach((item) => {
      const valor = Number(item.valor) || 0;

      if (item.tipo === "receber") totalReceber += valor;
      if (item.tipo === "pagar") totalPagar += valor;
    });

    return {
      receber: totalReceber,
      pagar: totalPagar,
      saldo: totalReceber - totalPagar,
    };
  }

  const totais = calcularTotais();

  return (
    <View style={styles.container}>

      <View style={styles.resumoContainer}>
        <View style={styles.cardReceber}>
          <Text style={styles.valor}>{formatarMoeda(totais.receber)}</Text>
          <Text style={styles.label}>A RECEBER</Text>
        </View>

        <View style={styles.cardPagar}>
          <Text style={styles.valor}>{formatarMoeda(totais.pagar)}</Text>
          <Text style={styles.label}>A PAGAR</Text>
        </View>
      </View>

      <View style={styles.saldoContainer}>
        <Text style={styles.saldoLabel}>SALDO DO MÊS</Text>
        <Text style={[
          styles.saldoValor,
          { color: totais.saldo >= 0 ? "#2e7d32" : "#c62828" }
        ]}>
          {formatarMoeda(totais.saldo)}
        </Text>
      </View>

      <FlatList
        data={movimentacoes}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ paddingBottom: 100 }}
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f2f5" },

  resumoContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10
  },

  cardReceber: {
    backgroundColor: "#e8f5e9",
    padding: 15,
    borderRadius: 10,
    width: "42%",
    alignItems: "center"
  },

  cardPagar: {
    backgroundColor: "#ffebee",
    padding: 15,
    borderRadius: 10,
    width: "42%",
    alignItems: "center"
  },

  valor: { fontWeight: "bold", fontSize: 16 },

  label: { fontSize: 12, color: "#555", marginTop: 5 },

  saldoContainer: {
    alignItems: "center",
    marginHorizontal: 15,
    marginBottom: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#ddd"
  },

  saldoLabel: { fontSize: 11, color: "#777" },

  saldoValor: { fontSize: 18, fontWeight: "bold", marginTop: 2 },

  botaoAdd: {
    position: "absolute",
    bottom: 25,
    right: 25,
    backgroundColor: "#333",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center"
  },

  textoAdd: { color: "#fff", fontSize: 28, fontWeight: "bold" }
});