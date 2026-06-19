import {
  View, Text, StyleSheet, ScrollView, KeyboardAvoidingView,
  Platform, TouchableOpacity, Alert, Modal, Image,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import ReturnScreen from '../../components/ui/ReturnScreen';
import { Stepper } from '../../components/ui/Stepper';
import FormInput from '../../components/ui/FormInput';
import { atualizarServico } from '../../services/servicoProdutoService';

const CATEGORIAS_SERVICO = [
  'Diarista', 'Eletricista', 'Encanador', 'Pintor', 'Pedreiro',
  'Montador de móveis', 'Assistência técnica', 'Desentupidor',
  'Manicure', 'Cabeleireiro', 'Maquiagem', 'Designer gráfico',
  'Desenvolvimento web', 'Edição de vídeo', 'Aulas particulares',
  'Consultoria', 'Outros',
];

const DIAS_DA_SEMANA = [
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
  'Domingo',
];

const HORAS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
const MINUTOS = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

function formatarPreco(raw: string) {
  const digits = raw.replace(/\D/g, '');
  if (!digits || digits === '0') return '';
  const num = parseInt(digits, 10);
  const reais = Math.floor(num / 100);
  const centavos = num % 100;
  return `R$ ${reais.toLocaleString('pt-BR')},${String(centavos).padStart(2, '00')}`;
}

export default function EditarServico() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { servico } = route.params || {};
  const totalSteps = 3;
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    nome: '',
    categoria: '',
    descricao: '',
    precoRaw: '',
    precoOrcamento: false,
    horas: '00',
    minutos: '00',
    modalidadePresencial: false,
    modalidadeOnline: false,
    modalidadeDomiciliar: false,
    diasDisponiveis: [] as string[],
    disponivelVenda: false,
    imagem: null as string | null,
    id_prestador: null as string | number | null,
  });

  const [isAllowedToEdit, setIsAllowedToEdit] = useState<boolean | null>(null);
  const [modalCategoriaVisivel, setModalCategoriaVisivel] = useState(false);
  const [modalDuracaoVisivel, setModalDuracaoVisivel] = useState(false);

  useEffect(() => {
    if (servico) {
      // Carregar dados do serviço para edição
      setFormData({
        nome: servico.nome || '',
        categoria: servico.ramo || '',
        descricao: servico.descricao || '',
        precoRaw: servico.preco_base ? String(Math.round(servico.preco_base * 100)) : '',
        precoOrcamento: servico.orcamento || false,
        horas: String(Math.floor((servico.duracao_atendimento || 0) / 60)).padStart(2, '0'),
        minutos: String((servico.duracao_atendimento || 0) % 60).padStart(2, '0'),
        modalidadePresencial: servico.modalidade_presencial || false,
        modalidadeOnline: servico.modalidade_online || false,
        modalidadeDomiciliar: servico.modalidade_domiciliar || false,
        diasDisponiveis: servico.dias_disponiveis || servico.diasDisponiveis || [],
        disponivelVenda: servico.disponivel_venda || false,
        imagem: servico.imagem || null,
        id_prestador: servico.id_prestador ?? null,
      });
    }
  }, [servico]);

  useEffect(() => {
    const verifyOwnership = async () => {
      const usuarioStorage = await AsyncStorage.getItem('@usuario');
      if (!usuarioStorage || !servico) {
        setIsAllowedToEdit(false);
        return;
      }

      const usuario = JSON.parse(usuarioStorage);
      const prestadorId = usuario?.id ?? null;
      const servicoPrestadorId = servico.id_prestador ?? null;

      if (!prestadorId || !servicoPrestadorId || String(prestadorId) !== String(servicoPrestadorId)) {
        Alert.alert('Acesso negado', 'Você não pode editar este serviço.');
        setIsAllowedToEdit(false);
        navigation.goBack();
        return;
      }

      setIsAllowedToEdit(true);
    };

    verifyOwnership();
  }, [servico, navigation]);

  const updateField = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleDiaDisponivel = (dia: string) => {
    setFormData(prev => {
      const selecionado = prev.diasDisponiveis.includes(dia);
      return {
        ...prev,
        diasDisponiveis: selecionado
          ? prev.diasDisponiveis.filter(item => item !== dia)
          : [...prev.diasDisponiveis, dia],
      };
    });
  };

  const diasDisponiveisTexto = formData.diasDisponiveis.length > 0
    ? formData.diasDisponiveis.join(', ')
    : 'Não informada';

  const precoExibido = formData.precoRaw ? formatarPreco(formData.precoRaw) : '';
  const duracaoTexto = formData.horas === '00' && formData.minutos === '00'
    ? 'Não definida'
    : `${formData.horas}h ${formData.minutos}min`;
  const duracaoMinutos = parseInt(formData.horas, 10) * 60 + parseInt(formData.minutos, 10);
  const precoDecimal = formData.precoRaw ? parseInt(formData.precoRaw, 10) / 100 : 0;

  const handleAdicionarImagem = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permissão negada', 'É necessário permitir o acesso à galeria.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) {
      updateField('imagem', result.assets[0].uri);
    }
  };

  const validateStepOne = () => {
    if (!formData.nome.trim()) {
      Alert.alert('Campo obrigatório', 'Preencha o nome do serviço.');
      return false;
    }
    if (!formData.categoria) {
      Alert.alert('Campo obrigatório', 'Selecione uma categoria.');
      return false;
    }
    return true;
  };

  const validateStepTwo = () => {
    if (!formData.precoOrcamento && !formData.precoRaw) {
      Alert.alert('Campo obrigatório', 'Informe o preço ou selecione orçamento.');
      return false;
    }
    if (!formData.modalidadePresencial && !formData.modalidadeOnline && !formData.modalidadeDomiciliar) {
      Alert.alert('Campo obrigatório', 'Selecione ao menos uma modalidade de atendimento.');
      return false;
    }
    return true;
  };

  const handleNextStep = async () => {
    if (currentStep === 1 && !validateStepOne()) return;
    if (currentStep === 2 && !validateStepTwo()) return;

    if (currentStep === totalSteps) {
      if (isSubmitting) return;
      setIsSubmitting(true);
      try {
        await atualizarServico(servico.id, {
          nome: formData.nome,
          descricao: formData.descricao,
          ramo: formData.categoria,
          preco_base: formData.precoOrcamento ? null : precoDecimal,
          orcamento: formData.precoOrcamento,
          duracao_atendimento: duracaoMinutos,
          modalidade_presencial: formData.modalidadePresencial,
          modalidade_online: formData.modalidadeOnline,
          modalidade_domiciliar: formData.modalidadeDomiciliar,
          dias_disponiveis: formData.diasDisponiveis,
          disponivel_venda: formData.disponivelVenda,
          imagem: formData.imagem,
          id_prestador: formData.id_prestador,
        });
        navigation.goBack();
        Alert.alert('Sucesso', `"${formData.nome}" atualizado com sucesso!`);
      } catch {
        Alert.alert('Erro', 'Não foi possível concluir a atualização. Tente novamente.');
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  };

  const modalidadesSelecionadas = [
    formData.modalidadePresencial && 'Presencial',
    formData.modalidadeOnline && 'Online',
    formData.modalidadeDomiciliar && 'Domiciliar',
  ].filter(Boolean).join(', ');

  if (isAllowedToEdit === null) {
    return null;
  }

  return (
    <ReturnScreen
      onBack={() => {
        if (currentStep > 1) {
          setCurrentStep(prev => prev - 1);
        } else {
          navigation.goBack();
        }
      }}
    >
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 80}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Editar{'\n'}Serviço</Text>
            <Text style={styles.subtitle}>
              Atualize as informações do serviço que você oferece.
            </Text>
          </View>

          <Stepper
            currentStep={currentStep}
            totalSteps={totalSteps}
            onStepPress={(step) => { if (step <= currentStep) setCurrentStep(step); }}
          />

          <View style={styles.formContent}>
            {currentStep === 1 && (
              <View>
                <Text style={styles.formTitle}>Informações Básicas</Text>
                <FormInput
                  label="Nome do serviço"
                  placeholder="Ex: Instalação elétrica residencial"
                  value={formData.nome}
                  onChange={(v) => updateField('nome', v)}
                  returnKeyType="next"
                />
                <Text style={styles.inputLikeLabel}>Categoria</Text>
                <TouchableOpacity
                  style={styles.seletorRow}
                  onPress={() => setModalCategoriaVisivel(true)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.seletorTexto, !formData.categoria && styles.seletorPlaceholder]}>
                    {formData.categoria || 'Selecione a categoria'}
                  </Text>
                  <Ionicons name="chevron-down-outline" size={16} color="#555" />
                </TouchableOpacity>
                <FormInput
                  label="Descrição (opcional)"
                  placeholder="Descreva o serviço oferecido..."
                  value={formData.descricao}
                  onChange={(v) => updateField('descricao', v)}
                  multiline={true}
                  numberOfLines={4}
                />
              </View>
            )}

            {currentStep === 2 && (
              <View>
                <Text style={styles.formTitle}>Detalhes</Text>

                <Text style={styles.checkboxTitle}>Precificação</Text>
                <TouchableOpacity
                  style={styles.checkboxRow}
                  onPress={() => updateField('precoOrcamento', false)}
                >
                  <Ionicons
                    name={!formData.precoOrcamento ? 'checkbox-outline' : 'square-outline'}
                    size={22} color="#333333"
                  />
                  <Text style={styles.checkboxLabel}>Preço fixo</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.checkboxRow}
                  onPress={() => {
                    updateField('precoOrcamento', true);
                    updateField('precoRaw', '');
                  }}
                >
                  <Ionicons
                    name={formData.precoOrcamento ? 'checkbox-outline' : 'square-outline'}
                    size={22} color="#333333"
                  />
                  <Text style={styles.checkboxLabel}>Sob orçamento</Text>
                </TouchableOpacity>

                {!formData.precoOrcamento && (
                  <FormInput
                    label="Preço"
                    placeholder="R$ 0,00"
                    value={precoExibido}
                    onChange={(v) => updateField('precoRaw', v.replace(/\D/g, ''))}
                    keyboardType="numeric"
                  />
                )}

                <Text style={styles.inputLikeLabel}>Duração estimada</Text>
                <TouchableOpacity
                  style={styles.seletorRow}
                  onPress={() => setModalDuracaoVisivel(true)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.seletorTexto, duracaoTexto === 'Não definida' && styles.seletorPlaceholder]}>
                    {duracaoTexto}
                  </Text>
                  <Ionicons name="time-outline" size={16} color="#555" />
                </TouchableOpacity>

                <Text style={styles.checkboxTitle}>Modalidade de atendimento</Text>
                {(['Presencial', 'Online', 'Domiciliar'] as const).map((mod) => {
                  const field = `modalidade${mod}` as keyof typeof formData;
                  return (
                    <TouchableOpacity
                      key={mod}
                      style={styles.checkboxRow}
                      onPress={() => updateField(field, !formData[field])}
                    >
                      <Ionicons
                        name={formData[field] ? 'checkbox-outline' : 'square-outline'}
                        size={22} color="#333333"
                      />
                      <Text style={styles.checkboxLabel}>{mod}</Text>
                    </TouchableOpacity>
                  );
                })}

                <Text style={[styles.checkboxTitle, { marginTop: 12 }]}>Dias de disponibilidade</Text>
                {DIAS_DA_SEMANA.map((dia) => (
                  <TouchableOpacity
                    key={dia}
                    style={styles.checkboxRow}
                    onPress={() => toggleDiaDisponivel(dia)}
                  >
                    <Ionicons
                      name={formData.diasDisponiveis.includes(dia) ? 'checkbox-outline' : 'square-outline'}
                      size={22} color="#333333"
                    />
                    <Text style={styles.checkboxLabel}>{dia}</Text>
                  </TouchableOpacity>
                ))}

                <Text style={[styles.checkboxTitle, { marginTop: 12 }]}>Imagem (opcional)</Text>
                <TouchableOpacity style={styles.imagemBtn} onPress={handleAdicionarImagem}>
                  {formData.imagem ? (
                    <Image source={{ uri: formData.imagem }} style={styles.imagemPreview} />
                  ) : (
                    <View style={styles.imagemPlaceholder}>
                      <Ionicons name="image-outline" size={32} color="#9CA3AF" />
                      <Text style={styles.imagemTexto}>Toque para adicionar uma imagem</Text>
                      <Text style={styles.imagemFormato}>PNG ou JPG</Text>
                    </View>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.checkboxRow}
                  onPress={() => updateField('disponivelVenda', !formData.disponivelVenda)}
                >
                  <Ionicons
                    name={formData.disponivelVenda ? 'checkbox-outline' : 'square-outline'}
                    size={22} color="#333333"
                  />
                  <Text style={styles.checkboxLabel}>Disponível no marketplace</Text>
                </TouchableOpacity>
              </View>
            )}

            {currentStep === 3 && (
              <View>
                <Text style={styles.formTitle}>Revise seus dados</Text>
                <Text style={styles.stepDescription}>
                  Confira as informações antes de confirmar a atualização.
                </Text>

                <View style={styles.reviewCard}>
                  <Text style={styles.reviewTitle}>Informações básicas</Text>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Nome</Text>
                    <Text style={styles.reviewValue}>{formData.nome || '-'}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Categoria</Text>
                    <Text style={styles.reviewValue}>{formData.categoria || '-'}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Descrição</Text>
                    <Text style={styles.reviewValue}>{formData.descricao.trim() || 'Não informada'}</Text>
                  </View>
                </View>

                <View style={styles.reviewCard}>
                  <Text style={styles.reviewTitle}>Detalhes</Text>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Preço</Text>
                    <Text style={styles.reviewValue}>
                      {formData.precoOrcamento ? 'Sob orçamento' : precoExibido || '-'}
                    </Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Duração</Text>
                    <Text style={styles.reviewValue}>{duracaoTexto}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Modalidade</Text>
                    <Text style={styles.reviewValue}>{modalidadesSelecionadas || '-'}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Dias disponíveis</Text>
                    <Text style={styles.reviewValue}>{diasDisponiveisTexto}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Marketplace</Text>
                    <Text style={styles.reviewValue}>{formData.disponivelVenda ? 'Sim' : 'Não'}</Text>
                  </View>
                </View>
              </View>
            )}
          </View>

          <TouchableOpacity
            style={[styles.nextButton, isSubmitting && { opacity: 0.7 }]}
            onPress={handleNextStep}
            disabled={isSubmitting}
          >
            <Text style={styles.nextButtonText}>
              {currentStep === totalSteps ? 'Confirmar atualização' : 'Próximo'}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={modalCategoriaVisivel}
        transparent
        animationType="slide"
        onRequestClose={() => setModalCategoriaVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>Selecione a Categoria</Text>
              <TouchableOpacity onPress={() => setModalCategoriaVisivel(false)}>
                <Ionicons name="close-outline" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.modalChipsContainer}>
              {CATEGORIAS_SERVICO.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[styles.chip, formData.categoria === item && styles.chipSelected]}
                  onPress={() => { updateField('categoria', item); setModalCategoriaVisivel(false); }}
                >
                  <Text style={[styles.chipText, formData.categoria === item && styles.chipTextSelected]}>
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal
        visible={modalDuracaoVisivel}
        transparent
        animationType="slide"
        onRequestClose={() => setModalDuracaoVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>Duração estimada</Text>
              <TouchableOpacity onPress={() => setModalDuracaoVisivel(false)}>
                <Ionicons name="close-outline" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <View style={styles.duracaoRow}>
              <View style={styles.duracaoColuna}>
                <Text style={styles.duracaoLabel}>Horas</Text>
                <ScrollView style={styles.duracaoScroll} showsVerticalScrollIndicator={false}>
                  {HORAS.map((h) => (
                    <TouchableOpacity
                      key={h}
                      style={[styles.duracaoItem, formData.horas === h && styles.duracaoItemSelected]}
                      onPress={() => updateField('horas', h)}
                    >
                      <Text style={[styles.duracaoItemText, formData.horas === h && styles.duracaoItemTextSelected]}>
                        {h}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
              <View style={styles.duracaoColuna}>
                <Text style={styles.duracaoLabel}>Minutos</Text>
                <ScrollView style={styles.duracaoScroll} showsVerticalScrollIndicator={false}>
                  {MINUTOS.map((m) => (
                    <TouchableOpacity
                      key={m}
                      style={[styles.duracaoItem, formData.minutos === m && styles.duracaoItemSelected]}
                      onPress={() => updateField('minutos', m)}
                    >
                      <Text style={[styles.duracaoItemText, formData.minutos === m && styles.duracaoItemTextSelected]}>
                        {m}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>
            <TouchableOpacity
              style={styles.nextButton}
              onPress={() => setModalDuracaoVisivel(false)}
            >
              <Text style={styles.nextButtonText}>Confirmar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ReturnScreen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1 },
  scrollView: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingTop: 28, paddingBottom: 32 },
  header: { marginBottom: 14 },
  title: {
    fontSize: 34, fontWeight: 'bold', color: '#1D1D1D',
    marginBottom: 8, fontFamily: 'Poppins_700Bold', lineHeight: 42,
  },
  subtitle: {
    fontSize: 14, color: '#1D1D1D', opacity: 0.7,
    marginBottom: 24, fontFamily: 'Poppins_400Regular',
  },
  formContent: { marginTop: 32, gap: 34 },
  formTitle: {
    fontSize: 18, fontWeight: 'bold', color: '#1D1D1D',
    marginBottom: 12, fontFamily: 'Poppins_700Bold',
  },
  stepDescription: {
    fontSize: 14, lineHeight: 22, color: '#5B6470',
    fontFamily: 'Poppins_400Regular',
  },
  inputLikeLabel: {
    fontSize: 14, color: '#1D1D1D', marginBottom: 8,
    fontFamily: 'Poppins_400Regular',
  },
  seletorRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#F4F6F8', borderWidth: 1, borderColor: '#D1D5DB',
    borderRadius: 10, paddingHorizontal: 14, height: 48, marginBottom: 12,
  },
  seletorTexto: { fontSize: 14, color: '#1D1D1D', fontFamily: 'Poppins_400Regular' },
  seletorPlaceholder: { color: '#9CA3AF' },
  checkboxTitle: {
    fontSize: 14, color: '#1D1D1D', marginBottom: 12,
    fontFamily: 'Poppins_700Bold',
  },
  checkboxRow: {
    flexDirection: 'row', alignItems: 'center',
    gap: 10, marginBottom: 10,
  },
  checkboxLabel: { fontSize: 14, color: '#222222', fontFamily: 'Poppins_400Regular' },
  imagemBtn: {
    borderRadius: 12, marginBottom: 16, overflow: 'hidden',
    borderWidth: 1, borderColor: '#D1D5DB', borderStyle: 'dashed',
  },
  imagemPlaceholder: {
    alignItems: 'center', justifyContent: 'center',
    padding: 24, gap: 8,
  },
  imagemPreview: { width: '100%', height: 180, resizeMode: 'cover' },
  imagemTexto: { fontSize: 13, color: '#6B7280', fontFamily: 'Poppins_400Regular' },
  imagemFormato: { fontSize: 11, color: '#9CA3AF', fontFamily: 'Poppins_400Regular' },
  reviewCard: {
    marginTop: 16, padding: 18, borderRadius: 16,
    backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#DCE5F0',
  },
  reviewTitle: {
    fontSize: 16, color: '#1D1D1D', marginBottom: 12,
    fontFamily: 'Poppins_700Bold',
  },
  reviewItem: { marginBottom: 12 },
  reviewLabel: {
    fontSize: 12, color: '#64748B', marginBottom: 4,
    fontFamily: 'Poppins_700Bold', textTransform: 'uppercase',
  },
  reviewValue: {
    fontSize: 14, lineHeight: 21, color: '#1F2937',
    fontFamily: 'Poppins_400Regular',
  },
  nextButton: {
    width: '100%', marginTop: 16, backgroundColor: '#1976D2',
    borderRadius: 12, paddingVertical: 18, alignItems: 'center',
  },
  nextButtonText: { color: '#FFFFFF', fontSize: 16, fontFamily: 'Poppins_700Bold' },
  modalOverlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#F5F5F5', borderTopLeftRadius: 20,
    borderTopRightRadius: 20, maxHeight: '70%', paddingBottom: 24,
  },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16,
    borderBottomWidth: 1, borderColor: '#DDD',
  },
  modalTitulo: {
    fontSize: 16, fontWeight: '600', color: '#222',
    fontFamily: 'Poppins_700Bold',
  },
  modalChipsContainer: {
    flexDirection: 'row', flexWrap: 'wrap',
    gap: 8, padding: 20,
  },
  chip: {
    paddingHorizontal: 14, paddingVertical: 10,
    borderRadius: 999, backgroundColor: '#EAEAEA',
  },
  chipSelected: { backgroundColor: '#1976D2' },
  chipText: { color: '#374151', fontSize: 13, fontFamily: 'Poppins_400Regular' },
  chipTextSelected: { color: '#FFFFFF', fontFamily: 'Poppins_700Bold' },
  duracaoRow: {
    flexDirection: 'row', padding: 20, gap: 16,
  },
  duracaoColuna: { flex: 1 },
  duracaoLabel: {
    fontSize: 14, color: '#1D1D1D', marginBottom: 8,
    fontFamily: 'Poppins_700Bold', textAlign: 'center',
  },
  duracaoScroll: { maxHeight: 200 },
  duracaoItem: {
    paddingVertical: 10, alignItems: 'center',
    borderRadius: 8, marginBottom: 4,
  },
  duracaoItemSelected: { backgroundColor: '#E3F2FD' },
  duracaoItemText: { fontSize: 14, color: '#374151', fontFamily: 'Poppins_400Regular' },
  duracaoItemTextSelected: { color: '#1976D2', fontFamily: 'Poppins_700Bold' },
});
