import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';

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

function formatarCpf(valor) {
  const digits = valor.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

function formatarTelefone(valor) {
  const digits = valor.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function telefoneValido(valor) {
  const digits = valor.replace(/\D/g, '');
  if (digits.length === 10) return true;
  if (digits.length === 11 && digits[2] === '9') return true;
  return false;
}

function emailValido(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor.trim());
}

function formatarCep(valor) {
  const digits = valor.replace(/\D/g, '').slice(0, 8);
  if (digits.length > 5) return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  return digits;
}

function avaliarSenha(senha) {
  const temMaiuscula = /[A-Z]/.test(senha);
  const temMinuscula = /[a-z]/.test(senha);
  const temNumero = /[0-9]/.test(senha);
  const temEspecial = /[^A-Za-z0-9]/.test(senha);
  const temTamanho = senha.length >= 8;

  const criterios = [temMaiuscula, temMinuscula, temNumero, temEspecial, temTamanho];
  const atingidos = criterios.filter(Boolean).length;

  if (atingidos <= 2) return { nivel: 'fraca', cor: '#e53935', largura: '33%', label: 'Senha fraca' };
  if (atingidos <= 4) return { nivel: 'boa', cor: '#fb8c00', largura: '66%', label: 'Senha boa' };
  return { nivel: 'forte', cor: '#43a047', largura: '100%', label: 'Senha forte' };
}

function CampoSenha({ placeholder, value, onChangeText, mostrarForca }) {
  const [visivel, setVisivel] = useState(false);

  const forca = mostrarForca && value.length > 0 ? avaliarSenha(value) : null;

  const temMaiuscula = /[A-Z]/.test(value);
  const temMinuscula = /[a-z]/.test(value);
  const temNumero = /[0-9]/.test(value);
  const temEspecial = /[^A-Za-z0-9]/.test(value);
  const temTamanho = value.length >= 8;

  return (
    <View style={{ marginBottom: 10 }}>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#555"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={!visivel}
          autoCapitalize="none"
        />
        <TouchableOpacity
          onPress={() => setVisivel(prev => !prev)}
          style={styles.eyeBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name={visivel ? 'eye-outline' : 'eye-off-outline'} size={20} color="#444" />
        </TouchableOpacity>
      </View>

      {mostrarForca && value.length > 0 && (
        <View style={styles.forcaContainer}>
          <View style={styles.forcaBarraFundo}>
            <View style={[styles.forcaBarraPreenchimento, { width: forca.largura, backgroundColor: forca.cor }]} />
          </View>
          <Text style={[styles.forcaLabel, { color: forca.cor }]}>{forca.label}</Text>

          <View style={styles.requisitosGrid}>
            {[
              { ok: temMaiuscula, label: '1 maiúscula' },
              { ok: temMinuscula, label: '1 minúscula' },
              { ok: temNumero, label: '1 número' },
              { ok: temEspecial, label: '1 especial' },
              { ok: temTamanho, label: 'mínimo 8 dígitos' },
            ].map(({ ok, label }) => (
              <View key={label} style={styles.requisitoItem}>
                <Ionicons
                  name={ok ? 'checkmark-circle' : 'ellipse-outline'}
                  size={13}
                  color={ok ? '#43a047' : '#999'}
                />
                <Text style={[styles.requisitoTexto, ok && styles.requisitoOk]}>{label}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

function SeletorEstado({ value, onChange }) {
  const [modalVisivel, setModalVisivel] = useState(false);

  const estadoSelecionado = ESTADOS_BRASIL.find(e => e.sigla === value);

  return (
    <>
      <TouchableOpacity
        style={styles.inputRow}
        onPress={() => setModalVisivel(true)}
        activeOpacity={0.7}
      >
        <Text style={[styles.input, !estadoSelecionado && { color: '#555' }]}>
          {estadoSelecionado ? `${estadoSelecionado.sigla} – ${estadoSelecionado.nome}` : 'Estado'}
        </Text>
        <Ionicons name="chevron-down-outline" size={16} color="#444" />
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
              <TouchableOpacity onPress={() => setModalVisivel(false)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Ionicons name="close-outline" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={ESTADOS_BRASIL}
              keyExtractor={item => item.sigla}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[styles.modalItem, item.sigla === value && styles.modalItemSelecionado]}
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
                    <Ionicons name="checkmark-outline" size={18} color="#43a047" style={{ marginLeft: 'auto' }} />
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

  export default function CadastroCliente({ navigation }) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [cep, setCep] = useState('');
  const [rua, setRua] = useState('');
  const [numero, setNumero] = useState('');
  const [bairro, setBairro] = useState('');
  const [estado, setEstado] = useState('');
  const [cidade, setCidade] = useState('');

  const [emailTocado, setEmailTocado] = useState(false);
  const [telefoneTocado, setTelefoneTocado] = useState(false);

  const handleCpfChange = (text) => setCpf(formatarCpf(text));
  const handleTelefoneChange = (text) => setTelefone(formatarTelefone(text));
  const handleCepChange = (text) => setCep(formatarCep(text));

  const cpfCompleto = cpf.replace(/\D/g, '').length === 11;
  const telefoneOk = telefoneValido(telefone);
  const emailOk = emailValido(email);

  const handleCadastrar = () => {
    const cepDigits = cep.replace(/\D/g, '');

    if (!nome || !cpf || !telefone || !email || !senha || !confirmarSenha ||
        !cep || !rua || !numero || !bairro || !estado || !cidade) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    if (!cpfCompleto) {
      Alert.alert('Erro', 'CPF inválido. Informe os 11 dígitos.');
      return;
    }
    if (!telefoneOk) {
      Alert.alert('Erro', 'Telefone inválido. Informe um número fixo (10 dígitos) ou celular (11 dígitos).');
      return;
    }
    if (!emailOk) {
      Alert.alert('Erro', 'E-mail inválido. Informe um endereço de e-mail válido.');
      return;
    }
    if (cepDigits.length !== 8) {
      Alert.alert('Erro', 'CEP inválido. Informe os 8 dígitos.');
      return;
    }
    if (senha !== confirmarSenha) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }
    const forca = avaliarSenha(senha);
    if (forca.nivel === 'fraca') {
      Alert.alert('Erro', 'A senha não atende aos requisitos mínimos de segurança.');
      return;
    }
    Alert.alert('Sucesso', `Cliente "${nome}" cadastrado com sucesso!`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
    <Header />
      <Titulo title="Cadastro" />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">

        <Text style={styles.titulo}>Cadastro de Cliente</Text>

        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Dados pessoais</Text>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Nome completo"
              placeholderTextColor="#555"
              value={nome}
              onChangeText={setNome}
            />
          </View>

          <View style={[styles.inputRow, cpf.length > 0 && !cpfCompleto && styles.inputErro]}>
            <TextInput
              style={styles.input}
              placeholder="CPF"
              placeholderTextColor="#555"
              value={cpf}
              onChangeText={handleCpfChange}
              keyboardType="numeric"
              maxLength={14}
            />
            {cpf.length > 0 && (
              <Ionicons
                name={cpfCompleto ? 'checkmark-circle' : 'alert-circle-outline'}
                size={16}
                color={cpfCompleto ? '#43a047' : '#e53935'}
              />
            )}
          </View>

          <View style={[styles.inputRow, telefoneTocado && telefone.length > 0 && !telefoneOk && styles.inputErro]}>
            <TextInput
              style={styles.input}
              placeholder="Telefone  ex: (31) 98765-4321"
              placeholderTextColor="#555"
              value={telefone}
              onChangeText={handleTelefoneChange}
              onBlur={() => setTelefoneTocado(true)}
              keyboardType="phone-pad"
              maxLength={15}
            />
            {telefone.length > 0 && (
              <Ionicons
                name={telefoneOk ? 'checkmark-circle' : 'alert-circle-outline'}
                size={16}
                color={telefoneOk ? '#43a047' : '#e53935'}
              />
            )}
          </View>
          {telefoneTocado && telefone.length > 0 && !telefoneOk && (
            <Text style={styles.erroTexto}>
              Informe um número fixo (10 dígitos) ou celular (11 dígitos, iniciando com 9)
            </Text>
          )}

          <View style={[styles.inputRow, emailTocado && email.length > 0 && !emailOk && styles.inputErro]}>
            <TextInput
              style={styles.input}
              placeholder="E-mail"
              placeholderTextColor="#555"
              value={email}
              onChangeText={setEmail}
              onBlur={() => setEmailTocado(true)}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {email.length > 0 && (
              <Ionicons
                name={emailOk ? 'checkmark-circle' : 'alert-circle-outline'}
                size={16}
                color={emailOk ? '#43a047' : '#e53935'}
              />
            )}
          </View>
          {emailTocado && email.length > 0 && !emailOk && (
            <Text style={styles.erroTexto}>Informe um endereço de e-mail válido (ex: nome@dominio.com)</Text>
          )}

          <CampoSenha placeholder="Senha" value={senha} onChangeText={setSenha} mostrarForca={true} />
          <CampoSenha placeholder="Confirmar senha" value={confirmarSenha} onChangeText={setConfirmarSenha} mostrarForca={false} />
        </View>

        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Endereço</Text>

          <View style={styles.linhaDouble}>
            <View style={[styles.inputRow, styles.inputHalf]}>
              <TextInput
                style={styles.input}
                placeholder="CEP"
                placeholderTextColor="#555"
                value={cep}
                onChangeText={handleCepChange}
                keyboardType="numeric"
                maxLength={9}
              />
            </View>
            <View style={[styles.inputRow, styles.inputHalf]}>
              <TextInput
                style={styles.input}
                placeholder="Rua"
                placeholderTextColor="#555"
                value={rua}
                onChangeText={setRua}
              />
            </View>
          </View>

          <View style={styles.linhaDouble}>
            <View style={[styles.inputRow, styles.inputHalf]}>
              <TextInput
                style={styles.input}
                placeholder="Número"
                placeholderTextColor="#555"
                value={numero}
                onChangeText={setNumero}
                keyboardType="numeric"
              />
            </View>
            <View style={[styles.inputRow, styles.inputHalf]}>
              <TextInput
                style={styles.input}
                placeholder="Bairro"
                placeholderTextColor="#555"
                value={bairro}
                onChangeText={setBairro}
              />
            </View>
          </View>

          <View style={{ marginBottom: 10 }}>
            <SeletorEstado value={estado} onChange={setEstado} />
          </View>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="Cidade"
              placeholderTextColor="#555"
              value={cidade}
              onChangeText={setCidade}
            />
          </View>
        </View>

        <View style={styles.separador} />

        <TouchableOpacity style={styles.botao} onPress={handleCadastrar}>
          <Text style={styles.botaoTexto}>CADASTRAR</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginTexto}>
            Já tem conta? <Text style={styles.loginLink}>Entrar</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f0f0f0' },
  container: { padding: 16, paddingTop: 16, flexGrow: 1 },
  voltarBtn: { marginBottom: 4 },
  voltarTexto: { fontSize: 15, color: '#333' },
  titulo: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#111', marginBottom: 20 },
  secao: { backgroundColor: '#e0e0e0', borderRadius: 12, padding: 16, marginBottom: 16 },
  secaoTitulo: { fontSize: 14, color: '#555', marginBottom: 12 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#b0b0b0',
    borderRadius: 20, paddingHorizontal: 14, marginBottom: 10, height: 44, flex: 1,
  },
  inputErro: {
    borderWidth: 1.5,
    borderColor: '#e53935',
  },
  input: { flex: 1, fontSize: 14, color: '#222', paddingVertical: 0 },
  eyeBtn: { justifyContent: 'center', alignItems: 'center', paddingLeft: 6 },
  linhaDouble: { flexDirection: 'row', gap: 10 },
  inputHalf: { flex: 1 },
  separador: { borderTopWidth: 1, borderColor: '#ccc', marginVertical: 16 },
  botao: { backgroundColor: '#d6d6d6', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 16 },
  botaoTexto: { color: '#333', fontSize: 15, fontWeight: 'bold', letterSpacing: 1 },
  loginTexto: { textAlign: 'center', fontSize: 14, color: '#333', marginBottom: 24 },
  loginLink: { fontWeight: 'bold' },
  erroTexto: { fontSize: 11, color: '#e53935', marginTop: -6, marginBottom: 6, paddingHorizontal: 14 },
  forcaContainer: { paddingHorizontal: 4, marginTop: 2, marginBottom: 2 },
  forcaBarraFundo: { height: 6, backgroundColor: '#ccc', borderRadius: 4, overflow: 'hidden', marginBottom: 4 },
  forcaBarraPreenchimento: { height: 6, borderRadius: 4 },
  forcaLabel: { fontSize: 12, fontWeight: '600', marginBottom: 6 },
  requisitosGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  requisitoItem: { flexDirection: 'row', alignItems: 'center', gap: 3, marginRight: 8, marginBottom: 2 },
  requisitoTexto: { fontSize: 11, color: '#999' },
  requisitoOk: { color: '#43a047' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalContainer: {
    backgroundColor: '#f5f5f5', borderTopLeftRadius: 20, borderTopRightRadius: 20,
    maxHeight: '70%', paddingBottom: 24,
  },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, paddingVertical: 16,
    borderBottomWidth: 1, borderColor: '#ddd',
  },
  modalTitulo: { fontSize: 16, fontWeight: '600', color: '#222' },
  modalItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 13, paddingHorizontal: 20,
  },
  modalItemSelecionado: { backgroundColor: '#e8f5e9' },
  modalItemSigla: { fontSize: 14, fontWeight: '700', color: '#444', width: 36 },
  modalItemNome: { fontSize: 14, color: '#333' },
  modalItemTextoSelecionado: { color: '#2e7d32' },
  modalSeparador: { height: 1, backgroundColor: '#e0e0e0', marginHorizontal: 20 },
});