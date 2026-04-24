import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const ListaEstoque = ({ selecionados, onSelecionar }) => {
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
  ];

  const renderItem = ({ item }) => {
    const isSelected = selecionados.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => onSelecionar(item.id)}>
        <View style={styles.row}>
          <Text style={styles.checkbox}>{isSelected ? '☑️' : '⬜'}</Text>

          <View style={styles.imgBox}>
            <Text>img</Text>
          </View>

          <View style={styles.content}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.codigo}>Cód: {item.codigo}</Text>
            <Text style={styles.info}>Estoque: {item.estoque}</Text>
            <Text style={styles.info}>
              R${' '}
              {item.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
            </Text>
            <Text style={styles.info}>Local do estoque: {item.estoqueId}</Text>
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
        ListFooterComponent={
          <View style={styles.footer}>
            {' '}
            <Text style={styles.footerText}>
              {' '}
              {produtos.length} produtos em estoque{' '}
            </Text>{' '}
          </View>
        }
      />
    </View>
  );
};

export default ListaEstoque;

const styles = StyleSheet.create({
  container: {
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
  },

  codigo: {
    color: '#777',
    fontSize: 12,
    marginBottom: 8,
  },

  info: {
    fontSize: 13,
  },

  footer: { 
    backgroundColor: '#e0e0e0', 
    padding: 14, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginTop: 10, 
    marginBottom: 30, 
  }, 

  footerText: { 
    fontWeight: 'bold', 
  },
});
