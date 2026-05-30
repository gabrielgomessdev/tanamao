import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import ReturnScreen from '../../components/ui/ReturnScreen';
import ServiceCard from '../../components/home/ServiceCard';
import { listarProdutos, listarServicos } from '../../services/servicoProdutoService';
import { API_URL } from '../../services/api';

export default function VitrinePrestador() {
  const navigation = useNavigation();
  const route = useRoute();
  const { prestadorId, prestadorNome: prestadorNomeParam } = route.params || {};

  const [prestadorNome, setPrestadorNome] = useState(prestadorNomeParam || 'Prestador');
  const [produtos, setProdutos] = useState([]);
  const [servicos, setServicos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const carregarDados = async () => {
      if (!prestadorId) {
        setCarregando(false);
        return;
      }

      try {
        if (!prestadorNomeParam) {
          const response = await fetch(`${API_URL}/usuarios/${prestadorId}`);
          if (response.ok) {
            const usuario = await response.json();
            setPrestadorNome(usuario.nome || usuario.nome_fantasia || 'Prestador');
          }
        }

        const [produtosDados, servicosDados] = await Promise.all([
          listarProdutos(prestadorId),
          listarServicos(prestadorId),
        ]);

        setProdutos(produtosDados || []);
        setServicos(servicosDados || []);
      } catch (error) {
        console.error('Erro ao carregar itens do prestador:', error);
      } finally {
        setCarregando(false);
      }
    };

    carregarDados();
  }, [prestadorId, prestadorNomeParam]);

  const handlePressServico = (servico) => {
    navigation.navigate('SolicitacaoServico', { servico, prestadorNome });
  };

  const handlePressProduto = (produto) => {
    navigation.navigate('SolicitacaoProduto', { produto, prestadorNome });
  };

  return (
    <ReturnScreen>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Responsável</Text>
          <Text style={styles.subtitle} numberOfLines={2}>
            {prestadorNome}
          </Text>
        </View>

        {carregando ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#1976D2" />
          </View>
        ) : (
          <View style={styles.content}>
            <View style={styles.sectionHeaderRow}>
              <View>
                <Text style={styles.sectionTitle}>Itens do prestador</Text>
                <Text style={styles.sectionSubtitle}>
                  Produtos e serviços oferecidos por {prestadorNome}
                </Text>
              </View>
            </View>

            {servicos.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitleSmall}>Serviços</Text>
                <FlatList
                  data={servicos}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => String(item.id)}
                  renderItem={({ item }) => (
                    <ServiceCard
                      nome={item.nome}
                      ramo={item.ramo || item.descricao || 'Serviço'}
                      preco_base={item.preco_base}
                      orcamento={item.orcamento}
                      imagem={item.imagem}
                      onPress={() => handlePressServico(item)}
                    />
                  )}
                  contentContainerStyle={styles.listContent}
                />
              </View>
            )}

            {produtos.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitleSmall}>Produtos</Text>
                <FlatList
                  data={produtos}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => String(item.id)}
                  renderItem={({ item }) => (
                    <ServiceCard
                      nome={item.nome}
                      ramo={item.descricao ? item.descricao.slice(0, 28) + '...' : 'Produto'}
                      preco_base={item.preco}
                      orcamento={false}
                      imagem={item.imagem}
                      onPress={() => handlePressProduto(item)}
                    />
                  )}
                  contentContainerStyle={styles.listContent}
                />
              </View>
            )}

            {servicos.length === 0 && produtos.length === 0 && (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>Este prestador ainda não cadastrou produtos ou serviços.</Text>
              </View>
            )}
          </View>
        )}
      </View>
    </ReturnScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 28,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1D1D1D',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: '#5B6470',
    lineHeight: 22,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  sectionHeaderRow: {
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1D1D1D',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#5B6470',
    lineHeight: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitleSmall: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1D1D1D',
    marginBottom: 12,
  },
  listContent: {
    paddingLeft: 0,
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 48,
  },
  emptyText: {
    fontSize: 14,
    color: '#5B6470',
    textAlign: 'center',
    lineHeight: 20,
  },
});
