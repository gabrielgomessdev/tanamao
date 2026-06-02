import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import ServiceCard from '../../components/home/ServiceCard';
import ReturnScreen from '../../components/ui/ReturnScreen';
import { listarServicos } from '../../services/servicosService';

const normalizarTexto = (texto = '') =>
  String(texto)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const estaDisponivel = (item) =>
  item && (
    item?.disponivel_venda === true ||
    item?.disponivel === true ||
    item?.['disponível'] === true
  );

const filtrarMarketplace = (items) =>
  Array.isArray(items)
    ? items.filter(estaDisponivel)
    : [];

const getCategoriaServico = (servico) =>
  servico?.ramo ||
  servico?.categoria ||
  servico?.categoria_nome ||
  servico?.nome_categoria ||
  '';

export default function TodosServicos({ navigation, route }) {
  const [servicos, setServicos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const categoriaSelecionada = route?.params?.categoria || '';
  const origem = route?.params?.origem || '';

  useEffect(() => {
    const carregarServicos = async () => {
      try {
        const lista = await listarServicos();
        const servicosDisponiveis = filtrarMarketplace(lista);
        const servicosFiltrados = categoriaSelecionada
          ? servicosDisponiveis.filter(
              (item) =>
                normalizarTexto(getCategoriaServico(item)) ===
                normalizarTexto(categoriaSelecionada),
            )
          : servicosDisponiveis;

        setServicos(servicosFiltrados);
      } catch (error) {
        console.error('Erro ao carregar todos os serviços:', error);
      } finally {
        setCarregando(false);
      }
    };

    carregarServicos();
  }, [categoriaSelecionada]);

  const titulo = categoriaSelecionada || 'Todos os serviços';
  const subtitulo = categoriaSelecionada
    ? `Serviços disponíveis em ${categoriaSelecionada}.`
    : 'Role para baixo para ver todos os serviços disponíveis.';

  return (
    <ReturnScreen
      onBack={
        origem === 'buscar'
          ? () => navigation.navigate('BuscarClienteHome')
          : undefined
      }
    >
      <View style={styles.container}>
        <Text style={styles.title}>{titulo}</Text>
        <Text style={styles.subtitle}>{subtitulo}</Text>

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
                ramo={item.ramo || item.categoria || 'Serviço'}
                preco_base={item.preco_base}
                orcamento={item.orcamento}
                imagem={item.imagem}
                onPress={() => navigation.navigate('SolicitacaoServico', { servico: item })}
              />
            )}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  {categoriaSelecionada
                    ? `Nenhum serviço disponível em ${categoriaSelecionada}.`
                    : 'Nenhum serviço disponível no momento.'}
                </Text>
              </View>
            }
          />
        )}
      </View>
    </ReturnScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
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
