import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const ListaEstoque = ({ dados, selecionados, onSelecionar }) => {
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
              {item.valor.toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
              })}
            </Text>
            <Text style={styles.info}>
              Local: {item.local || 'Não informado'}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.topo}>
        {selecionados.length} selecionados de {dados.length}
      </Text>

      <FlatList
        data={dados}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        ListFooterComponent={
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              {dados.length} produtos em estoque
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
    backgroundColor: '#006fcc',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },

  footerText: {
    fontWeight: 'bold',
    color: '#fff'
  },
});
