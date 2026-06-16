import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import ReturnScreen from '../../components/ui/ReturnScreen';
import { API_URL } from '../../services/api';

const estaDisponivel = (item) =>
  item && (
    item?.disponivel_venda === true ||
    item?.disponivel === true ||
    item?.['disponível'] === true
  );

const normalizarId = (valor) => (valor == null ? null : String(valor));

const possuiMesmoId = (valor, ids) => ids.has(normalizarId(valor));

export default function VitrinePrestador() {
  const navigation = useNavigation();
  const route = useRoute();
  const { prestadorId, prestadorNome: prestadorNomeParam } = route.params || {};
  const prestadorIdStr = normalizarId(prestadorId);

  const [prestadorNome, setPrestadorNome] = useState(prestadorNomeParam || 'Prestador');
  const [usuario, setUsuario] = useState(null);
  const [prestador, setPrestador] = useState(null);
  const [produtos, setProdutos] = useState([]);
  const [servicos, setServicos] = useState([]);
  const [avaliacoes, setAvaliacoes] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const carregarDados = async () => {
      if (!prestadorIdStr) {
        setCarregando(false);
        return;
      }

      try {
        const [usuariosRes, prestadoresRes, servicosRes, produtosRes, solicitacoesRes] = await Promise.all([
          fetch(`${API_URL}/usuarios`),
          fetch(`${API_URL}/prestadores`),
          fetch(`${API_URL}/servicos`),
          fetch(`${API_URL}/produtos`),
          fetch(`${API_URL}/solicitacoesServico`),
        ]);

        if (!usuariosRes.ok || !prestadoresRes.ok || !servicosRes.ok || !produtosRes.ok || !solicitacoesRes.ok) {
          throw new Error('Erro ao carregar a vitrine do prestador.');
        }

        const [usuariosDados, prestadoresDados, servicosDados, produtosDados, solicitacoesDados] = await Promise.all([
          usuariosRes.json(),
          prestadoresRes.json(),
          servicosRes.json(),
          produtosRes.json(),
          solicitacoesRes.json(),
        ]);

        const prestadorEncontrado = (prestadoresDados || []).find((item) =>
          normalizarId(item.id) === prestadorIdStr ||
          normalizarId(item.id_prestador) === prestadorIdStr ||
          normalizarId(item.id_usuario) === prestadorIdStr
        ) || null;

        const idsRelacionados = new Set(
          [
            prestadorIdStr,
            prestadorEncontrado?.id,
            prestadorEncontrado?.id_prestador,
            prestadorEncontrado?.id_usuario,
          ]
            .map(normalizarId)
            .filter(Boolean)
        );

        const usuarioEncontrado = (usuariosDados || []).find((item) =>
          possuiMesmoId(item.id, idsRelacionados)
        ) || null;

        setPrestador(prestadorEncontrado);
        setUsuario(usuarioEncontrado);

        setPrestadorNome(
          prestadorEncontrado?.nome_fantasia ||
          prestadorEncontrado?.nome_negocio ||
          usuarioEncontrado?.nome ||
          prestadorNomeParam ||
          'Prestador'
        );

        setServicos(
          (servicosDados || [])
            .filter((item) => possuiMesmoId(item.id_prestador, idsRelacionados))
            .filter(estaDisponivel)
        );

        setProdutos(
          (produtosDados || [])
            .filter((item) => possuiMesmoId(item.id_prestador, idsRelacionados))
            .filter(estaDisponivel)
        );

        setAvaliacoes(
          (solicitacoesDados || []).filter(
            (item) => possuiMesmoId(item.id_prestador, idsRelacionados) && item.avaliacao != null
          )
        );
      } catch (error) {
        console.error('Erro ao carregar vitrine:', error);
      } finally {
        setCarregando(false);
      }
    };

    carregarDados();
  }, [prestadorIdStr, prestadorNomeParam]);

  const iniciais = prestadorNome
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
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
    if (typeof duracao === 'string' && duracao.includes(':')) {
      const [hours, minutes] = duracao.split(':').map(Number);
      if (hours > 0 && minutes > 0) return `${hours}h ${minutes}min`;
      if (hours > 0) return `${hours}h`;
      return `${minutes}min`;
    }
    return duracao;
  };

  const possuiPresencial = servicos.some(
    (item) => item.atendimento_presencial === true || item.modalidade_presencial === true
  );
  const possuiOnline = servicos.some(
    (item) => item.atendimento_online === true || item.modalidade_online === true
  );
  const possuiDomiciliar = servicos.some(
    (item) => item.atendimento_domiciliar === true || item.modalidade_domiciliar === true
  );

  const fotoPerfil =
    prestador?.foto ||
    prestador?.imagem ||
    usuario?.foto ||
    prestador?.foto_perfil ||
    null;

  const localizacao = prestador?.cidade && prestador?.estado
    ? `${prestador.cidade}, ${prestador.estado}`
    : 'Belo Horizonte, MG';

  const mediaAvaliacoes = avaliacoes.length > 0
    ? avaliacoes.reduce((total, item) => total + Number(item.avaliacao), 0) / avaliacoes.length
    : prestador?.avaliacao_media != null
      ? Number(prestador.avaliacao_media)
      : 0;

  const notaMediaFormatada = mediaAvaliacoes > 0
    ? mediaAvaliacoes.toFixed(1).replace('.', ',')
    : '0,0';

  if (carregando) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976D2" />
      </View>
    );
  }

  return (
    <ReturnScreen onBack={() => navigation.goBack()}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarWrapper}>
              {fotoPerfil ? (
                <Image source={{ uri: fotoPerfil }} style={styles.avatarImage} />
              ) : (
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{iniciais}</Text>
                </View>
              )}
            </View>

            <View style={styles.profileTexts}>
              <Text style={styles.nome}>{prestadorNome}</Text>
              {prestador?.ramo ? (
                <Text style={styles.subTitle}>{prestador.ramo}</Text>
              ) : null}
              <Text style={styles.location}>{localizacao}</Text>
            </View>

            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={12} color="#FFD700" />
              <Text style={styles.ratingText}>{notaMediaFormatada}</Text>
            </View>
          </View>

          <View style={styles.modalitiesRow}>
            {possuiPresencial && (
              <View style={styles.modalityChip}>
                <Text style={styles.modalityText}>Presencial</Text>
              </View>
            )}
            {possuiOnline && (
              <View style={styles.modalityChip}>
                <Text style={styles.modalityText}>Online</Text>
              </View>
            )}
            {possuiDomiciliar && (
              <View style={styles.modalityChip}>
                <Text style={styles.modalityText}>Domiciliar</Text>
              </View>
            )}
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
                onPress={() => navigation.navigate('SolicitacaoProduto', {
                  produto: item,
                  prestadorNome,
                })}
              >
                <View style={styles.itemIconContainer}>
                  <Ionicons name="cube-outline" size={18} color="#5B6470" />
                </View>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemNome}>{item.nome}</Text>
                  <Text style={styles.itemPreco}>{formatarPreco(item.preco)}</Text>
                </View>
                <View style={styles.botaoComprar}>
                  <Text style={styles.botaoComprarTexto}>Comprar</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Avaliações</Text>
          {avaliacoes.length > 0 ? (
            avaliacoes.map((item) => (
              <View key={String(item.id)} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <Text style={styles.reviewRating}>★ {Number(item.avaliacao).toFixed(1).replace('.', ',')}</Text>
                  <Text style={styles.reviewAuthor}>Cliente {item.id_cliente ?? 'Anônimo'}</Text>
                </View>
                {item.comentario ? (
                  <Text style={styles.reviewComment}>{item.comentario}</Text>
                ) : (
                  <Text style={styles.reviewComment}>Sem comentário adicional.</Text>
                )}
              </View>
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Ionicons name="star" size={40} color="#D1D5DB" />
              <Text style={styles.emptyText}>
                Ainda não há avaliações para este prestador.
              </Text>
            </View>
          )}
        </View>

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
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  avatarWrapper: {
    marginRight: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1976D2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#9CA3AF',
  },
  avatarText: {
    fontSize: 22,
    fontFamily: 'Poppins_700Bold',
    color: '#FFFFFF',
  },
  profileCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 20,
    padding: 20,
    marginTop: 24,
    marginBottom: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileTexts: {
    flex: 1,
  },
  nome: {
    fontSize: 20,
    fontFamily: 'Poppins_700Bold',
    color: '#0F172A',
  },
  subTitle: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: '#475569',
    marginTop: 6,
  },
  location: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    color: '#64748B',
    marginTop: 4,
  },
  ratingBadge: {
    backgroundColor: '#1976D2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingText: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
    marginLeft: 6,
  },
  modalitiesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  modalityChip: {
    backgroundColor: '#1976D2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  modalityText: {
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
  },
  descricao: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#475569',
    lineHeight: 20,
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginVertical: 8,
  },
  section: {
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
  reviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reviewRating: {
    fontSize: 14,
    fontFamily: 'Poppins_700Bold',
    color: '#1976D2',
  },
  reviewAuthor: {
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
    color: '#475569',
  },
  reviewComment: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#475569',
    lineHeight: 20,
  },
  botaoSolicitar: {
    backgroundColor: '#1976D2',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  botaoSolicitarTexto: {
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
    color: '#FFFFFF',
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
