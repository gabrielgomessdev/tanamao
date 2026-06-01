import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import ServiceCard from '../../components/home/ServiceCard';
import { listarServicos } from '../../services/servicosService';

export default function TodosServicos({ navigation }) {
  const [servicos, setServicos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const carregarServicos = async () => {
      try {
        const lista = await listarServicos();
        setServicos((lista || []).filter(item => item?.disponivel_venda === true));
      } catch (error) {
        console.error('Erro ao carregar todos os serviços:', error);
      } finally {
        setCarregando(false);
      }
    };

    carregarServicos();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todos os serviços</Text>
      <Text style={styles.subtitle}>Role para baixo para ver todos os serviços disponíveis.</Text>

      {carregando ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1976D2" />
        </View>
      ) : (
        <FlatList
          data={servicos}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          renderItem={({ item }) => (
            <ServiceCard
              nome={item.nome}
              ramo={item.ramo}
              preco_base={item.preco_base}
              orcamento={item.orcamento}
              imagem={item.imagem}
              onPress={() => navigation.navigate('SolicitacaoServico', { servico: item })}
            />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Nenhum serviço disponível no momento.</Text>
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
