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
import { atualizarProduto } from '../../services/servicoProdutoService';

const CATEGORIAS_PRODUTO = [
  'Eletrônicos e Tecnologia', 'Eletrodomésticos e Eletroportáteis',
  'Casa, Móveis e Decoração', 'Moda, Calçados e Acessórios',
  'Saúde e Beleza', 'Alimentos e Bebidas',
  'Ferramentas, Jardim e Construção', 'Esportes e Lazer',
  'Cultura, Entretenimento e Papelaria', 'Automotivo e Peças',
  'Bebês e Crianças', 'Pet Shop', 'Outros',
];

const ESTADOS_PRODUTO = ['Novo', 'Seminovo', 'Usado', 'Danificado'];

function formatarPreco(raw: string) {
  const digits = raw.replace(/\D/g, '');
  if (!digits || digits === '0') return '';
  const num = parseInt(digits, 10);
  const reais = Math.floor(num / 100);
  const centavos = num % 100;
  return `R$ ${reais.toLocaleString('pt-BR')},${String(centavos).padStart(2, '00')}`;
}

export default function EditarProduto() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { produto } = route.params || {};
  const totalSteps = 3;
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    nome: '',
    categoria: '',
    descricao: '',
    precoRaw: '',
    precoOrcamento: false,
    quantidade: '1',
    estado: '',
    disponivelVenda: false,
    imagem: null as string | null,
    id_prestador: null as string | number | null,
  });

  const [isAllowedToEdit, setIsAllowedToEdit] = useState<boolean | null>(null);
  const [modalCategoriaVisivel, setModalCategoriaVisivel] = useState(false);
  const [modalEstadoVisivel, setModalEstadoVisivel] = useState(false);

  useEffect(() => {
    if (produto) {
      // Carregar dados do produto para edição
      setFormData({
        nome: produto.nome || '',
        categoria: produto.categoria || '',
        descricao: produto.descricao || '',
        precoRaw: produto.preco ? String(Math.round(produto.preco * 100)) : '',
        precoOrcamento: produto.orcamento || false,
        quantidade: String(produto.estoque || produto.quantidade || '1'),
        estado: produto.estado || '',
        disponivelVenda: produto.disponivel_venda || false,
        imagem: produto.imagem || null,
        id_prestador: produto.id_prestador ?? null,
      });
    }
  }, [produto]);

  useEffect(() => {
    const verifyOwnership = async () => {
      const usuarioStorage = await AsyncStorage.getItem('@usuario');
      if (!usuarioStorage || !produto) {
        setIsAllowedToEdit(false);
        return;
      }

      const usuario = JSON.parse(usuarioStorage);
      const prestadorId = usuario?.id ?? null;
      const produtoPrestadorId = produto.id_prestador ?? null;

      if (!prestadorId || !produtoPrestadorId || String(prestadorId) !== String(produtoPrestadorId)) {
        Alert.alert('Acesso negado', 'Você não pode editar este produto.');
        setIsAllowedToEdit(false);
        navigation.goBack();
        return;
      }

      setIsAllowedToEdit(true);
    };

    verifyOwnership();
  }, [produto, navigation]);

  const updateField = (field: keyof typeof formData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const precoExibido = formData.precoRaw ? formatarPreco(formData.precoRaw) : '';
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
      Alert.alert('Campo obrigatório', 'Preencha o nome do produto.');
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
    if (!formData.estado) {
      Alert.alert('Campo obrigatório', 'Selecione o estado do produto.');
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
        await atualizarProduto(produto.id, {
          nome: formData.nome,
          descricao: formData.descricao,
          categoria: formData.categoria,
          preco: formData.precoOrcamento ? null : precoDecimal,
          orcamento: formData.precoOrcamento,
          quantidade: parseInt(formData.quantidade, 10),
          estoque: parseInt(formData.quantidade, 10),
          estado: formData.estado,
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
            <Text style={styles.title}>Editar{'\n'}Produto</Text>
            <Text style={styles.subtitle}>
              Atualize as informações do produto que deseja vender.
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
                  label="Nome do produto"
                  placeholder="Ex: Furadeira de impacto 650W"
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
                  placeholder="Descreva o produto..."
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
                  onPress={() => { updateField('precoOrcamento', true); updateField('precoRaw', ''); }}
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

                <Text style={styles.inputLikeLabel}>Estado do produto</Text>
                <TouchableOpacity
                  style={styles.seletorRow}
                  onPress={() => setModalEstadoVisivel(true)}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.seletorTexto, !formData.estado && styles.seletorPlaceholder]}>
                    {formData.estado || 'Selecione o estado'}
                  </Text>
                  <Ionicons name="chevron-down-outline" size={16} color="#555" />
                </TouchableOpacity>

                <Text style={[styles.checkboxTitle, { marginTop: 4 }]}>Imagem (opcional)</Text>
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
                    <Text style={styles.reviewLabel}>Quantidade</Text>
                    <Text style={styles.reviewValue}>{formData.quantidade}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Estado</Text>
                    <Text style={styles.reviewValue}>{formData.estado || '-'}</Text>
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
              {CATEGORIAS_PRODUTO.map((item) => (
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
        visible={modalEstadoVisivel}
        transparent
        animationType="slide"
        onRequestClose={() => setModalEstadoVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>Estado do produto</Text>
              <TouchableOpacity onPress={() => setModalEstadoVisivel(false)}>
                <Ionicons name="close-outline" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <View style={{ paddingVertical: 8 }}>
              {ESTADOS_PRODUTO.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[styles.modalItem, formData.estado === item && styles.modalItemSelecionado]}
                  onPress={() => { updateField('estado', item); setModalEstadoVisivel(false); }}
                >
                  <Text style={[styles.modalItemTexto, formData.estado === item && styles.modalItemTextoSelecionado]}>
                    {item}
                  </Text>
                  {formData.estado === item && (
                    <Ionicons name="checkmark-outline" size={18} color="#1976D2" style={{ marginLeft: 'auto' }} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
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
  modalItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 16, paddingHorizontal: 20,
    borderBottomWidth: 1, borderColor: '#EEEEEE',
  },
  modalItemSelecionado: { backgroundColor: '#E3F2FD' },
  modalItemTexto: { fontSize: 14, color: '#333', fontFamily: 'Poppins_400Regular' },
  modalItemTextoSelecionado: { color: '#1565C0', fontFamily: 'Poppins_700Bold' },
});
