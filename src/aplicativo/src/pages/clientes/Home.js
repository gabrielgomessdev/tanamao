import React, { useCallback, useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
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
import { listarCategorias } from '../../services/categoriasService';
import { buscarDadosCliente, listarServicos } from '../../services/servicosService';
import { listarProdutos } from '../../services/servicoProdutoService';

const RECOMMENDATION_FALLBACK = [
  'Eletricista',
  'Encanador',
  'Pintor',
  'Diarista',
  'Manicure',
  'Cabeleireiro',
];

const RELATED_RECOMMENDATIONS = {
  Eletricista: ['Encanador', 'Pintor', 'Pedreiro'],
  Encanador: ['Eletricista', 'Pedreiro', 'Pintor'],
  Pintor: ['Pedreiro', 'Eletricista', 'Diarista'],
  Diarista: ['Manicure', 'Cabeleireiro', 'Pintor'],
  Manicure: ['Cabeleireiro', 'Maquiagem', 'Designer'],
  Cabeleireiro: ['Manicure', 'Maquiagem', 'Designer'],
  Pedreiro: ['Pintor', 'Encanador', 'Eletricista'],
  Designer: ['Assistencia tecnica', 'Desenvolvimento web', 'Pintor'],
  'Montador de moveis': ['Marceneiro', 'Pedreiro', 'Diarista'],
  'Assistencia tecnica': ['Eletricista', 'Chaveiro', 'Designer'],
};

const CATEGORY_ICON_MAP = {
  Eletricista: Zap,
  Encanador: Wrench,
  Pintor: PaintRoller,
  Diarista: Sparkles,
  Manicure: Hand,
  Cabeleireiro: Scissors,
  Designer: Palette,
  'Designer grafico': Palette,
  Pedreiro: Hammer,
  Outros: CircleEllipsis,
  Jardineiro: Flower2,
  Marceneiro: PencilRuler,
  Chaveiro: KeyRound,
  'Montador de moveis': PackagePlus,
  'Assistencia tecnica': BriefcaseBusiness,
};

const PREFERENCE_CATEGORY_ALIASES = {
  'montador de moveis': 'Montador de moveis',
  'montador de moveis ': 'Montador de moveis',
  'assistencia tecnica': 'Assistencia tecnica',
  'designer grafico': 'Designer',
  'desenvolvimento web': 'Designer',
  'edicao de video': 'Designer',
  desentupidor: 'Encanador',
  maquiagem: 'Manicure',
};

const normalizarTexto = (texto = '') =>
  String(texto)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const renderCategoryIcon = (nomeCategoria) => {
  const nomeNormalizado = normalizarTexto(nomeCategoria);
  const nomeMapeado = PREFERENCE_CATEGORY_ALIASES[nomeNormalizado] || nomeCategoria;
  const IconComponent =
    CATEGORY_ICON_MAP[nomeMapeado] ||
    CATEGORY_ICON_MAP[nomeNormalizado] ||
    BriefcaseBusiness;

  return <IconComponent size={24} color="#1F232E" strokeWidth={1.8} />;
};

const filtrarMarketplace = (items) =>
  Array.isArray(items)
    ? items.filter(
        (item) =>
          item?.disponivel_venda === true ||
          item?.disponivel === true ||
          item?.['disponível'] === true,
      )
    : [];

const getCategoriaServico = (servico) =>
  servico?.ramo ||
  servico?.categoria ||
  servico?.categoria_nome ||
  servico?.nome_categoria ||
  '';

const pertenceACategoria = (servico, categoria) =>
  normalizarTexto(getCategoriaServico(servico)) ===
  normalizarTexto(PREFERENCE_CATEGORY_ALIASES[normalizarTexto(categoria)] || categoria);

const gerarServicosRecomendados = (servicos, preferencias) => {
  const disponiveis = filtrarMarketplace(servicos).sort((a, b) => {
    const destaqueA = a?.destaque ? 1 : 0;
    const destaqueB = b?.destaque ? 1 : 0;
    const avaliacaoA = Number(a?.avaliacao_media) || 0;
    const avaliacaoB = Number(b?.avaliacao_media) || 0;

    return destaqueB - destaqueA || avaliacaoB - avaliacaoA || Number(a?.id) - Number(b?.id);
  });

  const recomendacoes = [];
  const interesses = Array.isArray(preferencias) ? preferencias : [];

  const adicionarPorCategoria = (categoria, limite) => {
    disponiveis
      .filter((servico) => pertenceACategoria(servico, categoria))
      .slice(0, limite)
      .forEach((servico) => {
        if (!recomendacoes.some((item) => String(item.id) === String(servico.id))) {
          recomendacoes.push(servico);
        }
      });
  };

  interesses.forEach((interesse) => {
    adicionarPorCategoria(interesse, 2);
  });

  interesses.forEach((interesse) => {
    const chaveRelacionada =
      PREFERENCE_CATEGORY_ALIASES[normalizarTexto(interesse)] || interesse;
    const relacionadas = RELATED_RECOMMENDATIONS[chaveRelacionada] || [];

    relacionadas.forEach((categoria) => {
      adicionarPorCategoria(categoria, 1);
    });
  });

  RECOMMENDATION_FALLBACK.forEach((categoria) => {
    adicionarPorCategoria(categoria, 1);
  });

  disponiveis.forEach((servico) => {
    if (!recomendacoes.some((item) => String(item.id) === String(servico.id))) {
      recomendacoes.push(servico);
    }
  });

  return recomendacoes.slice(0, 10);
};

export default function Home({ navigation }) {
  const [usuario, setUsuario] = useState(null);
  const [dadosCliente, setDadosCliente] = useState(null);
  const [categoriasDisponiveis, setCategoriasDisponiveis] = useState([]);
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
        setFavoritosIds(
          favs.map((item) =>
            item.preco_base !== undefined ? `servico_${item.id}` : `produto_${item.id}`,
          ),
        );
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
    }, []),
  );

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const storage = await AsyncStorage.getItem('@usuario');
        if (!storage) {
          setCarregando(false);
          return;
        }

        const usuarioLogado = JSON.parse(storage);
        setUsuario(usuarioLogado);

        const cliente = await buscarDadosCliente(usuarioLogado.id);
        setDadosCliente(cliente);

        const [todos, produtos, categorias] = await Promise.all([
          listarServicos(),
          listarProdutos(),
          listarCategorias(),
        ]);

        const categoriasAtivas = Array.isArray(categorias)
          ? categorias.filter((categoria) => categoria?.ativa !== false)
          : [];
        const servicosDisponiveis = filtrarMarketplace(todos);
        const produtosDisponiveis = filtrarMarketplace(produtos);

        setCategoriasDisponiveis(categoriasAtivas);
        setServicosRecomendados(
          gerarServicosRecomendados(servicosDisponiveis, cliente?.servicos_interesse ?? []),
        );
        setTodosServicos(servicosDisponiveis);
        setTodosProdutos(produtosDisponiveis);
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
      const isFav = lista.some(
        (favorito) =>
          String(favorito.id) === String(item.id) &&
          (isServico ? favorito.preco_base !== undefined : favorito.preco_base === undefined),
      );

      if (isFav) {
        lista = lista.filter(
          (favorito) =>
            !(
              String(favorito.id) === String(item.id) &&
              (isServico ? favorito.preco_base !== undefined : favorito.preco_base === undefined)
            ),
        );
      } else {
        lista.push(item);
      }

      await AsyncStorage.setItem('@favoritos', JSON.stringify(lista));
      setFavoritosIds(
        lista.map((favorito) =>
          favorito.preco_base !== undefined ? `servico_${favorito.id}` : `produto_${favorito.id}`,
        ),
      );
    } catch (error) {
      console.error('Erro ao salvar favorito:', error);
    }
  };

  const buscaNormalizada = normalizarTexto(textoBusca);

  const filtrarPorBusca = (items) => {
    if (!buscaNormalizada) {
      return items;
    }

    return items.filter((item) =>
      normalizarTexto(item.nome).includes(buscaNormalizada) ||
      normalizarTexto(item.ramo).includes(buscaNormalizada) ||
      normalizarTexto(item.descricao).includes(buscaNormalizada),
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
        {categoriasDisponiveis.length > 0 && (
          <View style={[styles.section, { marginTop: 0, marginBottom: 16 }]}>
            <Text style={styles.sectionTitle}>
              {interesses.length > 0 ? 'Seus interesses' : 'Categorias'}
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesRow}
            >
              {(interesses.length > 0
                ? interesses
                : categoriasDisponiveis.map((categoria) => categoria.nome)
              ).map((interesse, index) => (
                <TinyCategory
                  key={`${interesse}-${index}`}
                  icon={renderCategoryIcon(interesse)}
                  title={interesse}
                />
              ))}
            </ScrollView>
          </View>
        )}

        
        <TouchableOpacity
          activeOpacity={0.92}
          style={styles.accessCard}
          onPress={() => navigation.navigate('SolicitacoesFeitas')}
        >
          <View style={styles.accessTextBlock}>
            <Text style={styles.accessTitle}>Acessar</Text>
            <Text style={styles.accessSubtitle}>Acompanhe suas solicitacoes</Text>
          </View>
          <View style={styles.accessArrowCircle}>
            <ChevronRight size={30} color="#FFFFFF" strokeWidth={2.5} />
          </View>
        </TouchableOpacity>


        {servicosRecomendadosFiltrados.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recomendações</Text>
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
                  ramo={servico.ramo || servico.nome_prestador || servico.categoria || 'Servico'}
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
                  ramo={servico.ramo || servico.nome_prestador || servico.categoria || 'Servico'}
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
                  ramo={produto.descricao ? `${produto.descricao.slice(0, 30)}...` : 'Produto'}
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

        {todosServicosFiltrados.length === 0 &&
          todosProdutosFiltrados.length === 0 &&
          !carregando && (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {textoBusca
                  ? `Nenhum resultado encontrado para "${textoBusca}".`
                  : 'Nenhum servico ou produto disponivel no momento.'}
              </Text>
            </View>
          )}
      </View>
    </ScrollView>
  );
}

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
    marginBottom: 22,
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
    paddingBottom: 14,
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
