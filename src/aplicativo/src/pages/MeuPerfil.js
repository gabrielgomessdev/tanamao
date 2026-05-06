import React, { useState } from 'react';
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

import Titulo from '../components/Titulo';
import Header from '../components/Header';
import BotaoOpcoes from '../components/BotaoOpcoes';

const MeuPerfil = () => {
  const navigation = useNavigation();
  const [modal, setModal] = useState(null);
  const tipoUser = 'prestador';

  const [nome, setNome] = useState('Nome');
  const [telefone, setTelefone] = useState('(31) 9 0000-0000');
  const [email, setEmail] = useState('email@pucminas.br');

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
      navigation.navigate('');
    } else {
      navigation.navigate('');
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
          <Text style={styles.infoSecundaria}>Tipo de usuário - Cidade/UF</Text>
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

      <TouchableOpacity style={styles.logout}>
        <MaterialCommunityIcons name="logout" size={16} color="#fff" />
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>

      <Modal visible={!!modal} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            {modal === 'dados' && (
              <>
                <Text style={styles.title}>Dados pessoais</Text>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>Nome</Text>
                  <TextInput
                    style={styles.input}
                    value={nome}
                    onChangeText={setNome}
                  />
                </View>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>Telefone</Text>
                  <TextInput
                    style={styles.input}
                    value={telefone}
                    onChangeText={setTelefone}
                  />
                </View>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>CEP</Text>
                  <TextInput
                    style={styles.input}
                    value={cep}
                    onChangeText={setCep}
                  />
                </View>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>Rua</Text>
                  <TextInput
                    style={styles.input}
                    value={rua}
                    onChangeText={setRua}
                  />
                </View>

                <View style={styles.row}>
                  <View style={styles.field}>
                    <Text style={styles.label}>Número</Text>
                    <TextInput
                      style={styles.input}
                      value={numero}
                      onChangeText={setNumero}
                    />
                  </View>

                  <View style={[styles.field, { marginRight: 0 }]}>
                    <Text style={styles.label}>Bairro</Text>
                    <TextInput
                      style={styles.input}
                      value={bairro}
                      onChangeText={setBairro}
                    />
                  </View>
                </View>

                <View style={styles.row}>
                  <View style={styles.field}>
                    <Text style={styles.label}>Cidade</Text>
                    <TextInput
                      style={styles.input}
                      value={cidade}
                      onChangeText={setCidade}
                    />
                  </View>

                  <View style={[styles.field, { marginRight: 0 }]}>
                    <Text style={styles.label}>UF</Text>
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
                <Text style={styles.title}>Alterar e-mail</Text>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>Digite o novo e-mail</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                />
                <Text style={styles.aviso}>
                  Será necessário confirmar no novo e-mail
                </Text>
              </View>
              </>
            )}

            {modal === 'senha' && (
              <>
                <Text style={styles.title}>Alterar senha</Text>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>Digite sua senha atual</Text>
                <TextInput
                  style={styles.input}
                  secureTextEntry
                  value={senhaAtual}
                  onChangeText={setSenhaAtual}
                />
                </View>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>Digite sua nova senha</Text>
                <TextInput
                  style={styles.input}
                  secureTextEntry
                  value={novaSenha}
                  onChangeText={setNovaSenha}
                />
                </View>
              </>
            )}

            {modal === 'excluir' && (
              <>
                <Text style={[styles.title, { color: '#c62828' }]}>
                  Excluir conta
                </Text>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>Digite sua senha para confirmar</Text>
                <TextInput
                  style={styles.input}
                  secureTextEntry
                  value={senhaExclusao}
                  onChangeText={setSenhaExclusao}
                />
                </View>

                <Text style={styles.aviso}>
                  Essa ação é permanente e não poderá ser desfeita.
                </Text>
              </>
            )}

            {modal === 'suporte' && (
              <>
                <Text style={styles.title}>Fale conosco</Text>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>Digite seu nome</Text>
                <TextInput
                  style={styles.input}
                  value={nome}
                  onChangeText={setNome}
                />
                </View>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>Digite seu e-mail</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                />
                </View>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>Digite o assunto</Text>
                <TextInput
                  style={styles.input}
                  value={assunto}
                  onChangeText={setAssunto}
                />
                </View>

                <View style={styles.fieldFull}>
                  <Text style={styles.label}>Escreva sua mensagem</Text>
                <TextInput
                  style={[styles.input, { height: 100 }]}
                  multiline
                  value={mensagem}
                  onChangeText={setMensagem}
                />
                </View>
              </>
            )}

            <View style={styles.modalBtns}>
              <Button onPress={() => setModal(null)}>Cancelar</Button>
              <Button onPress={salvar}>Salvar</Button>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default MeuPerfil;

const styles = StyleSheet.create({
  container: { 
    padding: 15 
 },

  perfilBox: { 
    alignItems: 'center', 
    marginBottom: 20 
  },

  nome: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginTop: 10, 
    color: '#000' 
  },

  info: { 
    fontSize: 13, 
    color: '#444' 
  },

  infoSecundaria: { 
    fontSize: 12, 
    color: '#777' 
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
    alignItems: 'center' 
  },

  avaliacaodataValor: { 
    fontSize: 16, 
    fontWeight: 'bold' 
  },

  avaliacaodataLabel: { 
    fontSize: 12, 
    color: '#777' 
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
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modal: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },

  title: { 
    fontWeight: 'bold', 
    marginBottom: 15, 
    color: '#000' 
  },

  input: {
    backgroundColor: '#D9D9D9',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    color: '#000',
  },

  aviso: { 
    fontSize: 12, 
    color: '#777', 
    marginBottom: 10 
  },

  row: { 
    flexDirection: 'row' 
  },

  modalBtns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  field: { 
    flex: 1, 
    marginRight: 10 
  },

  fieldFull: { 
    marginBottom: 10 
  },

  label: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#000',
  },
});
