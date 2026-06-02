import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import ServiceCard from '../../components/home/ServiceCard';
import { listarProdutos } from '../../services/servicoProdutoService';

const estaDisponivel = (item) =>
  item && (
    item?.disponivel_venda === true ||
    item?.disponivel === true ||
    item?.['disponível'] === true
  );

export default function TodosProdutos({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const carregarProdutos = async () => {
      try {
        const lista = await listarProdutos();
        setProdutos((lista || []).filter(estaDisponivel));
      } catch (error) {
        console.error('Erro ao carregar todos os produtos:', error);
      } finally {
        setCarregando(false);
      }
    };

    carregarProdutos();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todos os produtos</Text>
      <Text style={styles.subtitle}>Role para baixo para ver todos os produtos disponíveis.</Text>

      {carregando ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1976D2" />
        </View>
      ) : (
        <FlatList
          data={produtos}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          renderItem={({ item }) => (
            <ServiceCard
              nome={item.nome}
              ramo={item.descricao ? item.descricao.slice(0, 30) + '...' : 'Produto'}
              preco_base={item.preco}
              orcamento={false}
              imagem={item.imagem}
              isProduto
              onPress={() => navigation.navigate('SolicitacaoProduto', { produto: item })}
            />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Nenhum produto disponível no momento.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 42,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1D1D1D',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#5B6470',
    marginBottom: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingBottom: 40,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  emptyContainer: {
    marginTop: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#5B6470',
    fontFamily: 'Poppins_400Regular',
    textAlign: 'center',
  },
});
