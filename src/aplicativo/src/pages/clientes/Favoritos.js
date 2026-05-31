import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';

const Favoritos = ({ navigation }) => {
  const [favoritos, setFavoritos] = useState([]);

  const carregarFavoritos = async () => {
    try {
      const stored = await AsyncStorage.getItem('@favoritos');
      const lista = stored ? JSON.parse(stored) : [];
      setFavoritos(lista || []);
    } catch (error) {
      console.error('Erro ao carregar favoritos:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      carregarFavoritos();
    }, [])
  );

  const removerFavorito = async (item) => {
    Alert.alert(
      'Remover Favorito',
      'Deseja remover este prestador da sua lista?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Remover', 
              style: 'destructive',
              onPress: async () => {
                const isServico = item.preco_base !== undefined;
                const novaLista = favoritos.filter(f => 
                  !(String(f.id) === String(item.id) && (isServico ? f.preco_base !== undefined : f.preco_base === undefined))
                );
                setFavoritos(novaLista);
                await AsyncStorage.setItem('@favoritos', JSON.stringify(novaLista));
              },
        },
      ]
    );
  };

  const handlePress = (item) => {
    if (item.preco_base !== undefined) {
      navigation.navigate('SolicitacaoServico', { servico: item });
    } else {
      navigation.navigate('SolicitacaoProduto', { produto: item });
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => handlePress(item)}
      activeOpacity={0.7}
    >
      <View style={styles.cardInfo}>
        <Text style={styles.cardTitle}>{item.nome}</Text>
        <Text style={styles.cardSubtitle}>{item.ramo || item.descricao || 'Serviço/Produto'}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.ratingText}>{item.avaliacao_media || '5.0'}</Text>
        </View>
      </View>
      <TouchableOpacity 
        style={styles.favButton} 
        onPress={() => removerFavorito(item)}
      >
        <Ionicons name="heart" size={28} color="#e53935" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header mostrarVoltar />
      <Titulo title="Favoritos" />
      <FlatList
        data={favoritos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="heart-dislike-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>Sua lista de favoritos está vazia.</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f8',
  },
  listContent: {
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    flexDirection: 'row',
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardInfo: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#093A6B',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
    marginVertical: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 13,
    marginLeft: 4,
    color: '#444',
  },
  favButton: {
    padding: 8,
  },
  description: {
    fontSize: 14,
    color: '#5b6470',
    paddingHorizontal: 20,
    marginBottom: 10,
    textAlign: 'center',
  },
  emptyContainer: {
    marginTop: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#777',
    marginTop: 16,
  },
});

export default Favoritos;
