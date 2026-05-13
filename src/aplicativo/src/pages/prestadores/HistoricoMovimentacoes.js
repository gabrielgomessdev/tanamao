import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

import Header from '../../components/Header';
import Titulo from '../../components/Titulo';
import PesquisaFiltro from '../../components/PesquisaFiltro';

const HistoricoMovimentacoes = () => {
  const [filtro, setFiltro] = useState({ busca: '', ordenacao: null });

  const movimentacoes = [
    {
      id: '1',
      tipo: 'Entrada',
      produto: 'Exemplo 1',
      quantidade: 10,
      data: '10/04/2026',
      local: 'Online',
      obs: ''
    },
    {
      id: '2',
      tipo: 'Saída',
      produto: 'Exemplo 2',
      quantidade: 5,
      data: '09/04/2026',
      local: 'Não definido',
      obs: 'Correção de estoque'
    },
    {
      id: '3',
      tipo: 'Entrada',
      produto: 'Exemplo 3',
      quantidade: 20,
      data: '08/04/2026',
      local: 'Loja - Centro',
      obs: ''
    },
  ];

  const aplicarFiltro = () => {
    let lista = [...movimentacoes];

    if (filtro.busca) {
      lista = lista.filter((item) =>
        item.produto.toLowerCase().includes(filtro.busca.toLowerCase())
      );
    }

    if (filtro.tipo) {
      lista = lista.filter((item) => item.tipo === filtro.tipo);
    }

    if (filtro.data) {
      const dataFiltro = filtro.data.toLocaleDateString('pt-BR');

      lista = lista.filter((item) => item.data === dataFiltro);
    }

    if (filtro.ordenacao === 'az') {
      lista.sort((a, b) => a.produto.localeCompare(b.produto));
    }

    if (filtro.ordenacao === 'local') {
      lista.sort((a, b) => a.local.localeCompare(b.local));
    }

    return lista;
  };

  const renderItem = ({ item }) => {
    const corTipo = item.tipo === 'Entrada' ? '#2e7d32' : '#c62828';

    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={[styles.tipo, { color: corTipo }]}>{item.tipo}</Text>
          <Text style={styles.data}>{item.data}</Text>
        </View>

        <Text style={styles.nome}>{item.produto}</Text>

        <Text style={styles.info}>Quantidade: {item.quantidade}</Text>

        <Text style={styles.info}>Local: {item.local}</Text>

        <Text style={styles.info}>Observação: {item.obs}</Text>
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <Header mostrarVoltar />
      <Titulo title="Histórico de movimentações" />

      <Text style={styles.subtitle}>
          Histórico de entradas e saídas do estoque:
        </Text>

      <PesquisaFiltro onFiltrar={setFiltro} />

      <FlatList
        data={aplicarFiltro()}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhuma movimentação encontrada</Text>
        }
      />
    </View>
  );
};

export default HistoricoMovimentacoes;

const styles = StyleSheet.create({
  container: {
    padding: 15,
    paddingBottom: 40,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },

  tipo: {
    fontWeight: 'bold',
    fontSize: 14,
  },

  data: {
    fontSize: 12,
    color: '#777',
  },

  nome: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  info: {
    fontSize: 13,
    color: '#444',
  },

  vazio: {
    textAlign: 'center',
    marginTop: 30,
    color: '#777',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    paddingVertical: 15,
  },
});
