import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Alert, FlatList, Modal, TextInput } from 'react-native';
import React, { useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import ReturnScreen from '../../components/ui/ReturnScreen';
import { Stepper } from '../../components/ui/Stepper';
import FormInput from '../../components/ui/FormInput';
import { useCidades } from '../../hooks/useCidades';
import { cadastrarCliente } from '../../services/clienteService';

const TIPOS_SERVICO = [
  'Diarista',
  'Eletricista',
  'Encanador',
  'Pintor',
  'Pedreiro',
  'Montador de móveis',
  'Assistência técnica',
  'Desentupidor',
  'Manicure',
  'Cabeleireiro',
  'Maquiagem',
  'Designer gráfico',
  'Desenvolvimento web',
  'Edição de vídeo',
  'Aulas particulares',
  'Consultoria',
  'Outros',
] as const;

const ESTADOS_BRASIL = [
  { sigla: 'AC', nome: 'Acre' },
  { sigla: 'AL', nome: 'Alagoas' },
  { sigla: 'AP', nome: 'Amapá' },
  { sigla: 'AM', nome: 'Amazonas' },
  { sigla: 'BA', nome: 'Bahia' },
  { sigla: 'CE', nome: 'Ceará' },
  { sigla: 'DF', nome: 'Distrito Federal' },
  { sigla: 'ES', nome: 'Espírito Santo' },
  { sigla: 'GO', nome: 'Goiás' },
  { sigla: 'MA', nome: 'Maranhão' },
  { sigla: 'MT', nome: 'Mato Grosso' },
  { sigla: 'MS', nome: 'Mato Grosso do Sul' },
  { sigla: 'MG', nome: 'Minas Gerais' },
  { sigla: 'PA', nome: 'Pará' },
  { sigla: 'PB', nome: 'Paraíba' },
  { sigla: 'PR', nome: 'Paraná' },
  { sigla: 'PE', nome: 'Pernambuco' },
  { sigla: 'PI', nome: 'Piauí' },
  { sigla: 'RJ', nome: 'Rio de Janeiro' },
  { sigla: 'RN', nome: 'Rio Grande do Norte' },
  { sigla: 'RS', nome: 'Rio Grande do Sul' },
  { sigla: 'RO', nome: 'Rondônia' },
  { sigla: 'RR', nome: 'Roraima' },
  { sigla: 'SC', nome: 'Santa Catarina' },
  { sigla: 'SP', nome: 'São Paulo' },
  { sigla: 'SE', nome: 'Sergipe' },
  { sigla: 'TO', nome: 'Tocantins' },
];

function formatarCpfOuCnpj(valor: string) {
  const digits = valor.replace(/\D/g, '').slice(0, 14);

  if (digits.length <= 11) {
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
    if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
  }

  if (digits.length <= 2) return digits;
  if (digits.length <= 5) return `${digits.slice(0, 2)}.${digits.slice(2)}`;
  if (digits.length <= 8) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5)}`;
  if (digits.length <= 12) return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8)}`;
  return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12)}`;
}

function formatarTelefone(valor: string) {
  const digits = valor.replace(/\D/g, '').slice(0, 11);

  if (digits.length <= 2) return digits.length ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function SeletorEstado({
  value,
  onChange,
}: {
  value: string;
  onChange: (sigla: string) => void;
}) {
  const [modalVisivel, setModalVisivel] = useState(false);
  const estadoSelecionado = ESTADOS_BRASIL.find(e => e.sigla === value);

  return (
    <>
      <TouchableOpacity
        style={styles.seletorRow}
        onPress={() => setModalVisivel(true)}
        activeOpacity={0.7}
      >
        <Text style={[styles.seletorTexto, !estadoSelecionado && styles.seletorPlaceholder]}>
          {estadoSelecionado ? `${estadoSelecionado.sigla} – ${estadoSelecionado.nome}` : 'Selecione o estado'}
        </Text>
        <Ionicons name="chevron-down-outline" size={16} color="#555" />
      </TouchableOpacity>

      <Modal
        visible={modalVisivel}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>Selecione o Estado</Text>
              <TouchableOpacity
                onPress={() => setModalVisivel(false)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="close-outline" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={ESTADOS_BRASIL}
              keyExtractor={item => item.sigla}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.modalItem,
                    item.sigla === value && styles.modalItemSelecionado,
                  ]}
                  onPress={() => {
                    onChange(item.sigla);
                    setModalVisivel(false);
                  }}
                >
                  <Text style={[styles.modalItemSigla, item.sigla === value && styles.modalItemTextoSelecionado]}>
                    {item.sigla}
                  </Text>
                  <Text style={[styles.modalItemNome, item.sigla === value && styles.modalItemTextoSelecionado]}>
                    {item.nome}
                  </Text>
                  {item.sigla === value && (
                    <Ionicons name="checkmark-outline" size={18} color="#1976D2" style={{ marginLeft: 'auto' }} />
                  )}
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={styles.modalSeparador} />}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

function SeletorCidade({
  value,
  onChange,
  cidades,
  carregando,
  erro,
  onRetry,
  desabilitado,
}: {
  value: string;
  onChange: (nome: string) => void;
  cidades: { id: number; nome: string }[];
  carregando: boolean;
  erro: boolean;
  onRetry: () => void;
  desabilitado: boolean;
}) {
  const [modalVisivel, setModalVisivel] = useState(false);
  const [busca, setBusca] = useState('');

  const cidadesFiltradas = cidades.filter(c =>
    c.nome.toLowerCase().includes(busca.toLowerCase())
  );

  if (desabilitado) return null;

  return (
    <>
      <Text style={styles.inputLikeLabel}>Cidade</Text>
      <TouchableOpacity
        style={[styles.seletorRow, carregando && styles.seletorDesabilitado]}
        onPress={() => !carregando && !erro && setModalVisivel(true)}
        activeOpacity={0.7}
      >
        {carregando ? (
          <Text style={styles.seletorPlaceholder}>Carregando cidades...</Text>
        ) : erro ? (
          <Text style={styles.seletorErro}>Falha ao carregar.</Text>
        ) : (
          <Text style={[styles.seletorTexto, !value && styles.seletorPlaceholder]}>
            {value || 'Selecione a cidade'}
          </Text>
        )}
        {erro ? (
          <TouchableOpacity onPress={onRetry}>
            <Ionicons name="refresh-outline" size={18} color="#D32F2F" />
          </TouchableOpacity>
        ) : (
          <Ionicons name="chevron-down-outline" size={16} color="#555" />
        )}
      </TouchableOpacity>

      <Modal
        visible={modalVisivel}
        transparent
        animationType="slide"
        onRequestClose={() => { setModalVisivel(false); setBusca(''); }}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>Selecione a Cidade</Text>
              <TouchableOpacity
                onPress={() => { setModalVisivel(false); setBusca(''); }}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <Ionicons name="close-outline" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBuscaContainer}>
              <Ionicons name="search-outline" size={16} color="#9CA3AF" />
              <TextInput
                style={styles.modalBuscaInput}
                placeholder="Buscar cidade..."
                placeholderTextColor="#9CA3AF"
                value={busca}
                onChangeText={setBusca}
                autoFocus
              />
            </View>

            <FlatList
              data={cidadesFiltradas}
              keyExtractor={item => String(item.id)}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.modalItem,
                    item.nome === value && styles.modalItemSelecionado,
                  ]}
                  onPress={() => {
                    onChange(item.nome);
                    setModalVisivel(false);
                    setBusca('');
                  }}
                >
                  <Text style={[styles.modalItemNome, item.nome === value && styles.modalItemTextoSelecionado]}>
                    {item.nome}
                  </Text>
                  {item.nome === value && (
                    <Ionicons name="checkmark-outline" size={18} color="#1976D2" style={{ marginLeft: 'auto' }} />
                  )}
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={styles.modalSeparador} />}
              keyboardShouldPersistTaps="handled"
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

export default function CadastroCliente() {
  const navigation = useNavigation<any>();
  const totalSteps = 3;
  const emailRef = useRef<any>(null);
  const senhaRef = useRef<any>(null);
  const confirmarSenhaRef = useRef<any>(null);
  const cpfCnpjRef = useRef<any>(null);
  const telefoneRef = useRef<any>(null);
  const observacoesRef = useRef<any>(null);
  const { cidades, carregando: carregandoCidades, erro: erroCidades, buscarCidades, limparCidades } = useCidades();

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    cpfOuCnpj: '',
    telefone: '',
    senha: '',
    confirmarSenha: '',
    servicosInteresse: [] as string[],
    modalidadePresencial: false,
    modalidadeOnline: false,
    modalidadeDomiciliar: false,
    observacoes: '',
    cidade: '',
    estado: '',
  });

  const senhasDiferentes =
    formData.confirmarSenha.length > 0 && formData.senha !== formData.confirmarSenha;

  const [nomeToucado, setNomeToucado] = useState(false);
  const nomeIncompleto =
    nomeToucado && formData.nome.trim().split(/\s+/).length < 2;


  const updateField = (
    field: keyof typeof formData,
    value: string | boolean,
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEstadoChange = (sigla: string) => {
    updateField('estado', sigla);
    updateField('cidade', '');
    limparCidades();
    buscarCidades(sigla);
  };
  const handleCpfOuCnpjChange = (text: string) => {
    updateField('cpfOuCnpj', formatarCpfOuCnpj(text));
  };

  const handleTelefoneChange = (text: string) => {
    updateField('telefone', formatarTelefone(text));
  };

  const toggleServicoInteresse = (tipo: string) => {
    setFormData(prev => {
      const jaSelected = prev.servicosInteresse.includes(tipo);
      return {
        ...prev,
        servicosInteresse: jaSelected
          ? prev.servicosInteresse.filter(s => s !== tipo)
          : [...prev.servicosInteresse, tipo],
      };
    });
  };

  const toggleModalidade = (
    field: 'modalidadePresencial' | 'modalidadeOnline' | 'modalidadeDomiciliar',
  ) => {
    updateField(field, !formData[field]);
  };

  const modalidadesSelecionadas = [
    formData.modalidadePresencial && 'Presencial',
    formData.modalidadeOnline && 'Online',
    formData.modalidadeDomiciliar && 'Domiciliar',
  ].filter(Boolean).join(', ');

  const estadoSelecionado = ESTADOS_BRASIL.find(e => e.sigla === formData.estado);
  const localizacaoResumo = formData.cidade && estadoSelecionado
    ? `${formData.cidade} – ${estadoSelecionado.sigla}`
    : '-';

  const validateStepOne = () => {
    if (!formData.nome.trim()) {
      Alert.alert('Campo obrigatório', 'Preencha o nome completo.');
      return false;
    }
    if (formData.nome.trim().split(/\s+/).length < 2) {
      setNomeToucado(true);
      return false;
    }
    if (formData.nome.trim().split(/\s+/).length < 2) {
      Alert.alert('Nome inválido', 'Digite seu nome e sobrenome.');
      return false;
    }
    if (formData.nome.trim().split(/\s+/).length < 2) {
      Alert.alert('Nome inválido', 'Por favor, informe seu nome completo.');
      return false;
    }
    if (!formData.email.trim()) {
      Alert.alert('Campo obrigatório', 'Preencha o e-mail.');
      return false;
    }
    if (!formData.senha.trim()) {
      Alert.alert('Campo obrigatório', 'Preencha a senha.');
      return false;
    }
    if (!formData.confirmarSenha.trim()) {
      Alert.alert('Campo obrigatório', 'Confirme a senha.');
      return false;
    }
    if (formData.senha !== formData.confirmarSenha) {
      Alert.alert('Validação', 'As senhas não coincidem.');
      return false;
    }
    if (!formData.cpfOuCnpj.trim()) {
      Alert.alert('Campo obrigatório', 'Preencha o CPF.');
      return false;
    }
    if (!formData.telefone.trim()) {
      Alert.alert('Campo obrigatório', 'Preencha o telefone.');
      return false;
    }
    return true;
  };

  const validateStepTwo = () => {
    if (formData.servicosInteresse.length === 0) {
      Alert.alert('Campo obrigatório', 'Selecione ao menos um serviço de interesse.');
      return false;
    }
    if (
      !formData.modalidadePresencial &&
      !formData.modalidadeOnline &&
      !formData.modalidadeDomiciliar
    ) {
      Alert.alert('Campo obrigatório', 'Selecione ao menos uma modalidade preferida.');
      return false;
    }
    if (!formData.cidade.trim()) {
      Alert.alert('Campo obrigatório', 'Preencha a cidade.');
      return false;
    }
    if (!formData.estado.trim()) {
      Alert.alert('Campo obrigatório', 'Selecione o estado.');
      return false;
    }
    return true;
  };

  const handleNextStep = async () => {
    if (currentStep === 1 && !validateStepOne()) return;
    if (currentStep === 2 && !validateStepTwo()) return;

    if (currentStep === totalSteps) {
  const resultado = await cadastrarCliente(formData);
  if (!resultado.sucesso) {
    Alert.alert('Erro', 'Não foi possível concluir o cadastro. Tente novamente.');
    return;
  }
  navigation.navigate('ConfirmacaoCadastroCliente', {
    email: formData.email,
  });
  return;
}

    setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  };

  const handleStepPress = (step: number) => {
    if (step <= currentStep) {
      setCurrentStep(step);
    }
  };

  return (
    <ReturnScreen
      onBack={() => {
        if (currentStep > 1) {
          setCurrentStep(prev => prev - 1);
        } else {
          navigation.navigate('Registro');
        }
      }}
    >
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Cadastre-se</Text>
            <Text style={styles.subtitle}>
              Crie sua conta e encontre os melhores profissionais para cuidar do que é importante para você.
            </Text>
          </View>

          <Stepper
            currentStep={currentStep}
            totalSteps={totalSteps}
            onStepPress={handleStepPress}
          />

          <View style={styles.formContent}>
            {currentStep === 1 && (
              <View>
                <Text style={styles.formTitle}>Dados Pessoais</Text>
                <FormInput
                  label="Nome completo"
                  placeholder="Digite seu nome completo"
                  value={formData.nome}
                  onChange={(value) => updateField('nome', value)}
                  onBlur={() => setNomeToucado(true)}
                  helperText={nomeIncompleto ? 'Digite seu nome e sobrenome' : undefined}
                  returnKeyType="next"
                  onSubmitEditing={() => {
                    setNomeToucado(true);
                    emailRef.current?.focus();
                  }}
                />
                <FormInput
                  inputRef={emailRef}
                  label="E-mail"
                  placeholder="Digite seu e-mail"
                  value={formData.email}
                  onChange={(value) => updateField('email', value)}
                  keyboardType="email-address"
                  returnKeyType="next"
                  onSubmitEditing={() => senhaRef.current?.focus()}
                />
                <FormInput
                  inputRef={senhaRef}
                  label="Senha"
                  placeholder="Digite sua senha"
                  value={formData.senha}
                  onChange={(value) => updateField('senha', value)}
                  isSecureValue={true}
                  showPasswordStrength={true}
                  returnKeyType="next"
                  onSubmitEditing={() => confirmarSenhaRef.current?.focus()}
                />
                <FormInput
                  inputRef={confirmarSenhaRef}
                  label="Confirmar Senha"
                  placeholder="Digite sua senha novamente"
                  value={formData.confirmarSenha}
                  onChange={(value) => updateField('confirmarSenha', value)}
                  isSecureValue={true}
                  helperText={senhasDiferentes ? 'As senhas não coincidem.' : undefined}
                  returnKeyType="next"
                  onSubmitEditing={() => cpfCnpjRef.current?.focus()}
                />
                <FormInput
                  inputRef={cpfCnpjRef}
                  label="CPF"
                  placeholder="Digite seu CPF"
                  value={formData.cpfOuCnpj}
                  onChange={handleCpfOuCnpjChange}
                  keyboardType="numeric"
                  returnKeyType="next"
                  onSubmitEditing={() => telefoneRef.current?.focus()}
                />
                <FormInput
                  inputRef={telefoneRef}
                  label="Telefone"
                  placeholder="Digite seu telefone"
                  value={formData.telefone}
                  onChange={handleTelefoneChange}
                  keyboardType="phone-pad"
                  returnKeyType="done"
                  onSubmitEditing={handleNextStep}
                />
              </View>
            )}

            {currentStep === 2 && (
              <View>
                <Text style={styles.formTitle}>Interesses</Text>

                <View style={styles.serviceTypeSection}>
                  <Text style={styles.inputLikeLabel}>Quais serviços você costuma buscar?</Text>
                  <View style={styles.serviceTypeOptions}>
                    {TIPOS_SERVICO.map((tipo) => {
                      const isSelected = formData.servicosInteresse.includes(tipo);
                      return (
                        <TouchableOpacity
                          key={tipo}
                          style={[
                            styles.serviceTypeChip,
                            isSelected && styles.serviceTypeChipSelected,
                          ]}
                          onPress={() => toggleServicoInteresse(tipo)}
                        >
                          <Text
                            style={[
                              styles.serviceTypeChipText,
                              isSelected && styles.serviceTypeChipTextSelected,
                            ]}
                          >
                            {tipo}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>

                <View style={styles.checkboxSection}>
                  <Text style={styles.checkboxTitle}>Modalidade preferida</Text>
                  <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={() => toggleModalidade('modalidadePresencial')}
                  >
                    <Ionicons
                      name={formData.modalidadePresencial ? 'checkbox-outline' : 'square-outline'}
                      size={22}
                      color="#333333"
                    />
                    <Text style={styles.checkboxLabel}>Presencial</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={() => toggleModalidade('modalidadeOnline')}
                  >
                    <Ionicons
                      name={formData.modalidadeOnline ? 'checkbox-outline' : 'square-outline'}
                      size={22}
                      color="#333333"
                    />
                    <Text style={styles.checkboxLabel}>Online</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={() => toggleModalidade('modalidadeDomiciliar')}
                  >
                    <Ionicons
                      name={formData.modalidadeDomiciliar ? 'checkbox-outline' : 'square-outline'}
                      size={22}
                      color="#333333"
                    />
                    <Text style={styles.checkboxLabel}>Domiciliar</Text>
                  </TouchableOpacity>
                </View>

                <FormInput
                  inputRef={observacoesRef}
                  label="Observações (opcional)"
                  placeholder="Ex: prefiro atendimento aos finais de semana…"
                  value={formData.observacoes}
                  onChange={(value) => updateField('observacoes', value)}
                  multiline={true}
                  numberOfLines={4}
                  returnKeyType="done"
                  onSubmitEditing={() => { }}
                />

                <View style={styles.localizacaoSection}>
                  <Text style={styles.localizacaoTitulo}>Localização</Text>
                  <Text style={styles.localizacaoDescricao}>
                    Usamos sua cidade para exibir serviços próximos a você na página inicial.
                  </Text>

                  <Text style={styles.inputLikeLabel}>Estado</Text>
                  <SeletorEstado
                    value={formData.estado}
                    onChange={handleEstadoChange}
                  />

                  <SeletorCidade
                    value={formData.cidade}
                    onChange={(nome) => updateField('cidade', nome)}
                    cidades={cidades}
                    carregando={carregandoCidades}
                    erro={erroCidades}
                    onRetry={() => buscarCidades(formData.estado)}
                    desabilitado={!formData.estado}
                  />
                </View>
              </View>
            )}

            {currentStep === 3 && (
              <View>
                <Text style={styles.formTitle}>Revise seus dados</Text>
                <Text style={styles.stepDescription}>
                  Confira as informações abaixo antes de confirmar e criar sua conta.
                </Text>

                <View style={styles.reviewCard}>
                  <Text style={styles.reviewTitle}>Dados pessoais</Text>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Nome</Text>
                    <Text style={styles.reviewValue}>{formData.nome || '-'}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>E-mail</Text>
                    <Text style={styles.reviewValue}>{formData.email || '-'}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>CPF</Text>
                    <Text style={styles.reviewValue}>{formData.cpfOuCnpj || '-'}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Telefone</Text>
                    <Text style={styles.reviewValue}>{formData.telefone || '-'}</Text>
                  </View>
                </View>

                <View style={styles.reviewCard}>
                  <Text style={styles.reviewTitle}>Interesses</Text>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Serviços de interesse</Text>
                    <Text style={styles.reviewValue}>
                      {formData.servicosInteresse.join(', ') || '-'}
                    </Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Modalidade preferida</Text>
                    <Text style={styles.reviewValue}>{modalidadesSelecionadas || '-'}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Observações</Text>
                    <Text style={styles.reviewValue}>
                      {formData.observacoes.trim() || 'Não informadas'}
                    </Text>
                  </View>
                </View>

                <View style={styles.reviewCard}>
                  <Text style={styles.reviewTitle}>Localização</Text>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Cidade / Estado</Text>
                    <Text style={styles.reviewValue}>{localizacaoResumo}</Text>
                  </View>
                </View>
              </View>
            )}
          </View>

          <TouchableOpacity style={styles.nextButton} onPress={handleNextStep}>
            <Text style={styles.nextButtonText}>
              {currentStep === totalSteps ? 'Confirmar e criar conta' : 'Próximo'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.loginText}>
              Já possui uma conta? <Text style={styles.loginLink}>Entrar</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </ReturnScreen>
  );
}

const

  styles = StyleSheet.create({
    content: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      paddingTop: 28,
      paddingBottom: 32,
    },
    header: {
      marginBottom: 14,
    },
    title: {
      fontSize: 34,
      fontWeight: 'bold',
      color: '#1D1D1D',
      marginBottom: 8,
      fontFamily: 'Poppins_700Bold',
    },
    subtitle: {
      fontSize: 14,
      color: '#1D1D1D',
      opacity: 0.7,
      marginBottom: 24,
      fontFamily: 'Poppins_400Regular',
    },
    formContent: {
      marginTop: 32,
      gap: 34,
    },
    formTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#1D1D1D',
      marginBottom: 12,
      fontFamily: 'Poppins_700Bold',
    },
    stepDescription: {
      fontSize: 14,
      lineHeight: 22,
      color: '#5B6470',
      fontFamily: 'Poppins_400Regular',
    },
    inputLikeLabel: {
      fontSize: 14,
      color: '#1D1D1D',
      marginBottom: 8,
      fontFamily: 'Poppins_400Regular',
    },
    serviceTypeSection: {
      marginBottom: 12,
    },
    serviceTypeOptions: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    serviceTypeChip: {
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 999,
      backgroundColor: '#EAEAEA',
    },
    serviceTypeChipSelected: {
      backgroundColor: '#1976D2',
    },
    serviceTypeChipText: {
      color: '#374151',
      fontSize: 13,
      fontFamily: 'Poppins_400Regular',
    },
    serviceTypeChipTextSelected: {
      color: '#FFFFFF',
      fontFamily: 'Poppins_700Bold',
    },
    checkboxSection: {
      marginTop: 4,
      marginBottom: 12,
    },
    checkboxTitle: {
      fontSize: 14,
      color: '#1D1D1D',
      marginBottom: 12,
      fontFamily: 'Poppins_700Bold',
    },
    checkboxRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      marginBottom: 10,
    },
    checkboxLabel: {
      fontSize: 14,
      color: '#222222',
      fontFamily: 'Poppins_400Regular',
    },
    localizacaoSection: {
      marginTop: 8,
    },
    localizacaoTitulo: {
      fontSize: 14,
      color: '#1D1D1D',
      marginBottom: 4,
      fontFamily: 'Poppins_700Bold',
    },
    localizacaoDescricao: {
      fontSize: 12,
      color: '#5B6470',
      marginBottom: 16,
      lineHeight: 18,
      fontFamily: 'Poppins_400Regular',
    },
    seletorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#F4F6F8',
      borderWidth: 1,
      borderColor: '#D1D5DB',
      borderRadius: 10,
      paddingHorizontal: 14,
      height: 48,
      marginBottom: 12,
    },
    seletorTexto: {
      fontSize: 14,
      color: '#1D1D1D',
      fontFamily: 'Poppins_400Regular',
    },
    seletorPlaceholder: {
      color: '#9CA3AF',
    },
    reviewCard: {
      marginTop: 16,
      padding: 18,
      borderRadius: 16,
      backgroundColor: '#F8FAFC',
      borderWidth: 1,
      borderColor: '#DCE5F0',
    },
    reviewTitle: {
      fontSize: 16,
      color: '#1D1D1D',
      marginBottom: 12,
      fontFamily: 'Poppins_700Bold',
    },
    reviewItem: {
      marginBottom: 12,
    },
    reviewLabel: {
      fontSize: 12,
      color: '#64748B',
      marginBottom: 4,
      fontFamily: 'Poppins_700Bold',
      textTransform: 'uppercase',
    },
    reviewValue: {
      fontSize: 14,
      lineHeight: 21,
      color: '#1F2937',
      fontFamily: 'Poppins_400Regular',
    },
    nextButton: {
      width: '100%',
      marginTop: 16,
      backgroundColor: '#1976D2',
      borderRadius: 12,
      paddingVertical: 18,
      alignItems: 'center',
      justifyContent: 'center',
    },
    nextButtonText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontFamily: 'Poppins_700Bold',
    },
    loginButton: {
      alignItems: 'center',
      marginTop: 24,
      marginBottom: 8,
    },
    loginText: {
      textAlign: 'center',
      color: '#5B6470',
      fontSize: 14,
      fontFamily: 'Poppins_400Regular',
    },
    loginLink: {
      color: '#006FCB',
      fontFamily: 'Poppins_700Bold',
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.45)',
      justifyContent: 'flex-end',
    },
    modalContainer: {
      backgroundColor: '#F5F5F5',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      maxHeight: '70%',
      paddingBottom: 24,
    },
    modalHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      paddingVertical: 16,
      borderBottomWidth: 1,
      borderColor: '#DDD',
    },
    modalTitulo: {
      fontSize: 16,
      fontWeight: '600',
      color: '#222',
      fontFamily: 'Poppins_700Bold',
    },
    modalItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 13,
      paddingHorizontal: 20,
    },
    modalItemSelecionado: {
      backgroundColor: '#E3F2FD',
    },
    modalItemSigla: {
      fontSize: 14,
      fontWeight: '700',
      color: '#444',
      width: 36,
      fontFamily: 'Poppins_700Bold',
    },
    modalItemNome: {
      fontSize: 14,
      color: '#333',
      fontFamily: 'Poppins_400Regular',
    },
    modalItemTextoSelecionado: {
      color: '#1565C0',
    },
    modalSeparador: {
      height: 1,
      backgroundColor: '#E0E0E0',
      marginHorizontal: 20,
    },
    seletorDesabilitado: {
      opacity: 0.5,
    },
    seletorErro: {
      fontSize: 14,
      color: '#D32F2F',
      fontFamily: 'Poppins_400Regular',
    },
    modalBuscaContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginHorizontal: 20,
      marginVertical: 12,
      backgroundColor: '#EFEFEF',
      borderRadius: 10,
      paddingHorizontal: 12,
      height: 40,
    },
    modalBuscaInput: {
      flex: 1,
      fontSize: 14,
      color: '#1D1D1D',
      fontFamily: 'Poppins_400Regular',
    },
  });