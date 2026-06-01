import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, Alert, Image } from 'react-native';
import React, { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ReturnScreen from '../../components/ui/ReturnScreen';
import { listarProdutos } from '../../services/servicoProdutoService';

interface Produto {
  id: number | string;
  nome: string;
  categoria?: string;
  preco?: number;
  estoque?: number;
  quantidade?: number;
  imagem?: string | null;
}


export default function SelecionarProduto() {
  const navigation = useNavigation<any>();
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [prestadorId, setPrestadorId] = useState<number | null>(null);

  useEffect(() => {
    const loadUsuario = async () => {
      const usuarioStorage = await AsyncStorage.getItem('@usuario');
      if (!usuarioStorage) {
        setCarregando(false);
        return;
      }

      const usuario = JSON.parse(usuarioStorage);
      const id = usuario?.id ? parseInt(usuario.id, 10) : null;
      setPrestadorId(id);
      await carregarProdutos(id);
    };

    loadUsuario();
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (prestadorId) {
        carregarProdutos(prestadorId);
      }
    }, [prestadorId])
  );

  const carregarProdutos = async (idPrestador: number | null = null) => {
    try {
      setCarregando(true);
      if (!idPrestador) {
        setProdutos([]);
        return;
      }
      const dados = await listarProdutos(idPrestador);
      setProdutos(dados || []);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os produtos.');
      console.error(error);
    } finally {
      setCarregando(false);
    }
  };

  const handleSelecionarProduto = (produto: any) => {
    navigation.navigate('EditarProduto', { produto });
  };

  return (
    <ReturnScreen onBack={() => navigation.goBack()}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Selecione um{'\n'}Produto</Text>
          <Text style={styles.subtitle}>
            Escolha qual produto deseja editar.
          </Text>
        </View>

        {carregando ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#1976D2" />
          </View>
        ) : produtos.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="cube-outline" size={48} color="#D1D5DB" />
            <Text style={styles.emptyTitle}>Nenhum produto encontrado</Text>
            <Text style={styles.emptyDescription}>
              Você ainda não cadastrou nenhum produto. Comece criando um novo produto.
            </Text>
            <TouchableOpacity
              style={styles.createButton}
              onPress={() => navigation.navigate('CadastroProduto')}
            >
              <Ionicons name="add-outline" size={20} color="#FFFFFF" />
              <Text style={styles.createButtonText}>Cadastrar Produto</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={produtos}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.produtoCard}
                onPress={() => handleSelecionarProduto(item)}
                activeOpacity={0.7}
              >
                <View style={styles.produtoContent}>
                  <View style={styles.produtoIconContainer}>
                    {item.imagem ? (
                      <Image source={{ uri: item.imagem }} style={styles.produtoImage} />
                    ) : (
                      <Ionicons name="cube-outline" size={24} color="#1976D2" />
                    )}
                  </View>
                  <View style={styles.produtoInfo}>
                    <Text style={styles.produtoNome}>{item.nome}</Text>
                    <Text style={styles.produtoCategoria}>{item.categoria || 'Sem categoria'}</Text>
                    <View style={styles.produtoFooter}>
                      {item.preco && (
                        <Text style={styles.produtoPreco}>
                          R$ {item.preco.toLocaleString('pt-BR')}
                        </Text>
                      )}
                      <Text style={styles.produtoEstoque}>
                        Estoque: {item.estoque || item.quantidade || 0}
                      </Text>
                    </View>
                  </View>
                </View>
                <Ionicons name="chevron-forward-outline" size={20} color="#9CA3AF" />
              </TouchableOpacity>
            )}
            scrollEnabled={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </ReturnScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingTop: 28,
  },
  header: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginBottom: 8,
    fontFamily: 'Poppins_700Bold',
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 14,
    color: '#1D1D1D',
    opacity: 0.7,
    fontFamily: 'Poppins_400Regular',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginTop: 16,
    marginBottom: 8,
    fontFamily: 'Poppins_700Bold',
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 14,
    color: '#5B6470',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 24,
    fontFamily: 'Poppins_400Regular',
  },
  createButton: {
    flexDirection: 'row',
    backgroundColor: '#1976D2',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    alignItems: 'center',
    gap: 8,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
    fontFamily: 'Poppins_700Bold',
  },
  listContent: {
    paddingHorizontal: 20,
    gap: 12,
  },
  produtoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    gap: 12,
  },
  produtoContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  produtoIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#EBF3FF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  produtoImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  produtoInfo: {
    flex: 1,
  },
  produtoNome: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginBottom: 2,
    fontFamily: 'Poppins_700Bold',
  },
  produtoCategoria: {
    fontSize: 12,
    color: '#5B6470',
    fontFamily: 'Poppins_400Regular',
    marginBottom: 6,
  },
  produtoFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  produtoPreco: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#10B981',
    fontFamily: 'Poppins_700Bold',
  },
  produtoEstoque: {
    fontSize: 12,
    color: '#5B6470',
    fontFamily: 'Poppins_400Regular',
  },
});
