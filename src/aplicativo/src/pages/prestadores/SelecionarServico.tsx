import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, Alert, Image } from 'react-native';
import React, { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ReturnScreen from '../../components/ui/ReturnScreen';
import { listarServicos } from '../../services/servicoProdutoService';

interface Servico {
  id: number;
  nome: string;
  ramo: string;
  descricao?: string;
  preco_base?: number;
  orcamento?: boolean;
  duracao_atendimento?: number;
  modalidade_presencial?: boolean;
  modalidade_online?: boolean;
  modalidade_domiciliar?: boolean;
  disponivel_venda?: boolean;
  imagem?: string | null;
}

export default function SelecionarServico() {
  const navigation = useNavigation<any>();
  const [servicos, setServicos] = useState<Servico[]>([]);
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
      await carregarServicos(id);
    };

    loadUsuario();
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (prestadorId) {
        carregarServicos(prestadorId);
      }
    }, [prestadorId])
  );

  const carregarServicos = async (idPrestador: number | null = null) => {
    try {
      setCarregando(true);
      if (!idPrestador) {
        setServicos([]);
        return;
      }
      const dados = await listarServicos(idPrestador);
      setServicos(dados || []);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os serviços.');
      console.error(error);
    } finally {
      setCarregando(false);
    }
  };

  const handleSelecionarServico = (servico: any) => {
    navigation.navigate('EditarServico', { servico });
  };

  return (
    <ReturnScreen onBack={() => navigation.goBack()}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Selecione um{'\n'}Serviço</Text>
          <Text style={styles.subtitle}>
            Escolha qual serviço deseja editar.
          </Text>
        </View>

        {carregando ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator size="large" color="#1976D2" />
          </View>
        ) : servicos.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="construct-outline" size={48} color="#D1D5DB" />
            <Text style={styles.emptyTitle}>Nenhum serviço encontrado</Text>
            <Text style={styles.emptyDescription}>
              Você ainda não cadastrou nenhum serviço. Comece criando um novo serviço.
            </Text>
            <TouchableOpacity
              style={styles.createButton}
              onPress={() => navigation.navigate('CadastroServico')}
            >
              <Ionicons name="add-outline" size={20} color="#FFFFFF" />
              <Text style={styles.createButtonText}>Cadastrar Serviço</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={servicos}
            keyExtractor={(item) => String(item.id)}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.servicoCard}
                onPress={() => handleSelecionarServico(item)}
                activeOpacity={0.7}
              >
                <View style={styles.servicoContent}>
                  <View style={styles.servicoIconContainer}>
                    {item.imagem ? (
                      <Image source={{ uri: item.imagem }} style={styles.servicoImage} />
                    ) : (
                      <Ionicons name="construct-outline" size={24} color="#1976D2" />
                    )}
                  </View>
                  <View style={styles.servicoInfo}>
                    <Text style={styles.servicoNome}>{item.nome}</Text>
                    <Text style={styles.servicoCategoria}>{item.ramo || 'Sem categoria'}</Text>
                    {item.preco_base && (
                      <Text style={styles.servicoPreco}>
                        R$ {item.preco_base.toLocaleString('pt-BR')}
                      </Text>
                    )}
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
  servicoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    gap: 12,
  },
  servicoContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  servicoIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#EBF3FF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  servicoImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  servicoInfo: {
    flex: 1,
  },
  servicoNome: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginBottom: 2,
    fontFamily: 'Poppins_700Bold',
  },
  servicoCategoria: {
    fontSize: 12,
    color: '#5B6470',
    fontFamily: 'Poppins_400Regular',
    marginBottom: 4,
  },
  servicoPreco: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#10B981',
    fontFamily: 'Poppins_700Bold',
  },
});
