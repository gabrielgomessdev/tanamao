import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import {
  BriefcaseBusiness,
  CircleEllipsis,
  Flower2,
  Hammer,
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
  Hand,
} from 'lucide-react-native';

import HomeHeader from '../../components/home/HomeHeader';
import ServiceCard from '../../components/home/ServiceCard';
import { LargeCategory } from '../../components/home/Category';
import { listarCategorias } from '../../services/categoriasService';
import { buscarDadosCliente, listarServicos } from '../../services/servicosService';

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

const renderCategoryIcon = (nomeCategoria) => {
  const nomeNormalizado = normalizarTexto(nomeCategoria);
  const nomeMapeado = PREFERENCE_CATEGORY_ALIASES[nomeNormalizado] || nomeCategoria;
  const IconComponent =
    CATEGORY_ICON_MAP[nomeMapeado] ||
    CATEGORY_ICON_MAP[nomeNormalizado] ||
    BriefcaseBusiness;

  return <IconComponent size={22} color="#1F232E" strokeWidth={1.8} />;
};

export default function BuscarCliente({ navigation }) {
  const [carregando, setCarregando] = useState(true);
  const [textoBusca, setTextoBusca] = useState('');
  const [categorias, setCategorias] = useState([]);
  const [recomendados, setRecomendados] = useState([]);
  const [favoritosIds, setFavoritosIds] = useState([]);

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
      console.error('Erro ao carregar favoritos na busca:', error);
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
        const usuarioLogado = storage ? JSON.parse(storage) : null;

        const [categoriasResponse, servicosResponse, cliente] = await Promise.all([
          listarCategorias(),
          listarServicos(),
          usuarioLogado ? buscarDadosCliente(usuarioLogado.id) : Promise.resolve(null),
        ]);

        const categoriasAtivas = Array.isArray(categoriasResponse)
          ? categoriasResponse.filter((categoria) => categoria?.ativa !== false)
          : [];
        const servicosDisponiveis = filtrarMarketplace(servicosResponse);

        setCategorias(categoriasAtivas);
        setRecomendados(
          gerarServicosRecomendados(servicosDisponiveis, cliente?.servicos_interesse ?? []),
        );
      } catch (error) {
        console.error('Erro ao carregar busca do cliente:', error);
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
      console.error('Erro ao salvar favorito na busca:', error);
    }
  };

  const buscaNormalizada = normalizarTexto(textoBusca);

  const categoriasFiltradas = useMemo(() => {
    if (!buscaNormalizada) {
      return categorias;
    }

    return categorias.filter((categoria) =>
      normalizarTexto(categoria.nome).includes(buscaNormalizada),
    );
  }, [buscaNormalizada, categorias]);

  const recomendadosFiltrados = useMemo(() => {
    if (!buscaNormalizada) {
      return recomendados;
    }

    return recomendados.filter((servico) => {
      const categoriaServico = getCategoriaServico(servico);

      return (
        normalizarTexto(servico.nome).includes(buscaNormalizada) ||
        normalizarTexto(categoriaServico).includes(buscaNormalizada) ||
        normalizarTexto(servico.descricao).includes(buscaNormalizada)
      );
    });
  }, [buscaNormalizada, recomendados]);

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

        <Text style={styles.title}>Buscar</Text>

        <View style={styles.searchBox}>
          <Search size={20} color="#1F232E" />
          <TextInput
            placeholder="O que você precisa?"
            placeholderTextColor="#8A8F98"
            style={styles.searchInput}
            value={textoBusca}
            onChangeText={setTextoBusca}
          />
        </View>

        {recomendadosFiltrados.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recomendados</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardsRow}
            >
              {recomendadosFiltrados.map((servico) => (
                <ServiceCard
                  key={servico.id}
                  nome={servico.nome}
                  ramo={servico.ramo || servico.nome_prestador || servico.categoria || 'Serviço'}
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

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Todas categorias</Text>

          {categoriasFiltradas.length > 0 ? (
            <View style={styles.grid}>
              {categoriasFiltradas.map((categoria) => (
                <View key={String(categoria.id)} style={styles.gridItem}>
                  <LargeCategory
                    icon={renderCategoryIcon(categoria.nome)}
                    title={categoria.nome}
                    onPress={() =>
                      navigation.navigate('TodosServicos', {
                        categoria: categoria.nome,
                        origem: 'buscar',
                      })
                    }
                  />
                </View>
              ))}
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {textoBusca
                  ? `Nenhuma categoria encontrada para "${textoBusca}".`
                  : 'Nenhuma categoria disponível no momento.'}
              </Text>
            </View>
          )}
        </View>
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
    marginTop: 6,
    marginBottom: 14,
    fontSize: 24,
    color: '#1D1D1D',
    fontFamily: 'Poppins_600SemiBold',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#EAEAEA',
    borderRadius: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: '#1F232E',
    fontFamily: 'Poppins_400Regular',
    fontSize: 14,
  },
  section: {
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 16,
    color: '#1D1D1D',
    fontFamily: 'Poppins_600SemiBold',
    marginBottom: 14,
  },
  cardsRow: {
    paddingRight: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
  gridItem: {
    width: '50%',
    paddingHorizontal: 5,
    paddingBottom: 10,
  },
  emptyContainer: {
    paddingVertical: 18,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#5B6470',
    textAlign: 'center',
    fontFamily: 'Poppins_400Regular',
  },
});
