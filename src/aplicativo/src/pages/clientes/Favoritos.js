import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Heart, HeartOff } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

import HomeHeader from '../../components/home/HomeHeader';
import ServiceCard from '../../components/home/ServiceCard';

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

  const renderItem = ({ item }) => {
    const isServico = item.preco_base !== undefined;
    
    return (
      <ServiceCard
        nome={item.nome}
        ramo={item.ramo || item.categoria || (item.descricao ? `${item.descricao.slice(0, 20)}...` : 'Item')}
        preco_base={isServico ? item.preco_base : item.preco}
        orcamento={item.orcamento}
        imagem={item.imagem}
        isFavorite={true}
        onFavorite={() => removerFavorito(item)}
        onPress={() => handlePress(item)}
        isProduto={!isServico}
      />
    );
  };

  return (
    <View style={styles.container}>
      <HomeHeader />
      <Text style={styles.title}>Favoritos</Text>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <HeartOff size={64} color="#D1D5DB" strokeWidth={1.5} />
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
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 42,
  },
  listContent: {
    paddingVertical: 24,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1D1D1D',
    marginTop: 8,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  emptyContainer: {
    marginTop: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#5B6470',
    fontFamily: 'Poppins_400Regular',
    marginTop: 16,
    textAlign: 'center',
  },
});

export default Favoritos;
