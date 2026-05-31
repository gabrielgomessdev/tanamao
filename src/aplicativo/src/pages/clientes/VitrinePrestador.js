import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ReturnScreen from '../../components/ui/ReturnScreen';
import { API_URL } from '../../services/api';

export default function VitrinePrestador() {
  const navigation = useNavigation();
  const route = useRoute();
  const { prestadorId, prestadorNome: prestadorNomeParam } = route.params || {};

  const [prestadorNome, setPrestadorNome] = useState(prestadorNomeParam || 'Prestador');
  const [prestador, setPrestador] = useState(null);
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
        const [usuarioRes, prestadorRes, servicosRes, produtosRes] = await Promise.all([
          fetch(`${API_URL}/usuarios/${prestadorId}`),
          fetch(`${API_URL}/prestadores?id_prestador=${prestadorId}`),
          fetch(`${API_URL}/servicos?id_prestador=${prestadorId}`),
          fetch(`${API_URL}/produtos?id_prestador=${prestadorId}`),
        ]);

        if (usuarioRes.ok) {
          const usuario = await usuarioRes.json();
          setPrestadorNome(usuario.nome || prestadorNomeParam || 'Prestador');
        }

        if (prestadorRes.ok) {
          const prestadores = await prestadorRes.json();
          if (prestadores.length > 0) setPrestador(prestadores[0]);
        }

        if (servicosRes.ok) {
          const servicosDados = await servicosRes.json();
          setServicos(servicosDados || []);
        }

        if (produtosRes.ok) {
          const produtosDados = await produtosRes.json();
          setProdutos(produtosDados || []);
        }
      } catch (error) {
        console.error('Erro ao carregar vitrine:', error);
      } finally {
        setCarregando(false);
      }
    };

    carregarDados();
  }, [prestadorId]);

  const iniciais = prestadorNome
    .split(' ')
    .slice(0, 2)
    .map(n => n[0])
    .join('')
    .toUpperCase();

  const formatarPreco = (preco) => {
    if (!preco && preco !== 0) return 'Sob orçamento';
    return `R$ ${Number(preco).toFixed(2).replace('.', ',')}`;
  };

  const formatarDuracao = (duracao) => {
    if (!duracao) return null;
    if (typeof duracao === 'number') {
      const h = Math.floor(duracao / 60);
      const m = duracao % 60;
      if (h > 0 && m > 0) return `${h}h ${m}min`;
      if (h > 0) return `${h}h`;
      return `${m}min`;
    }
    return duracao;
  };

  if (carregando) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976D2" />
      </View>
    );
  }

  return (
    <ReturnScreen onBack={() => navigation.goBack()}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.bannerContainer}>
          <View style={styles.banner} />
          <View style={styles.avatarWrapper}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{iniciais}</Text>
            </View>
          </View>
        </View>

        <View style={styles.profileInfo}>
          <View style={styles.profileRow}>
            <View style={styles.profileTexts}>
              <Text style={styles.nome}>{prestadorNome}</Text>
              {prestador?.ramo ? (
                <Text style={styles.ramo}>{prestador.ramo}</Text>
              ) : null}
            </View>
          </View>

          {prestador?.descricao ? (
            <Text style={styles.descricao}>{prestador.descricao}</Text>
          ) : null}
        </View>

        <View style={styles.divider} />

        {servicos.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Serviços</Text>
            {servicos.map((item) => (
              <TouchableOpacity
                key={String(item.id)}
                style={styles.itemCard}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('SolicitacaoServico', {
                  servico: item,
                  prestadorNome,
                })}
              >
                <View style={styles.itemIconContainer}>
                  <Ionicons name="construct-outline" size={18} color="#5B6470" />
                </View>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemNome}>{item.nome}</Text>
                  <Text style={styles.itemPreco}>{formatarPreco(item.preco_base)}</Text>
                  {formatarDuracao(item.duracao_atendimento) ? (
                    <Text style={styles.itemDetalhe}>
                      Duração: {formatarDuracao(item.duracao_atendimento)}
                    </Text>
                  ) : null}
                </View>
                <TouchableOpacity
                  style={styles.botaoSolicitar}
                  onPress={() => navigation.navigate('SolicitacaoServico', {
                    servico: item,
                    prestadorNome,
                  })}
                >
                  <Text style={styles.botaoSolicitarTexto}>Solicitar</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {servicos.length > 0 && produtos.length > 0 && (
          <View style={styles.divider} />
        )}

        {produtos.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Produtos</Text>
            {produtos.map((item) => (
              <TouchableOpacity
                key={String(item.id)}
                style={styles.itemCard}
                activeOpacity={0.8}
              >
                <View style={styles.itemIconContainer}>
                  <Ionicons name="cube-outline" size={18} color="#5B6470" />
                </View>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemNome}>{item.nome}</Text>
                  <Text style={styles.itemPreco}>{formatarPreco(item.preco)}</Text>
                </View>
                <TouchableOpacity style={styles.botaoComprar}>
                  <Text style={styles.botaoComprarTexto}>Comprar</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {servicos.length === 0 && produtos.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="cube-outline" size={40} color="#D1D5DB" />
            <Text style={styles.emptyText}>
              Este prestador ainda não cadastrou produtos ou serviços.
            </Text>
          </View>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </ReturnScreen>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  bannerContainer: {
    position: 'relative',
    marginBottom: 36,
  },
  banner: {
    height: 100,
    backgroundColor: '#1976D2',
    borderRadius: 0,
  },
  avatarWrapper: {
    position: 'absolute',
    bottom: -28,
    left: 24,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#EBF3FF',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 20,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1976D2',
  },
  profileInfo: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  profileTexts: {
    flex: 1,
  },
  nome: {
    fontSize: 20,
    fontFamily: 'Poppins_700Bold',
    color: '#1D1D1D',
  },
  ramo: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#5B6470',
    marginTop: 2,
  },
  descricao: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#5B6470',
    lineHeight: 20,
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginHorizontal: 24,
    marginVertical: 8,
  },
  section: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Poppins_700Bold',
    color: '#1D1D1D',
    marginBottom: 12,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
  },
  itemIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#F4F6F8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemInfo: {
    flex: 1,
    gap: 2,
  },
  itemNome: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1D1D1D',
  },
  itemPreco: {
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1976D2',
  },
  itemDetalhe: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
    color: '#9CA3AF',
  },
  botaoSolicitar: {
    backgroundColor: '#EBF3FF',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  botaoSolicitarTexto: {
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1976D2',
  },
  botaoComprar: {
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  botaoComprarTexto: {
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
    color: '#2E7D32',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#5B6470',
    textAlign: 'center',
    lineHeight: 20,
  },
});