import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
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

import { TinyCategory } from '../../components/home/Category';
import HomeHeader from '../../components/home/HomeHeader';
import { listarCategorias } from '../../services/categoriasService';

const CATEGORIAS_FALLBACK = [
  { id: 1, nome: 'Eletricista' },
  { id: 2, nome: 'Encanador' },
  { id: 3, nome: 'Pintor' },
  { id: 4, nome: 'Diarista' },
  { id: 5, nome: 'Manicure' },
  { id: 6, nome: 'Cabeleireiro' },
  { id: 7, nome: 'Designer' },
  { id: 8, nome: 'Pedreiro' },
  { id: 9, nome: 'Outros' },
  { id: 10, nome: 'Jardineiro' },
  { id: 11, nome: 'Marceneiro' },
  { id: 12, nome: 'Chaveiro' },
  { id: 13, nome: 'Montador de moveis' },
  { id: 14, nome: 'Assistencia tecnica' },
];

const SERVICOS_REFORMAS = [
  { id: 1, titulo: 'Eletricista', empreendedor: 'Empreendedor A' },
  { id: 2, titulo: 'Eletricista', empreendedor: 'Empreendedor A' },
  { id: 3, titulo: 'Eletricista', empreendedor: 'Empreendedor A' },
  { id: 4, titulo: 'Eletricista', empreendedor: 'Empreendedor A' },
];

const CATEGORY_ICON_MAP = {
  Eletricista: Zap,
  Encanador: Wrench,
  Pintor: PaintRoller,
  Diarista: Sparkles,
  Manicure: Hand,
  Cabeleireiro: Scissors,
  Designer: Palette,
  Pedreiro: Hammer,
  Outros: CircleEllipsis,
  Jardineiro: Flower2,
  Marceneiro: PencilRuler,
  Chaveiro: KeyRound,
  'Montador de moveis': PackagePlus,
  'Assistencia tecnica': BriefcaseBusiness,
};

const renderCategoryIcon = (nomeCategoria) => {
  const IconComponent = CATEGORY_ICON_MAP[nomeCategoria] || BriefcaseBusiness;

  return <IconComponent size={24} color="#1F232E" strokeWidth={1.8} />;
};

const Home = ({ navigation }) => {
  const [categorias, setCategorias] = useState(CATEGORIAS_FALLBACK);

  useEffect(() => {
    let isMounted = true;

    const carregarCategorias = async () => {
      try {
        const data = await listarCategorias();
        const categoriasAtivas = Array.isArray(data)
          ? data.filter((categoria) => categoria.ativa !== false)
          : [];

        if (!isMounted) {
          return;
        }

        setCategorias(
          categoriasAtivas.length > 0 ? categoriasAtivas : CATEGORIAS_FALLBACK,
        );
      } catch (error) {
        if (!isMounted) {
          return;
        }
      }
    };

    carregarCategorias();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <ScrollView>
      <View
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader />

        <Text style={styles.title}>Boas-vindas</Text>

        <View style={styles.searchBox}>
          <Search size={20} color="#1F232E" />
          <TextInput
            placeholder="O que voce precisa?"
            placeholderTextColor="#707070"
            style={styles.searchInput}
          />
        </View>

        <ScrollView
          horizontal
          nestedScrollEnabled
          style={styles.categoriesScroll}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          <View style={styles.categoriesGrid}>
            {categorias.map((categoria) => (
              <TinyCategory
                key={categoria.id}
                icon={renderCategoryIcon(categoria.nome)}
                title={categoria.nome}
              />
            ))}
          </View>
        </ScrollView>
      </View>

      <View style={styles.lowerSection}>
        <View style={{ paddingHorizontal: 24 }}>
          <View>
            <TouchableOpacity
              activeOpacity={0.92}
              style={styles.accessCard}
              onPress={() => navigation.navigate('SolicitacoesFeitas')}
            >
              <View style={styles.accessTextBlock}>
                <Text style={styles.accessTitle}>Acessar</Text>
                <Text style={styles.accessSubtitle}>
                  Acompanhe suas solicitações
                </Text>
              </View>

              <View style={styles.accessArrowCircle}>
                <ChevronRight size={30} color="#FFFFFF" strokeWidth={2.5} />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.servicesSection}>
            <View style={styles.categoryHeader}>
              <Text style={styles.categoryTitle}>Reformas e Reparos</Text>
              <Text style={styles.seeAllText}>
                Ver tudo
              </Text>
            </View>
            <ScrollView
              horizontal
              nestedScrollEnabled
              showsHorizontalScrollIndicator={false}
              style={styles.servicesScroll}
              contentContainerStyle={styles.servicesRow}
            >
              {SERVICOS_REFORMAS.map((servico) => (
                <TouchableOpacity
                  key={servico.id}
                  activeOpacity={0.88}
                  style={styles.serviceCard}
                >
                  <View style={styles.serviceImagePlaceholder} />
                  <View style={styles.serviceInfo}>
                    <Text style={styles.serviceTitle} numberOfLines={1}>
                      {servico.titulo}
                    </Text>
                    <View style={styles.serviceOwnerRow}>
                      <View style={styles.serviceOwnerDot} />
                      <Text style={styles.serviceOwnerText} numberOfLines={1}>
                        {servico.empreendedor}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 16,
  },
  content: {
    paddingTop: 42,
    paddingHorizontal: 24,
    paddingBottom: 36,
  },
  title: {
    fontSize: 32,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1D1D1D',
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
  categoriesScroll: {
    marginHorizontal: -24,
  },
  categoriesRow: {
    paddingHorizontal: 24,
  },
  categoriesGrid: {
    flexDirection: 'row',
  },
  accessCard: {
    marginTop: 28,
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
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 28,
  },
  categoryTitle: {
    fontSize: 18,
    fontFamily: 'Poppins_500Medium',
    color: '#0E1116',
  },
  lowerSection: {
    backgroundColor: '#F7F8FA',
  },
  seeAllText: {
    color: '#006FCB',
    fontFamily: 'Poppins_500Medium',
    fontSize: 14,
  },
  servicesSection: {
    marginBottom: 32,
  },
  servicesScroll: {
    marginHorizontal: -24,
    marginTop: 20,
  },
  servicesRow: {
    paddingHorizontal: 24,
    paddingBottom: 8,
    columnGap: 8,
  },
  serviceCard: {
    width: 140,
    height: 170,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 3,
  },
  serviceImagePlaceholder: {
    height: 105,
    backgroundColor: '#D9D9D9',
  },
  serviceInfo: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 10,
    justifyContent: 'space-between',
  },
  serviceTitle: {
    color: '#1F232E',
    fontFamily: 'Poppins_500Medium',
    fontSize: 12,
    lineHeight: 16,
  },
  serviceOwnerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceOwnerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E5E5E5',
    marginRight: 5,
  },
  serviceOwnerText: {
    flex: 1,
    color: '#525866',
    fontFamily: 'Poppins_400Regular',
    fontSize: 8,
    lineHeight: 11,
  },
});

export default Home;
