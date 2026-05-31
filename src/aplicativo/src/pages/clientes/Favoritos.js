import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Heart, HeartOff } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

import HomeHeader from '../../components/home/HomeHeader';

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
    const valor = item.preco_base ?? item.preco;
    const precoExibicao = item.orcamento 
      ? 'Sob orçamento' 
      : valor != null 
        ? `R$ ${parseFloat(valor).toFixed(2).replace('.', ',')}` 
        : '-';

    return (
      <TouchableOpacity 
        style={styles.card} 
        onPress={() => handlePress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.imageContainer}>
          {item.imagem ? (
            <Image source={{ uri: item.imagem }} style={styles.cardImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Ionicons name="construct-outline" size={24} color="#9CA3AF" />
            </View>
          )}
        </View>
        <View style={styles.cardInfo}>
          <Text style={styles.cardTitle}>{item.nome}</Text>
          <Text style={styles.cardSubtitle}>{item.ramo || item.descricao || 'Serviço/Produto'}</Text>
          <Text style={styles.cardPrice}>{precoExibicao}</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color="#FFD700" />
            <Text style={styles.ratingText}>{item.avaliacao_media || '5.0'}</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.favButton} 
          onPress={() => removerFavorito(item)}
        >
          <Heart size={24} color="#e53935" fill="#e53935" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <HomeHeader />
      <Text style={styles.title}>Favoritos</Text>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => String(item.id)}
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    flexDirection: 'row',
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  imageContainer: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F4F6F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1D1D1D',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#5B6470',
    fontFamily: 'Poppins_400Regular',
  },
  cardPrice: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1976D2',
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  ratingText: {
    fontSize: 13,
    marginLeft: 4,
    color: '#1D1D1D',
    fontFamily: 'Poppins_400Regular',
  },
  favButton: {
    padding: 4,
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
