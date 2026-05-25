import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';

import { Avatar, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import Titulo from '../components/Titulo';
import Header from '../components/Header';
import BotaoOpcoes from '../components/BotaoOpcoes';

const MeuPerfil = () => {
  const navigation = useNavigation();
  const [modal, setModal] = useState(null);
  const [tipoUser, setTipoUser] = useState('');

  const [nome, setNome] = useState('Nome');
  const [telefone, setTelefone] = useState('(31) 9 0000-0000');
  const [email, setEmail] = useState('email@pucminas.br');

  useEffect(() => {
    const carregarDados = async () => {
      const storage = await AsyncStorage.getItem('@usuario');
      if (storage) {
        const user = JSON.parse(storage);
        setNome(user.nome || user.email.split('@')[0]);
        setEmail(user.email);
        setTipoUser(user.tipo);
      }
    };
    carregarDados();
  }, []);

  const handleLogout = () => {
    Alert.alert('Sair', 'Deseja realmente sair da conta?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sair',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('@usuario');
          navigation.replace('Login');
        },
      },
    ]);
  };

  const dadosPerfil = {
    avaliacao: 0.0,
    dataCadastro: '2026-05-06',
  };

  const formatarData = (data) => new Date(data).toLocaleDateString('pt-BR');

  const [cep, setCep] = useState('30535-901');
  const [rua, setRua] = useState('R. Dom José Gaspar');
  const [numero, setNumero] = useState('500');
  const [bairro, setBairro] = useState('Coração Eucarístico');
  const [cidade, setCidade] = useState('Belo Horizonte');
  const [uf, setUf] = useState('Minas Gerais');

  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');

  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');

  const [senhaExclusao, setSenhaExclusao] = useState('');

  const validarEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const salvar = () => {
    if (modal === 'email') {
      if (!validarEmail(email)) return Alert.alert('E-mail inválido');
    }

    if (modal === 'senha') {
      if (!senhaAtual || !novaSenha)
        return Alert.alert('Preencha todos os campos');
    }

    if (modal === 'suporte') {
      if (!nome || !email || !assunto || !mensagem) {
        return Alert.alert('Preencha todos os campos');
      }

      if (!validarEmail(email)) {
        return Alert.alert('E-mail inválido');
      }
    }

    if (modal === 'excluir') {
      if (!senhaExclusao) {
        return Alert.alert('Digite sua senha para confirmar');
      }

      Alert.alert(
        'Excluir conta',
        'Tem certeza que deseja excluir sua conta?',
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Excluir',
            style: 'destructive',
            onPress: () => {
              console.log('Conta excluída com senha:', senhaExclusao);
              setSenhaExclusao('');
              setModal(null);
              Alert.alert('Conta excluída com sucesso');
            },
          },
        ]
      );

      return;
    }

    setModal(null);
  };

  const irParaSolicitacoes = () => {
    if (tipoUser === 'prestador') {
      navigation.navigate('Solicitacoes');
    } else {
      navigation.navigate('SolicitacoesFeitas');
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Header mostrarVoltar />
      <Titulo title="Meu perfil" />

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.perfilBox}>
          <View>
            <Avatar.Image size={90} source={require('../images/shop.jpg')} />
            <TouchableOpacity style={styles.editIcon}>
              <Text style={{ color: '#fff', fontSize: 10 }}>✏️</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.nome}>{nome}</Text>
          <Text style={styles.info}>{email}</Text>
          <Text style={styles.infoSecundaria}>{tipoUser === 'prestador' ? 'Prestador' : 'Cliente'} - Cidade/UF</Text>
        </View>

        <View style={styles.avaliacaodata}>
          <View style={styles.avaliacaodataItem}>
            <Text style={styles.avaliacaodataValor}>
              ⭐ {dadosPerfil.avaliacao.toFixed(1)}
            </Text>
            <Text style={styles.avaliacaodataLabel}>Avaliação</Text>
          </View>

          <View style={styles.avaliacaodataItem}>
            <Text style={styles.avaliacaodataValor}>
              {formatarData(dadosPerfil.dataCadastro)}
            </Text>
            <Text style={styles.avaliacaodataLabel}>Membro desde</Text>
          </View>
        </View>

        <BotaoOpcoes
          titulo="Dados cadastrais"
          opcoes={[
            {
              label: 'Alterar dados pessoais',
              onPress: () => setModal('dados'),
            },
            { label: 'Alterar e-mail', onPress: () => setModal('email') },
            { label: 'Alterar senha', onPress: () => setModal('senha') },
          ]}
        />

        <BotaoOpcoes
          titulo="Minhas solicitações"
          opcoes={[{ label: 'Ver solicitações', onPress: irParaSolicitacoes }]}
        />

        <BotaoOpcoes
          titulo="Suporte"
          opcoes={[
            { label: 'Fale conosco', onPress: () => setModal('suporte') },
            { label: 'Excluir conta', onPress: () => setModal('excluir') },
          ]}
        />

        <View style={{ height: 100 }} />
      </ScrollView>

      <TouchableOpacity style={styles.logout} onPress={handleLogout}>
        <MaterialCommunityIcons name="logout" size={16} color="#fff" />
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>

      <Modal visible={!!modal} transparent animationType="fade">
        <View style={styles.overlay}>
          <ScrollView
            contentContainerStyle={{
              flexGrow: 1,
              justifyContent: 'center',
            }}
            showsVerticalScrollIndicator={false}>
            <View style={styles.modal}>
              {modal === 'dados' && (
                <>
                  <Text style={styles.title}>
                    Dados pessoais
                  </Text>

                  <Text style={styles.subtitle}>
                    Atualize suas informações
                    cadastrais.
                  </Text>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      Nome
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={nome}
                      onChangeText={setNome}
                    />
                  </View>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      Telefone
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={telefone}
                      onChangeText={setTelefone}
                    />
                  </View>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      CEP
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={cep}
                      onChangeText={setCep}
                    />
                  </View>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      Rua
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={rua}
                      onChangeText={setRua}
                    />
                  </View>

                  <View style={styles.row}>
                    <View style={styles.field}>
                      <Text style={styles.label}>
                        Número
                      </Text>

                      <TextInput
                        style={styles.input}
                        value={numero}
                        onChangeText={setNumero}
                      />
                    </View>

                    <View style={styles.field}>
                      <Text style={styles.label}>
                        Bairro
                      </Text>

                      <TextInput
                        style={styles.input}
                        value={bairro}
                        onChangeText={setBairro}
                      />
                    </View>
                  </View>

                  <View style={styles.row}>
                    <View style={styles.field}>
                      <Text style={styles.label}>
                        Cidade
                      </Text>

                      <TextInput
                        style={styles.input}
                        value={cidade}
                        onChangeText={setCidade}
                      />
                    </View>

                    <View style={styles.field}>
                      <Text style={styles.label}>
                        UF
                      </Text>

                      <TextInput
                        style={styles.input}
                        value={uf}
                        onChangeText={setUf}
                      />
                    </View>
                  </View>
                </>
              )}

              {modal === 'email' && (
                <>
                  <Text style={styles.title}>
                    Alterar e-mail
                  </Text>

                  <Text style={styles.subtitle}>
                    Informe seu novo endereço de
                    e-mail.
                  </Text>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      Novo e-mail
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={email}
                      onChangeText={setEmail}
                    />

                    <Text style={styles.aviso}>
                      Será necessário confirmar no
                      novo e-mail.
                    </Text>
                  </View>
                </>
              )}

              {modal === 'senha' && (
                <>
                  <Text style={styles.title}>
                    Alterar senha
                  </Text>

                  <Text style={styles.subtitle}>
                    Atualize sua senha de acesso.
                  </Text>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      Senha atual
                    </Text>

                    <TextInput
                      style={styles.input}
                      secureTextEntry
                      value={senhaAtual}
                      onChangeText={setSenhaAtual}
                    />
                  </View>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      Nova senha
                    </Text>

                    <TextInput
                      style={styles.input}
                      secureTextEntry
                      value={novaSenha}
                      onChangeText={setNovaSenha}
                    />
                  </View>
                </>
              )}

              {modal === 'suporte' && (
                <>
                  <Text style={styles.title}>
                    Fale conosco
                  </Text>

                  <Text style={styles.subtitle}>
                    Envie sua dúvida ou solicitação.
                  </Text>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      Nome
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={nome}
                      onChangeText={setNome}
                    />
                  </View>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      E-mail
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={email}
                      onChangeText={setEmail}
                    />
                  </View>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      Assunto
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={assunto}
                      onChangeText={setAssunto}
                    />
                  </View>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      Mensagem
                    </Text>

                    <TextInput
                      style={[
                        styles.input,
                        { height: 110 },
                      ]}
                      multiline
                      textAlignVertical="top"
                      value={mensagem}
                      onChangeText={setMensagem}
                    />
                  </View>
                </>
              )}

              {modal === 'excluir' && (
                <>
                  <Text
                    style={[
                      styles.title,
                      { color: '#DC2626' },
                    ]}>
                    Excluir conta
                  </Text>

                  <Text style={styles.subtitle}>
                    Essa ação é permanente e não
                    poderá ser desfeita.
                  </Text>

                  <View style={styles.fieldFull}>
                    <Text style={styles.label}>
                      Confirme sua senha
                    </Text>

                    <TextInput
                      style={styles.input}
                      secureTextEntry
                      value={senhaExclusao}
                      onChangeText={
                        setSenhaExclusao
                      }
                    />
                  </View>
                </>
              )}

              <View style={styles.modalBtns}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.botaoCancelar}
                  onPress={() => setModal(null)}>
                  <Text style={styles.textoCancelar}>
                    Cancelar
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  style={
                    modal === 'excluir'
                      ? styles.botaoExcluir
                      : styles.botaoSalvar
                  }
                  onPress={salvar}>
                  <Text
                    style={
                      modal === 'excluir'
                        ? styles.textoExcluir
                        : styles.textoSalvar
                    }>
                    {modal === 'excluir'
                      ? 'Excluir'
                      : 'Salvar'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

export default MeuPerfil;

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },

  perfilBox: {
    alignItems: 'center',
    marginBottom: 20,
  },

  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#000',
  },

  info: {
    fontSize: 13,
    color: '#444',
  },

  infoSecundaria: {
    fontSize: 12,
    color: '#777',
  },

  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#093A6B',
    borderRadius: 10,
    padding: 4,
  },

  avaliacaodata: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },

  avaliacaodataItem: {
    alignItems: 'center',
  },

  avaliacaodataValor: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  avaliacaodataLabel: {
    fontSize: 12,
    color: '#777',
  },

  logout: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    backgroundColor: '#093A6B',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },

  logoutText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
    marginLeft: 6,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.45)',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },

  modal: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 22,
    alignSelf: 'center',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 21,
    marginBottom: 20,
  },

  row: {
    flexDirection: 'row',
    gap: 12,
  },

  field: {
    flex: 1,
  },

  fieldFull: {
    marginBottom: 14,
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 8,
  },

  input: {
    minHeight: 52,
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#1E293B',
    fontSize: 14,
  },

  aviso: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 8,
  },

  modalBtns: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 24,
  },

  botaoCancelar: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoCancelar: {
    color: '#475569',
    fontSize: 14,
    fontWeight: 'bold',
  },

  botaoSalvar: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoSalvar: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },

  botaoExcluir: {
    flex: 1,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#DC2626',
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoExcluir: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});