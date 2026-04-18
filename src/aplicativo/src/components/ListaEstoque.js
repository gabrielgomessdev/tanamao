import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const ListaEstoque = () => {
  const [selecionados, setSelecionados] = useState([]);

  const produtos = [
    { id: '1', codigo: '00000', nome: 'Exemplo 1', estoque: 301, valor: 0.01 },
    {
      id: '2',
      codigo: 'PET014',
      nome: 'Exemplo 2',
      estoque: 0,
      valor: 1000.47,
    },
    {
      id: '3',
      codigo: '000647',
      nome: 'Exemplo 3',
      estoque: 1001,
      valor: 56.47,
    },
    { id: '4', codigo: '015154', nome: 'Exemplo 4', estoque: 200, valor: 10.0 },
    { id: '5', codigo: '540255', nome: 'Exemplo 5', estoque: 50, valor: 5.9 },
    { id: '6', codigo: 'CATDOG14', nome: 'Exemplo 6', estoque: 10, valor: 99.9 },
    { id: '7', codigo: '872024', nome: 'Exemplo 7', estoque: 5, valor: 579.45 },
    { id: '8', codigo: '42052', nome: 'Exemplo 8', estoque: 0, valor: 199.9 },
    { id: '9', codigo: '97005', nome: 'Exemplo 9', estoque: 68, valor: 79.9 },

  ];

  const toggleSelect = (id) => {
    if (selecionados.includes(id)) {
      setSelecionados(selecionados.filter((item) => item !== id));
    } else {
      setSelecionados([...selecionados, id]);
    }
  };

  const renderItem = ({ item }) => {
    const isSelected = selecionados.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => toggleSelect(item.id)}>
        <View style={styles.row}>
          <Text style={styles.checkbox}>{isSelected ? '☑️' : '⬜'}</Text>{' '}{/*mudar o icon*/}
          <View style={styles.imgBox}>
            <Text>img aqui</Text>
          </View>
          <View style={styles.content}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.codigo}>Cód: {item.codigo}</Text>
            <Text style={styles.info}>Estoque: {item.estoque}</Text>
            <Text style={styles.info}>
              Valor unitário: R$ {item.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.topo}>
        {selecionados.length} selecionados de {produtos.length}
      </Text>

      <FlatList
        data={produtos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={true}
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              {produtos.length} produtos em estoque
            </Text>
          </View>
        }
      />
    </View>
  );
};

export default ListaEstoque;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 15,
    paddingBottom: 90,
  },

  topo: {
    fontSize: 14,
    marginBottom: 10,
    color: '#555',
  },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    marginRight: 15,
    fontSize: 15,
  },

  imgBox: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  nome: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
  },

  codigo: {
    color: '#777',
    fontSize: 12,
    marginBottom: 12,
  },

  info: {
    color: '#444',
    fontSize: 13,
  },

  footer: {
    backgroundColor: '#e0e0e0',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },

  footerText: {
    fontWeight: 'bold',
  },
});