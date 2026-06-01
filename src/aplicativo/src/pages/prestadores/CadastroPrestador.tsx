import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ReturnScreen from '../../components/ui/ReturnScreen';
import { Stepper } from '../../components/ui/Stepper';
import FormInput from '../../components/ui/FormInput';
import { cadastrarPrestador } from '../../services/prestadorService';
import { listarCategorias } from '../../services/categoriasService';

const TIPOS_SERVICO_FALLBACK = [
  'Eletricista',
  'Encanador',
  'Pintor',
  'Diarista',
  'Manicure',
  'Cabeleireiro',
  'Designer',
  'Pedreiro',
  'Jardineiro',
  'Marceneiro',
  'Chaveiro',
  'Montador de moveis',
  'Assistencia tecnica',
  'Outros',
] as const;

type TipoServico = (typeof TIPOS_SERVICO_FALLBACK)[number] | string;

type CategoriaServico = {
  id: string | number;
  nome: string;
  ativa?: boolean;
  ordem?: number;
};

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

export default function CadastroPrestador() {
  const navigation = useNavigation<any>();
  const totalSteps = 3;
  const emailRef = useRef<any>(null);
  const senhaRef = useRef<any>(null);
  const confirmarSenhaRef = useRef<any>(null);
  const cpfCnpjRef = useRef<any>(null);
  const telefoneRef = useRef<any>(null);
  const nomeNegocioRef = useRef<any>(null);
  const outroTipoServicoRef = useRef<any>(null);
  const descricaoServicoRef = useRef<any>(null);

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [tiposServico, setTiposServico] = useState<string[]>([...TIPOS_SERVICO_FALLBACK]);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    cpfOuCnpj: '',
    telefone: '',
    senha: '',
    confirmarSenha: '',
    nomeNegocio: '',
    tipoServico: '',
    outroTipoServico: '',
    descricaoServico: '',
    atendimentoPresencial: false,
    atendimentoOnline: false,
    atendimentoDomiciliar: false,
  });

  useEffect(() => {
    let isMounted = true;

    const carregarCategorias = async () => {
      try {
        const categorias = (await listarCategorias()) as CategoriaServico[];
        const categoriasAtivas = categorias
          .filter((categoria) => categoria?.ativa !== false && categoria?.nome)
          .map((categoria) => categoria.nome.trim())
          .filter(Boolean);

        if (isMounted && categoriasAtivas.length > 0) {
          setTiposServico(categoriasAtivas);
        }
      } catch (error) {
        console.warn('Nao foi possivel carregar categorias de servico no cadastro de prestador.', error);
      }
    };

    carregarCategorias();

    return () => {
      isMounted = false;
    };
  }, []);

  const senhasDiferentes =
    formData.confirmarSenha.length > 0 && formData.senha !== formData.confirmarSenha;

  const updateField = (
    field: keyof typeof formData,
    value: string | boolean,
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCpfOuCnpjChange = (text: string) => {
    updateField('cpfOuCnpj', formatarCpfOuCnpj(text));
  };

  const handleTelefoneChange = (text: string) => {
    updateField('telefone', formatarTelefone(text));
  };

  const validateStepOne = () => {
    if (!formData.nome.trim()) {
      Alert.alert('Campo obrigatório', 'Preencha o nome.');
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
      Alert.alert('Campo obrigatório', 'Preencha o CPF/CNPJ.');
      return false;
    }

    if (!formData.telefone.trim()) {
      Alert.alert('Campo obrigatório', 'Preencha o telefone.');
      return false;
    }

    return true;
  };

  const validateStepTwo = () => {
    if (!formData.nomeNegocio.trim()) {
      Alert.alert('Campo obrigatório', 'Preencha o nome do negócio.');
      return false;
    }

    if (!formData.tipoServico.trim()) {
      Alert.alert('Campo obrigatório', 'Selecione o tipo de serviço.');
      return false;
    }

    if (formData.tipoServico === 'Outros' && !formData.outroTipoServico.trim()) {
      Alert.alert('Campo obrigatório', 'Informe o tipo de serviço em "Outros".');
      return false;
    }

    if (
      !formData.atendimentoPresencial &&
      !formData.atendimentoOnline &&
      !formData.atendimentoDomiciliar
    ) {
      Alert.alert('Campo obrigatório', 'Selecione ao menos uma modalidade de atendimento.');
      return false;
    }

    return true;
  };

  const handleNextStep = async () => {
    if (currentStep === 1 && !validateStepOne()) {
      return;
    }

    if (currentStep === 2 && !validateStepTwo()) {
      return;
    }

    if (currentStep === totalSteps) {
      if (isSubmitting) {
        return;
      }

      setIsSubmitting(true);

      const resultado = await cadastrarPrestador(formData);

      if (!resultado.sucesso) {
        setIsSubmitting(false);
        Alert.alert('Erro', resultado.erro || 'Não foi possivel concluir o cadastro.');
        return;
      }

      await AsyncStorage.setItem('@usuario', JSON.stringify(resultado.usuario));

      navigation.navigate('ConfirmacaoCadastroPrestador', {
        email: formData.email,
      });

      setIsSubmitting(false);
      return;
    }

    setCurrentStep(prev => Math.min(prev + 1, totalSteps));
  };

  const handleStepPress = (step: number) => {
    if (step <= currentStep) {
      setCurrentStep(step);
    }
  };

  const toggleBusinessOption = (
    field: 'atendimentoPresencial' | 'atendimentoOnline' | 'atendimentoDomiciliar',
  ) => {
    updateField(field, !formData[field]);
  };

  const handleTipoServicoSelect = (tipo: TipoServico) => {
    updateField('tipoServico', tipo);

    if (tipo !== 'Outros') {
      updateField('outroTipoServico', '');
    }
  };

  const tipoServicoResumo =
    formData.tipoServico === 'Outros'
      ? formData.outroTipoServico
      : formData.tipoServico;

  const modalidadesSelecionadas = [
    formData.atendimentoPresencial && 'Presencial',
    formData.atendimentoOnline && 'Online',
    formData.atendimentoDomiciliar && 'Domiciliar',
  ].filter(Boolean).join(', ');

  const nextButtonLabel = currentStep === totalSteps
    ? isSubmitting
      ? 'Criando conta...'
      : 'Confirmar e criar conta'
    : 'Próximo';

  return (
    <ReturnScreen backRoute="Registro">
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 80}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>Cadastre-se</Text>
            <Text style={styles.subtitle}>
              Crie seu perfil profissional e comece a receber oportunidades.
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
                  label="Nome"
                  placeholder="Digite seu nome"
                  value={formData.nome}
                  onChange={(value) => updateField('nome', value)}
                  returnKeyType="next"
                  onSubmitEditing={() => emailRef.current?.focus()}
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
                  helperText={senhasDiferentes ? 'As senhas nao coincidem.' : undefined}
                  returnKeyType="next"
                  onSubmitEditing={() => cpfCnpjRef.current?.focus()}
                />
                <FormInput
                  inputRef={cpfCnpjRef}
                  label="CPF/CNPJ"
                  placeholder="Digite seu CPF ou CNPJ"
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
                <Text style={styles.formTitle}>Dados do Negócio</Text>
                <FormInput
                  inputRef={nomeNegocioRef}
                  label="Nome do negócio"
                  placeholder="Digite o nome do seu negócio"
                  value={formData.nomeNegocio}
                  onChange={(value) => updateField('nomeNegocio', value)}
                  returnKeyType={formData.tipoServico === 'Outros' ? 'next' : 'next'}
                  onSubmitEditing={() => {
                    if (formData.tipoServico === 'Outros') {
                      outroTipoServicoRef.current?.focus();
                      return;
                    }

                    descricaoServicoRef.current?.focus();
                  }}
                />

                <View style={styles.serviceTypeSection}>
                  <Text style={styles.inputLikeLabel}>Tipo de serviço</Text>
                  <View style={styles.serviceTypeOptions}>
                    {tiposServico.map((tipo) => {
                      const isSelected = formData.tipoServico === tipo;

                      return (
                        <TouchableOpacity
                          key={tipo}
                          style={[
                            styles.serviceTypeChip,
                            isSelected && styles.serviceTypeChipSelected,
                          ]}
                          onPress={() => handleTipoServicoSelect(tipo)}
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

                {formData.tipoServico === 'Outros' && (
                  <FormInput
                    inputRef={outroTipoServicoRef}
                    label="Qual é o tipo de serviço?"
                    placeholder="Digite o tipo de serviço"
                    value={formData.outroTipoServico}
                    onChange={(value) => updateField('outroTipoServico', value)}
                    returnKeyType="next"
                    onSubmitEditing={() => descricaoServicoRef.current?.focus()}
                  />
                )}

                <FormInput
                  inputRef={descricaoServicoRef}
                  label="Descrição do serviço"
                  placeholder="Descreva o que você oferece aos clientes"
                  value={formData.descricaoServico}
                  onChange={(value) => updateField('descricaoServico', value)}
                  multiline={true}
                  numberOfLines={5}
                  returnKeyType="done"
                />

                <View style={styles.checkboxSection}>
                  <Text style={styles.checkboxTitle}>Modalidade de atendimento</Text>

                  <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={() => toggleBusinessOption('atendimentoPresencial')}
                  >
                    <Ionicons
                      name={formData.atendimentoPresencial ? 'checkbox-outline' : 'square-outline'}
                      size={22}
                      color="#333333"
                    />
                    <Text style={styles.checkboxLabel}>Presencial</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={() => toggleBusinessOption('atendimentoOnline')}
                  >
                    <Ionicons
                      name={formData.atendimentoOnline ? 'checkbox-outline' : 'square-outline'}
                      size={22}
                      color="#333333"
                    />
                    <Text style={styles.checkboxLabel}>Online</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.checkboxRow}
                    onPress={() => toggleBusinessOption('atendimentoDomiciliar')}
                  >
                    <Ionicons
                      name={formData.atendimentoDomiciliar ? 'checkbox-outline' : 'square-outline'}
                      size={22}
                      color="#333333"
                    />
                    <Text style={styles.checkboxLabel}>Domiciliar</Text>
                  </TouchableOpacity>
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
                    <Text style={styles.reviewLabel}>CPF/CNPJ</Text>
                    <Text style={styles.reviewValue}>{formData.cpfOuCnpj || '-'}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Telefone</Text>
                    <Text style={styles.reviewValue}>{formData.telefone || '-'}</Text>
                  </View>
                </View>

                <View style={styles.reviewCard}>
                  <Text style={styles.reviewTitle}>Dados do negócio</Text>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Nome do negócio</Text>
                    <Text style={styles.reviewValue}>{formData.nomeNegocio || '-'}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Tipo de serviço</Text>
                    <Text style={styles.reviewValue}>{tipoServicoResumo || '-'}</Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Descrição do serviço</Text>
                    <Text style={styles.reviewValue}>
                      {formData.descricaoServico.trim() || 'Não informada'}
                    </Text>
                  </View>
                  <View style={styles.reviewItem}>
                    <Text style={styles.reviewLabel}>Modalidade</Text>
                    <Text style={styles.reviewValue}>{modalidadesSelecionadas || '-'}</Text>
                  </View>
                </View>
              </View>
            )}
          </View>

          <TouchableOpacity
            style={styles.nextButton}
            onPress={handleNextStep}
            disabled={isSubmitting}
          >
            <Text style={styles.nextButtonText}>{nextButtonLabel}</Text>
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

const styles = StyleSheet.create({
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
});
