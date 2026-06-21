import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Heart } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { CriarSolicitacaoProduto } from '../../services/solicitacoesFeitas';
import { buscarNomeUsuario } from '../../services/perfilService';
import Header from '../../components/Header';
import { toDeviceISOString } from '../../utils/dateTime';

const FORMAS_PAGAMENTO = [
  'PIX',
  'Cartão de Crédito',
  'Cartão de Débito',
  'Dinheiro',
  'Boleto',
];

const SolicitacaoProduto = ({ navigation, route }) => {
  const { produto, prestadorNome: prestadorNomeParam } = route.params || {};
  const [prestadorNome, setPrestadorNome] = useState(prestadorNomeParam || 'Prestador');
  const [usuario, setUsuario] = useState(null);
  const [descricao, setDescricao] = useState('');
  const [endereco, setEndereco] = useState('');
  const [formaPagamento, setFormaPagamento] = useState('');
  const [dataPrazo, setDataPrazo] = useState(new Date());
  const [quantidade, setQuantidade] = useState('1');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showPagamentoModal, setShowPagamentoModal] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const carregarUsuario = async () => {
      try {
        const storage = await AsyncStorage.getItem('@usuario');
        if (storage) {
          const usuarioLogado = JSON.parse(storage);
          setUsuario(usuarioLogado);
        }
      } catch (error) {
        console.error('Erro ao carregar usuário:', error);
      }
    };

    carregarUsuario();
  }, []);

  useEffect(() => {
    const carregarPrestador = async () => {
      const prestadorId = produto?.id_prestador ? String(produto.id_prestador) : null;
      if (!prestadorId) return;

      if (prestadorNomeParam) {
        setPrestadorNome(prestadorNomeParam);
        return;
      }

      try {
        const nome = await buscarNomeUsuario(prestadorId);
        setPrestadorNome(nome);
      } catch (error) {
        console.error('Erro ao carregar nome do prestador:', error);
      }
    };

    carregarPrestador();
  }, [produto, prestadorNomeParam]);

  useEffect(() => {
    const verificarFavorito = async () => {
      try {
        const stored = await AsyncStorage.getItem('@favoritos');
        if (stored) {
          const lista = JSON.parse(stored);
          setIsFavorite(lista.some(f =>
            String(f.id) === String(produto.id) && f.preco_base === undefined
          ));
        }
      } catch (error) {
        console.error(error);
      }
    };
    verificarFavorito();
  }, [produto.id]);

  const toggleFavorite = async () => {
    try {
      const stored = await AsyncStorage.getItem('@favoritos');
      let lista = stored ? JSON.parse(stored) : [];
      const isFav = lista.some(f =>
        String(f.id) === String(produto.id) && f.preco_base === undefined
      );

      if (isFav) {
        lista = lista.filter(f =>
          !(String(f.id) === String(produto.id) && f.preco_base === undefined)
        );
      } else {
        lista.push(produto);
      }

      await AsyncStorage.setItem('@favoritos', JSON.stringify(lista));
      setIsFavorite(!isFav);
    } catch (e) {
      console.error(e);
    }
  };

  const handleVerVitrinePrestador = () => {
    const prestadorId = produto?.id_prestador ? String(produto.id_prestador) : null;
    if (!prestadorId) return;
    navigation.navigate('VitrinePrestador', {
      prestadorId,
      prestadorNome,
    });
  };

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDataPrazo(selectedDate);
    }
  };

  const formatarData = (date) => date.toLocaleDateString('pt-BR');

  const obterDisponibilidade = (produto) => {
    if (!produto) return 'Não informada';
    if (produto.disponivel !== undefined && produto.disponivel !== null) {
      return produto.disponivel ? 'Disponível' : 'Indisponível';
    }

    const estoque = produto.quantidade_estoque ?? produto.estoque ?? produto.quantidade;
    if (typeof estoque === 'number') {
      return estoque > 0 ? `Em estoque: ${estoque}` : 'Esgotado';
    }

    return 'Não informada';
  };

  const handleSolicitacao = async () => {
    if (!produto || !usuario) {
      Alert.alert('Erro', 'Dados inválidos.');
      return;
    }

    if (!descricao.trim()) {
      Alert.alert('Validação', 'Por favor, descreva sua solicitação.');
      return;
    }

    if (!endereco.trim()) {
      Alert.alert('Validação', 'Por favor, informe seu endereço.');
      return;
    }

    if (!formaPagamento) {
      Alert.alert('Validação', 'Por favor, selecione uma forma de pagamento.');
      return;
    }

    const estoqueDisponivel =
      Number(
        produto.quantidade_estoque ??
        produto.estoque ??
        produto.quantidade ??
        0
      );

    if (estoqueDisponivel <= 0) {
      Alert.alert(
        "Produto indisponível",
        "Este produto está sem estoque no momento."
      );
      return;
    }

    const quantidadeNum = parseInt(quantidade, 10);
    if (!quantidade.trim() || Number.isNaN(quantidadeNum) || quantidadeNum <= 0) {
      Alert.alert('Validação', 'Informe uma quantidade válida.');
      return;
    }

    if (quantidadeNum > estoqueDisponivel) {
      Alert.alert(
        "Estoque insuficiente",
        `Há apenas ${estoqueDisponivel} unidade(s) disponível(is).`
      );
      return;
    }


    setCarregando(true);
    try {
      const valorUnitario = produto.preco != null
        ? parseFloat(produto.preco)
        : produto.preco_base != null
          ? parseFloat(produto.preco_base)
          : 0;

      const dataSolicitacao = toDeviceISOString(new Date());
      const dataAtendimento = toDeviceISOString(dataPrazo);
      const valorTotal = valorUnitario * quantidadeNum;

      const dadosSolicitacao = {
        solicitacao: {
          tipo: produto.orcamento ? 'orçamento' : 'pedido',
          data_solicitacao: dataSolicitacao,
          data_atendimento: dataAtendimento,
          horario_saida: dataAtendimento,
          status: 'em análise',
          justificativa_recusa_cancelamento: null,
          observacao: descricao.trim(),
          preco_final: null,
          id_cliente: usuario.id,
          contato: usuario.telefone || '',
          modalidade: 'entrega',
          endereco_completo: endereco.trim(),
          taxa_entrega_visita: null,
          status_pagamento: 'pendente',
          forma_pagamento: formaPagamento,
          id_prestador: produto.id_prestador,
          id_servico: null,
          valor_total: valorTotal,
          avaliacao_cliente: null,
          comentario_cliente: null,
          avaliacao_prestador: null,
          comentario_prestador: null,
        },
        itens: [
          {
            quantidade: quantidadeNum,
            observacao: '',
            preco_unitario: valorUnitario,
            id_servico: null,
            id_produto: produto.id,
          },
        ],
      };

      await CriarSolicitacaoProduto(dadosSolicitacao);

      Alert.alert('Sucesso', 'Solicitação de produto enviada com sucesso!', [
        {
          text: 'OK',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Tabs' }],
            });
          },
        },
      ]);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível enviar a solicitação. Tente novamente.');
      console.error('Erro ao criar solicitação de produto:', error);
    } finally {
      setCarregando(false);
    }
  };

  if (!produto) {
    return (
      <View style={styles.container}>
        <Header />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Erro ao carregar dados do produto.</Text>
        </View>
      </View>
    );
  }

  const precoFormatado = produto.orcamento
    ? 'Sob orçamento'
    : produto.preco != null
      ? `R$ ${parseFloat(produto.preco).toFixed(2).replace('.', ',')}`
      : produto.preco_base != null
        ? `R$ ${parseFloat(produto.preco_base).toFixed(2).replace('.', ',')}`
        : '-';

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Informações do Produto */}
          <View style={styles.servicoCard}>
            {produto.imagem ? (
              <Image
                source={{ uri: produto.imagem }}
                style={styles.imagemServico}
              />
            ) : (
              <View style={styles.imagemPlaceholder}>
                <Ionicons
                  name="pricetag-outline"
                  size={40}
                  color="#9CA3AF"
                />
              </View>
            )}

            <View style={styles.servicoInfo}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <View style={{ flex: 1, marginRight: 12 }}>
                  <Text style={styles.servicoNome}>{produto.nome}</Text>
                </View>
                <TouchableOpacity onPress={toggleFavorite} activeOpacity={0.7} style={{ flexShrink: 0 }}>
                  <Heart
                    size={24}
                    color={isFavorite ? "#e53935" : "#1F232E"}
                    fill={isFavorite ? "#e53935" : "none"}
                    strokeWidth={2}
                  />
                </TouchableOpacity>
              </View>
              <Text style={styles.servicoRamo}>
                {produto.categoria || 'Produto'}
              </Text>
              <View style={styles.prestadorRow}>
                <Text style={styles.prestadorLabel}>
                  Prestador: "{prestadorNome}"
                </Text>
                <TouchableOpacity
                  style={styles.prestadorVerMaisButton}
                  onPress={handleVerVitrinePrestador}
                  activeOpacity={0.8}
                >
                  <Text style={styles.prestadorVerMaisText}>Ver mais</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.precoContainer}>
                <Text style={styles.preco}>{precoFormatado}</Text>
              </View>
              {produto.descricao ? (
                <Text style={styles.servicoDescricao}>{produto.descricao}</Text>
              ) : null}

              <View style={styles.servicoResumo}>
                <View style={styles.servicoResumoItem}>
                  <Text style={styles.resumoLabel}>Disponibilidade</Text>
                  <Text style={styles.resumoValue}>
                    {obterDisponibilidade(produto)}
                  </Text>
                </View>
                <View style={styles.servicoResumoItem}>
                  <Text style={styles.resumoLabel}>Quantidade mínima</Text>
                  <Text style={styles.resumoValue}>
                    {produto.quantidade_minima != null ? produto.quantidade_minima : '1'}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.detailAlertBox}>
            <Ionicons name="information-circle-outline" size={20} color="#1976D2" />
            <Text style={styles.detailAlertText}>
              Confira todas as informações do produto acima antes de enviar sua solicitação.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Descreva sua solicitação</Text>
            <Text style={styles.sectionSubtitle}>
              Forneça detalhes sobre o produto e a entrega.
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.descricaoInput}
              placeholder="Digite os detalhes da sua solicitação..."
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              value={descricao}
              onChangeText={setDescricao}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quantidade</Text>
            <Text style={styles.sectionSubtitle}>
              Quantos itens você deseja solicitar?
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="1"
              placeholderTextColor="#9CA3AF"
              keyboardType="numeric"
              value={quantidade}
              onChangeText={setQuantidade}
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Endereço para entrega</Text>
            <Text style={styles.sectionSubtitle}>
              Onde o produto deve ser entregue?
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Ex: Rua Principal, 123, Apto 401 - Belo Horizonte/MG"
              placeholderTextColor="#9CA3AF"
              value={endereco}
              onChangeText={setEndereco}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Prazo desejado</Text>
            <Text style={styles.sectionSubtitle}>
              Quando você gostaria de receber o produto?
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <TouchableOpacity
              style={styles.datepickerButton}
              onPress={() => setShowDatePicker(true)}
              activeOpacity={0.8}
            >
              <Ionicons name="calendar-outline" size={20} color="#1976D2" />
              <Text style={styles.datepickerText}>
                {formatarData(dataPrazo)}
              </Text>
            </TouchableOpacity>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={dataPrazo}
              mode="date"
              display="spinner"
              onChange={handleDateChange}
              minimumDate={new Date()}
            />
          )}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Forma de pagamento</Text>
            <Text style={styles.sectionSubtitle}>
              Como você deseja pagar?
            </Text>
          </View>

          <View style={styles.inputContainer}>
            <TouchableOpacity
              style={styles.pagamentoButton}
              onPress={() => setShowPagamentoModal(true)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.pagamentoButtonText,
                  !formaPagamento && styles.pagamentoPlaceholder,
                ]}
              >
                {formaPagamento || 'Selecione uma forma de pagamento'}
              </Text>
              <Ionicons name="chevron-down" size={20} color="#1F232E" />
            </TouchableOpacity>
          </View>

          <Modal
            visible={showPagamentoModal}
            transparent
            animationType="slide"
            onRequestClose={() => setShowPagamentoModal(false)}
          >
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Forma de pagamento</Text>
                  <TouchableOpacity
                    onPress={() => setShowPagamentoModal(false)}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="close" size={24} color="#1F232E" />
                  </TouchableOpacity>
                </View>

                <FlatList
                  data={FORMAS_PAGAMENTO}
                  keyExtractor={(item) => item}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={styles.pagamentoOption}
                      onPress={() => {
                        setFormaPagamento(item);
                        setShowPagamentoModal(false);
                      }}
                      activeOpacity={0.8}
                    >
                      <View
                        style={[
                          styles.radioButton,
                          formaPagamento === item && styles.radioButtonSelected,
                        ]}
                      >
                        {formaPagamento === item && (
                          <View style={styles.radioButtonInner} />
                        )}
                      </View>
                      <Text style={styles.pagamentoOptionText}>{item}</Text>
                    </TouchableOpacity>
                  )}
                  scrollEnabled={false}
                />
              </View>
            </View>
          </Modal>

          <View style={styles.infoBox}>
            <Ionicons name="information-circle-outline" size={20} color="#1976D2" />
            <Text style={styles.infoText}>
              O fornecedor receberá sua solicitação com todos os detalhes e entrará em contato para confirmar a disponibilidade.
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.botaoEnviar,
              carregando && styles.botaoEnviarDisabled,
            ]}
            onPress={handleSolicitacao}
            disabled={carregando}
            activeOpacity={0.85}
          >
            {carregando ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <>
                <Ionicons name="send" size={20} color="#FFFFFF" />
                <Text style={styles.botaoTexto}>Enviar Solicitação</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.botaoCancelar}
            onPress={() => navigation.goBack()}
            disabled={carregando}
            activeOpacity={0.85}
          >
            <Text style={styles.botaoCancelarTexto}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 24,
    paddingBottom: 40,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  errorText: {
    fontSize: 16,
    color: '#E74C3C',
    textAlign: 'center',
    fontFamily: 'Poppins_400Regular',
  },
  servicoCard: {
    borderRadius: 16,
    backgroundColor: '#F8FAFB',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    overflow: 'hidden',
    marginBottom: 32,
  },
  imagemServico: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  imagemPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  servicoInfo: {
    padding: 16,
    gap: 8,
  },
  servicoNome: {
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1D1D1D',
  },
  prestadorLink: {
    fontSize: 14,
    fontFamily: 'Poppins_500Medium',
    color: '#1976D2',
    textDecorationLine: 'underline',
  },
  servicoRamo: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#5B6470',
  },
  precoContainer: {
    marginTop: 4,
  },
  preco: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1976D2',
  },
  servicoDescricao: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#334155',
    lineHeight: 20,
    marginTop: 12,
  },
  servicoResumo: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    paddingTop: 16,
    gap: 12,
  },
  servicoResumoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resumoLabel: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#5B6470',
  },
  resumoValue: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1D1D1D',
  },
  detailAlertBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
    padding: 14,
    marginBottom: 24,
    gap: 10,
  },
  detailAlertText: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#0D47A1',
    lineHeight: 20,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1D1D1D',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#5B6470',
  },
  inputContainer: {
    marginBottom: 24,
  },
  descricaoInput: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#1D1D1D',
    minHeight: 100,
    backgroundColor: '#FFFFFF',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#1D1D1D',
    minHeight: 50,
    backgroundColor: '#FFFFFF',
  },
  prefixoInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    height: 50,
  },
  prefixo: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1976D2',
    marginRight: 8,
  },
  orcamentoInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#1D1D1D',
    padding: 0,
  },
  datepickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    height: 50,
    gap: 12,
  },
  datepickerText: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#1D1D1D',
    flex: 1,
  },
  pagamentoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    height: 50,
  },
  pagamentoButtonText: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#1D1D1D',
    flex: 1,
  },
  pagamentoPlaceholder: {
    color: '#9CA3AF',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 24,
    paddingHorizontal: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
    color: '#1D1D1D',
  },
  pagamentoOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    gap: 12,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: '#1976D2',
    backgroundColor: '#E3F2FD',
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#1976D2',
  },
  pagamentoOptionText: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    color: '#1D1D1D',
    flex: 1,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#1976D2',
    padding: 16,
    marginBottom: 24,
    gap: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'Poppins_400Regular',
    color: '#0D47A1',
    lineHeight: 20,
  },
  botaoEnviar: {
    backgroundColor: '#1976D2',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  prestadorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  prestadorLabel: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
    color: '#0D47A1',
    marginRight: 10,
  },
  prestadorVerMaisButton: {
    backgroundColor: '#1976D2',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  prestadorVerMaisText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
  },
  botaoEnviarDisabled: {
    opacity: 0.6,
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
  botaoCancelar: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoCancelarTexto: {
    color: '#5B6470',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
});

export default SolicitacaoProduto;
