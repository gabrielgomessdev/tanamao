import React from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const ListaEstoque = ({
  dados,
  selecionados,
  onSelecionar,
}) => {
  const renderItem = ({ item }) => {
    const isSelected =
      selecionados.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          onSelecionar(item.id)
        }>
        <View style={styles.row}>
          <Text style={styles.checkbox}>
            {isSelected ? '☑️' : '⬜'}
          </Text>

          <View style={styles.imgBox}>
            {item.imagem ? (
              <Image
                source={{
                  uri: item.imagem,
                }}
                style={styles.imagem}
              />
            ) : (
              <Ionicons
                name="image-outline"
                size={24}
                color="#94A3B8"
              />
            )}
          </View>

          <View style={styles.content}>
            <View style={styles.topoCard}>
              <Text style={styles.nome}>
                {item.nome}
              </Text>

              <View
                style={[
                  styles.badge,
                  item.tipo === 'produto'
                    ? styles.badgeProduto
                    : styles.badgeServico,
                ]}>
                <Text
                  style={styles.badgeText}>
                  {item.tipo}
                </Text>
              </View>
            </View>

            <Text style={styles.codigo}>
              Cód: {item.codigo}
            </Text>

            <Text style={styles.info}>
              Estoque: {item.estoque}
            </Text>

            <Text style={styles.info}>
              R${' '}
              {Number(
                item.valor || 0
              ).toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
              })}
            </Text>

            <Text style={styles.info}>
              Local: {item.local}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={dados}
        renderItem={renderItem}
        keyExtractor={(item) =>
          item.id.toString()
        }
        scrollEnabled={false}
        ListFooterComponent={
          <View style={styles.footer}>
           <Text style={styles.footerText}>
              {' '} 
              {dados
                .reduce((total, item) => {
                  const estoque =
                    Number(item.estoque) || 0;
                  return total + estoque;
                }, 0)
                .toLocaleString('pt-BR')} itens em estoque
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
    paddingBottom: 10,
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
    overflow: 'hidden',
  },

  imagem: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },

  imgText: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
  },

  content: {
    flex: 1,
  },

  topoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  nome: {
    fontSize: 15,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 10,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 30,
  },

  badgeProduto: {
    backgroundColor: '#DBEAFE',
  },

  badgeServico: {
    backgroundColor: '#DCFCE7',
  },

  badgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },

  codigo: {
    color: '#777',
    fontSize: 12,
    marginBottom: 8,
    marginTop: 4,
  },

  info: {
    fontSize: 13,
    marginBottom: 2,
  },

  footer: {
    backgroundColor: '#006fcc',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 2,
  },

  footerText: {
    fontWeight: 'bold',
    color: '#fff',
  },
});