import React, { useEffect, useState, useCallback } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {
  BriefcaseBusiness,
  ChevronRight,
  CircleEllipsis,
  Flower2,
  Hammer,
  Hand,
  KeyRound,
  PackagePlus,
  PaintRoller,
  Palette,
  PencilRuler,
  Scissors,
  Search,
  Sparkles,
  Wrench,
  Zap,
} from 'lucide-react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { TinyCategory } from '../../components/home/Category';
import HomeHeader from '../../components/home/HomeHeader';
import ServiceCard from '../../components/home/ServiceCard';
import { buscarDadosCliente, listarServicos, listarServicosRecomendados } from '../../services/servicosService';
import { listarProdutos } from '../../services/servicoProdutoService';

const CATEGORY_ICON_MAP = {
  Eletricista: Zap,
  Encanador: Wrench,
  Pintor: PaintRoller,
  Diarista: Sparkles,
  Manicure: Hand,
  Cabeleireiro: Scissors,
  Designer: Palette,
  'Designer gráfico': Palette,
  Pedreiro: Hammer,
  Outros: CircleEllipsis,
  Jardineiro: Flower2,
  Marceneiro: PencilRuler,
  Chaveiro: KeyRound,
  'Montador de móveis': PackagePlus,
  'Assistência técnica': BriefcaseBusiness,
  'Assistencia tecnica': BriefcaseBusiness,
};

const renderCategoryIcon = (nomeCategoria) => {
  const IconComponent = CATEGORY_ICON_MAP[nomeCategoria] || BriefcaseBusiness;
  return <IconComponent size={24} color="#1F232E" strokeWidth={1.8} />;
};
const Home = ({ navigation }) => {
  const [usuario, setUsuario] = useState(null);
  const [dadosCliente, setDadosCliente] = useState(null);
  const [servicosRecomendados, setServicosRecomendados] = useState([]);
  const [todosServicos, setTodosServicos] = useState([]);
  const [todosProdutos, setTodosProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [favoritosIds, setFavoritosIds] = useState([]);
  const [textoBusca, setTextoBusca] = useState('');

  const carregarFavoritos = async () => {
    try {
      const favsStored = await AsyncStorage.getItem('@favoritos');
      if (favsStored) {
        const favs = JSON.parse(favsStored);
        setFavoritosIds(favs.map(f => 
          f.preco_base !== undefined ? `servico_${f.id}` : `produto_${f.id}`
        ));
      } else {
        setFavoritosIds([]);
      }
    } catch (error) {
      console.error('Erro ao carregar favoritos:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      carregarFavoritos();
    }, [])
  );

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const storage = await AsyncStorage.getItem('@usuario');
        if (!storage) return;

        const usuarioLogado = JSON.parse(storage);
        setUsuario(usuarioLogado);

        const cliente = await buscarDadosCliente(usuarioLogado.id);
        setDadosCliente(cliente);

        const interesses = cliente?.servicos_interesse ?? [];
        const [recomendados, todos, produtos] = await Promise.all([
          listarServicosRecomendados(interesses),
          listarServicos(),
          listarProdutos(),
        ]);

        setServicosRecomendados(recomendados || []);
        setTodosServicos(todos || []);
        setTodosProdutos(produtos || []);
      } catch (error) {
        console.error('Erro ao carregar home:', error);
      } finally {
        setCarregando(false);
      }
    };

    carregarDados();
  }, []);

  const toggleFavorite = async (item) => {
    try {
      const stored = await AsyncStorage.getItem('@favoritos');
      let lista = stored ? JSON.parse(stored) : [];
      const isServico = item.preco_base !== undefined;
      const isFav = lista.some(f => 
        String(f.id) === String(item.id) && 
        (isServico ? f.preco_base !== undefined : f.preco_base === undefined)
      );

      if (isFav) {
        lista = lista.filter(f => 
          !(String(f.id) === String(item.id) && (isServico ? f.preco_base !== undefined : f.preco_base === undefined))
        );
      } else {
        lista.push(item);
      }

      await AsyncStorage.setItem('@favoritos', JSON.stringify(lista));
      setFavoritosIds(lista.map(f => f.preco_base !== undefined ? `servico_${f.id}` : `produto_${f.id}`));
    } catch (e) {
      console.error('Erro ao salvar favorito:', e);
    }
  };

  const normalizar = (texto) =>
    texto?.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') ?? '';

  const busca = normalizar(textoBusca);

  const filtrarPorBusca = (items) => {
    if (!busca) return items;
    return items.filter(item =>
      normalizar(item.nome).includes(busca) ||
      normalizar(item.ramo).includes(busca) ||
      normalizar(item.descricao).includes(busca)
    );
  };

  const servicosRecomendadosFiltrados = filtrarPorBusca(servicosRecomendados);
  const todosServicosFiltrados = filtrarPorBusca(todosServicos);
  const todosProdutosFiltrados = filtrarPorBusca(todosProdutos);

  const primeiroNome = usuario?.nome?.split(' ')[0] ?? '';
  const interesses = dadosCliente?.servicos_interesse ?? [];
  const cidade = dadosCliente?.cidade ?? '';

  if (carregando) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976D2" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <HomeHeader />

        <Text style={styles.title}>
          Boas-vindas{primeiroNome ? `, ${primeiroNome}` : ''}!
        </Text>

        <View style={styles.searchBox}>
          <Search size={20} color="#1F232E" />
          <TextInput
            placeholder="O que você precisa?"
            placeholderTextColor="#707070"
            style={styles.searchInput}
            value={textoBusca}
            onChangeText={setTextoBusca}
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.92}
          style={styles.accessCard}
          onPress={() => navigation.navigate('SolicitacoesFeitas')}
        >
          <View style={styles.accessTextBlock}>
            <Text style={styles.accessTitle}>Acessar</Text>
            <Text style={styles.accessSubtitle}>Acompanhe suas solicitações</Text>
          </View>
          <View style={styles.accessArrowCircle}>
            <ChevronRight size={30} color="#FFFFFF" strokeWidth={2.5} />
          </View>
        </TouchableOpacity>

        {interesses.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Seus interesses</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesRow}
            >
              {interesses.map((interesse, index) => (
                <TinyCategory
                  key={index}
                  icon={renderCategoryIcon(interesse)}
                  title={interesse}
                />
              ))}
            </ScrollView>
          </View>
        )}

        {servicosRecomendadosFiltrados.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recomendados para você</Text>
            </View>
            {cidade ? (
              <Text style={styles.cidade}>Veja o que está sendo ofertado em {cidade}</Text>
            ) : null}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardsRow}
            >
              {servicosRecomendadosFiltrados.map((servico) => (
                <ServiceCard
                  key={servico.id}
                  nome={servico.nome}
                  ramo={servico.ramo}
                  preco_base={servico.preco_base}
                  orcamento={servico.orcamento}
                  imagem={servico.imagem}
                  isFavorite={favoritosIds.includes(`servico_${servico.id}`)}
                  onFavorite={() => toggleFavorite(servico)}
                  onPress={() => navigation.navigate('SolicitacaoServico', { servico })}
                />
              ))}
            </ScrollView>
          </View>
        )}

        {todosServicosFiltrados.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Todos os serviços</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('TodosServicos')}
                activeOpacity={0.8}
              >
                <Text style={styles.verMaisText}>Ver mais</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardsRow}
            >
              {todosServicosFiltrados.map((servico) => (
                <ServiceCard
                  key={servico.id}
                  nome={servico.nome}
                  ramo={servico.ramo}
                  preco_base={servico.preco_base}
                  orcamento={servico.orcamento}
                  imagem={servico.imagem}
                  isFavorite={favoritosIds.includes(`servico_${servico.id}`)}
                  onFavorite={() => toggleFavorite(servico)}
                  onPress={() => navigation.navigate('SolicitacaoServico', { servico })}
                />
              ))}
            </ScrollView>
          </View>
        )}

        {todosProdutosFiltrados.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Todos os produtos</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('TodosProdutos')}
                activeOpacity={0.8}
              >
                <Text style={styles.verMaisText}>Ver mais</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardsRow}
            >
              {todosProdutosFiltrados.map((produto) => (
                <ServiceCard
                  key={produto.id}
                  nome={produto.nome}
                  ramo={produto.descricao ? produto.descricao.slice(0, 30) + '...' : 'Produto'}
                  preco_base={produto.preco}
                  orcamento={produto.orcamento === true}
                  imagem={produto.imagem}
                  isFavorite={favoritosIds.includes(`produto_${produto.id}`)}
                  onFavorite={() => toggleFavorite(produto)}
                  onPress={() => navigation.navigate('SolicitacaoProduto', { produto })}
                  isProduto
                />
              ))}
            </ScrollView>
          </View>
        )}

        {todosServicosFiltrados.length === 0 && todosProdutosFiltrados.length === 0 && !carregando && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {textoBusca
                ? `Nenhum resultado encontrado para "${textoBusca}".`
                : 'Nenhum serviço ou produto disponível no momento.'}
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 32,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1D1D1D',
    marginTop: 8,
  },
  cidade: {
    fontSize: 13,
    color: '#5B6470',
    fontFamily: 'Poppins_400Regular',
    marginTop: 0,
    marginBottom: 8,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 13,
    backgroundColor: '#EAEAEA',
    borderRadius: 8,
    marginTop: 8,
    marginBottom: 24,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: '#1F232E',
    fontFamily: 'Poppins_400Regular',
    fontSize: 14,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1D1D1D',
  },
  categoriesRow: {
    gap: 8,
    paddingBottom: 4,
  },
  cardsRow: {
    paddingBottom: 4,
  },
  verMaisText: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1976D2',
  },
  accessCard: {
    backgroundColor: '#19B4AE',
    borderRadius: 20,
    minHeight: 106,
    paddingHorizontal: 27,
    paddingVertical: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  accessTextBlock: {
    flex: 1,
    paddingRight: 18,
  },
  accessTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
  accessSubtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 24,
    fontFamily: 'Poppins_400Regular',
  },
  accessArrowCircle: {
    width: 55,
    height: 55,
    borderRadius: 38,
    backgroundColor: '#109992',
    alignItems: 'center',
    justifyContent: 'center',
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

export default Home;