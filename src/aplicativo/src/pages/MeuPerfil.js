import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import axios from 'axios';

import { Avatar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import {
  MaterialCommunityIcons,
  Ionicons,
} from '@expo/vector-icons';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

import HomeHeader from '../components/home/HomeHeader';
import BotaoOpcoes from '../components/BotaoOpcoes';

import {
  atualizarPerfil,
  atualizarFotoPerfil,
} from '../services/perfilService';
import { API_URL } from '../services/api';

import { formatarTelefone } from '../services/utils';

const MeuPerfil = () => {
  const navigation = useNavigation();

  const [modal, setModal] = useState(null);

  const [avaliacao, setAvaliacao] = useState(0);

  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmarNovaSenha, setConfirmarNovaSenha] =
    useState('');

  const [mostrarSenhaAtual, setMostrarSenhaAtual] =
    useState(false);

  const [mostrarNovaSenha, setMostrarNovaSenha] =
    useState(false);

  const [
    mostrarConfirmarSenha,
    setMostrarConfirmarSenha,
  ] = useState(false);

  const [
    mostrarSenhaExclusao,
    setMostrarSenhaExclusao,
  ] = useState(false);

  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');

  const [senhaExclusao, setSenhaExclusao] =
    useState('');

  const [usuario, setUsuario] = useState({
    nome: '',
    telefone: '',
    email: '',
    senha: '',
    tipo: '',
    data_cadastro: '',
    foto: '',
    cpf: '',
    cnpj: '',
    endereco: {
      cep: '',
      rua: '',
      numero: '',
      bairro: '',
      cidade: '',
      uf: '',
    },
  });

  useEffect(() => {
    carregarDados();
  }, []);

  const carregarDados = async () => {
    try {
      const storage =
        await AsyncStorage.getItem('@usuario');

      if (!storage) {
        navigation.replace('Login');
        return;
      }

      const userLogado = JSON.parse(storage);

      const responseUsuario = await axios.get(
        `${API_URL}/usuarios/${userLogado.id}`
      );

      const usuarioBase = responseUsuario.data;

      let dadosComplementares = {};

      if (usuarioBase.tipo === 'cliente') {
        const responseCliente = await axios.get(
          `${API_URL}/clientes?id_usuario=${usuarioBase.id}`
        );

        dadosComplementares =
          responseCliente.data[0] || {};
      }

      if (usuarioBase.tipo === 'prestador') {
        const responsePrestador = await axios.get(
          `${API_URL}/prestadores?id_usuario=${usuarioBase.id}`
        );

        dadosComplementares =
          responsePrestador.data[0] || {};
      }

      const responseSolicitacoes = await axios.get(
        `${API_URL}/solicitacoesServico`
      );

      const solicitacoes = responseSolicitacoes.data;

      let soma = 0;
      let quantidade = 0;

      if (usuarioBase.tipo === 'prestador') {
        solicitacoes.forEach((solicitacao) => {
          if (
            solicitacao.status === 'finalizado' &&
            solicitacao.id_prestador === usuarioBase.id &&
            solicitacao.avaliacao_cliente != null
          ) {
            soma += Number(
              solicitacao.avaliacao_cliente
            );

            quantidade++;
          }
        });
      } else {
        solicitacoes.forEach((solicitacao) => {
          if (
            solicitacao.status === 'finalizado' &&
            solicitacao.id_cliente === usuarioBase.id &&
            solicitacao.avaliacao_prestador != null
          ) {
            soma += Number(
              solicitacao.avaliacao_prestador
            );

            quantidade++;
          }
        });
      }

      setAvaliacao(
        quantidade > 0
          ? soma / quantidade
          : 0
      );

      setUsuario({
        nome: usuarioBase.nome || '',
        telefone: usuarioBase.telefone || '',
        email: usuarioBase.email || '',
        senha: usuarioBase.senha || '',
        tipo: usuarioBase.tipo || '',
        data_cadastro:
          usuarioBase.data_cadastro || '',
        foto: dadosComplementares.foto || '',
        cpf: dadosComplementares.cpf || '',
        cnpj: dadosComplementares.cnpj || '',

        endereco: {
          cep: dadosComplementares.cep || '',
          rua: dadosComplementares.rua || '',
          numero:
            dadosComplementares.numero || '',
          bairro:
            dadosComplementares.bairro || '',
          cidade:
            dadosComplementares.cidade || '',
          uf:
            dadosComplementares.estado ||
            dadosComplementares.uf ||
            '',
        },
      });

    } catch (error) {

      Alert.alert(
        'Erro',
        'Não foi possível carregar o perfil'
      );
    }
  };

  const formatarData = (data) => {
    if (!data) return 'Não informado';

    try {
      return new Date(data).toLocaleDateString(
        'pt-BR'
      );
    } catch {
      return 'Não informado';
    }
  };

  const validarEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Deseja realmente sair da conta?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem(
              '@usuario'
            );

            navigation.replace('Login');
          },
        },
      ]
    );
  };

  const selecionarImagem = async () => {
    try {
      const permissao =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissao.granted) {
        Alert.alert(
          'Permissão necessária',
          'Permita o acesso à galeria.'
        );
        return;
      }

      const resultado =
        await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.7,
        });

      if (resultado.canceled) return;

      const asset = resultado.assets?.[0];

      if (!asset?.uri) {
        Alert.alert('Erro', 'Imagem inválida.');
        return;
      }

      const imagemUri = asset.uri;

      const storage = await AsyncStorage.getItem('@usuario');
      if (!storage) return;

      const userLogado = JSON.parse(storage);

      await atualizarFotoPerfil(
        userLogado.id,
        userLogado.tipo,
        imagemUri
      );

      const usuarioAtualizado = {
        ...userLogado,
        foto: imagemUri,
      };

      await AsyncStorage.setItem(
        '@usuario',
        JSON.stringify(usuarioAtualizado)
      );

      setUsuario((prev) => ({
        ...prev,
        foto: imagemUri,
      }));

      Alert.alert('Sucesso', 'Foto atualizada com sucesso');
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível atualizar a foto'
      );
    }
  };

  const formatarCEP = (value) => {
    return value
      .replace(/\D/g, '')
      .replace(/^(\d{5})(\d)/, '$1-$2')
      .slice(0, 9);
  };

  const buscarCEP = async (cepDigitado) => {
    try {
      const cepLimpo = cepDigitado.replace(
        /\D/g,
        ''
      );

      if (cepLimpo.length !== 8) {
        return;
      }

      const response = await axios.get(
        `https://viacep.com.br/ws/${cepLimpo}/json/`
      );

      const data = response.data;

      if (data.erro) {
        Alert.alert('CEP não encontrado');
        return;
      }

      setUsuario((prev) => ({
        ...prev,
        endereco: {
          ...prev.endereco,
          cep: formatarCEP(cepDigitado),
          rua: data.logradouro || '',
          bairro: data.bairro || '',
          cidade: data.localidade || '',
          uf: data.uf || '',
        },
      }));
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível buscar o CEP'
      );
    }
  };

  const alterarSenha = async () => {
    try {
      if (
        !senhaAtual ||
        !novaSenha ||
        !confirmarNovaSenha
      ) {
        Alert.alert(
          'Erro',
          'Preencha todos os campos'
        );

        return;
      }

      if (senhaAtual !== usuario.senha) {
        Alert.alert(
          'Erro',
          'Senha atual incorreta'
        );

        return;
      }

      if (novaSenha.length < 6) {
        Alert.alert(
          'Erro',
          'A nova senha deve ter no mínimo 6 caracteres'
        );

        return;
      }

      if (novaSenha !== confirmarNovaSenha) {
        Alert.alert(
          'Erro',
          'As senhas não coincidem'
        );

        return;
      }

      const storage =
        await AsyncStorage.getItem('@usuario');

      const userLogado = JSON.parse(storage);

      await axios.patch(
        `${API_URL}/usuarios/${userLogado.id}`,
        {
          senha: novaSenha,
        }
      );

      const usuarioAtualizado = {
        ...userLogado,
        senha: novaSenha,
      };

      await AsyncStorage.setItem(
        '@usuario',
        JSON.stringify(usuarioAtualizado)
      );

      setUsuario((prev) => ({
        ...prev,
        senha: novaSenha,
      }));

      setSenhaAtual('');
      setNovaSenha('');
      setConfirmarNovaSenha('');

      setModal(null);

      Alert.alert(
        'Sucesso',
        'Senha alterada com sucesso'
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível alterar a senha'
      );
    }
  };

  const excluirConta = async () => {
    try {
      if (!senhaExclusao) {
        Alert.alert(
          'Erro',
          'Digite sua senha'
        );

        return;
      }

      if (senhaExclusao !== usuario.senha) {
        Alert.alert(
          'Erro',
          'Senha incorreta'
        );

        return;
      }

      Alert.alert(
        'Excluir conta',
        'Tem certeza que deseja excluir sua conta?',
        [
          {
            text: 'Cancelar',
            style: 'cancel',
          },
          {
            text: 'Excluir',
            style: 'destructive',
            onPress: async () => {
              const storage =
                await AsyncStorage.getItem(
                  '@usuario'
                );

              const userLogado =
                JSON.parse(storage);

              await axios.delete(
                `${API_URL}/usuarios/${userLogado.id}`
              );

              await AsyncStorage.removeItem(
                '@usuario'
              );

              setModal(null);

              Alert.alert(
                'Conta excluída com sucesso'
              );

              navigation.replace('Login');
            },
          },
        ]
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível excluir a conta'
      );
    }
  };

  const salvar = async () => {
    try {
      if (modal === 'email') {
        if (!validarEmail(usuario.email)) {
          Alert.alert(
            'Erro',
            'Digite um e-mail válido'
          );

          return;
        }
      }

      if (modal === 'senha') {
        alterarSenha();
        return;
      }

      if (modal === 'suporte') {
        if (!assunto || !mensagem) {
          Alert.alert(
            'Erro',
            'Preencha todos os campos'
          );

          return;
        }

        console.log({
          nome: usuario.nome,
          email: usuario.email,
          assunto,
          mensagem,
        });

        setAssunto('');
        setMensagem('');
        setModal(null);

        Alert.alert(
          'Suporte',
          'Mensagem enviada com sucesso'
        );

        return;
      }

      if (modal === 'excluir') {
        excluirConta();
        return;
      }

      const storage =
        await AsyncStorage.getItem('@usuario');

      const userLogado = JSON.parse(storage);

      await atualizarPerfil(
        userLogado.id,
        usuario
      );

      const usuarioAtualizado = {
        ...userLogado,
        ...usuario,
      };

      await AsyncStorage.setItem(
        '@usuario',
        JSON.stringify(usuarioAtualizado)
      );

      setModal(null);

      Alert.alert(
        'Sucesso',
        'Perfil atualizado com sucesso'
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível atualizar o perfil'
      );
    }
  };

  const irParaSolicitacoes = () => {
    if (usuario.tipo === 'prestador') {
      navigation.navigate('Solicitacoes');
    } else {
      navigation.navigate(
        'SolicitacoesFeitas'
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.fixedHeader}>
        <View style={styles.headerContent}>
          <HomeHeader mostrarVoltar />
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            Meu Perfil
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.perfilBox}>
          <View>
            <Avatar.Image
              size={90}
              source={
                usuario.foto
                  ? { uri: usuario.foto }
                  : require('../images/shop.jpg')
              }
            />

            <TouchableOpacity
              style={styles.editIcon}
              onPress={selecionarImagem}
            >
              <Text style={styles.editText}>
                ✏️
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.nome}>
            {usuario.nome ||
              'Dados não encontrados'}
          </Text>

          <Text style={styles.info}>
            {usuario.email ||
              'Dados não encontrados'}
          </Text>

          <Text style={styles.infoSecundaria}>
            {usuario.tipo === 'prestador'
              ? 'Prestador'
              : 'Cliente'}
            {' • '}
            {usuario.endereco.cidade
              ? `${usuario.endereco.cidade}/${usuario.endereco.uf}`
              : 'Cidade/UF'}
          </Text>
        </View>

        <View style={styles.avaliacaodata}>
          <View
            style={styles.avaliacaodataItem}
          >
            <Text
              style={
                styles.avaliacaodataValor
              }
            >
              ⭐ {avaliacao.toFixed(1)}
            </Text>

            <Text
              style={
                styles.avaliacaodataLabel
              }
            >
              Avaliação
            </Text>
          </View>

          <View
            style={styles.avaliacaodataItem}
          >
            <Text
              style={
                styles.avaliacaodataValor
              }
            >
              {formatarData(
                usuario.data_cadastro
              )}
            </Text>

            <Text
              style={
                styles.avaliacaodataLabel
              }
            >
              Membro desde
            </Text>
          </View>
        </View>

        <BotaoOpcoes
          titulo="Dados cadastrais"
          opcoes={[
            {
              label:
                'Alterar dados pessoais',
              onPress: () =>
                setModal('dados'),
            },
            {
              label: 'Alterar e-mail',
              onPress: () =>
                setModal('email'),
            },
            {
              label: 'Alterar senha',
              onPress: () =>
                setModal('senha'),
            },
          ]}
        />

        <BotaoOpcoes
          titulo="Minhas solicitações"
          opcoes={[
            {
              label: 'Ver solicitações',
              onPress:
                irParaSolicitacoes,
            },
          ]}
        />

        <BotaoOpcoes
          titulo="Suporte"
          opcoes={[
            {
              label: 'Fale conosco',
              onPress: () =>
                setModal('suporte'),
            },
            {
              label: 'Excluir conta',
              onPress: () =>
                setModal('excluir'),
            },
          ]}
        />

        <TouchableOpacity
          style={styles.logout}
          onPress={handleLogout}
        >
          <MaterialCommunityIcons
            name="logout"
            size={18}
            color="#fff"
          />

          <Text style={styles.logoutText}>
            Sair
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={!!modal}
        transparent
        animationType="fade"
      >
        <KeyboardAvoidingView
          behavior={
            Platform.OS === 'ios'
              ? 'padding'
              : undefined
          }
          style={styles.overlay}
        >
          <ScrollView
            contentContainerStyle={
              styles.modalScroll
            }
            showsVerticalScrollIndicator={
              false
            }
          >
            <View style={styles.modal}>
              {modal === 'dados' && (
                <>
                  <Text
                    style={styles.modalTitle}
                  >
                    Dados pessoais
                  </Text>

                  <Text
                    style={styles.subtitle}
                  >
                    Atualize suas
                    informações.
                  </Text>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      Nome
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={usuario.nome}
                      onChangeText={(
                        text
                      ) =>
                        setUsuario({
                          ...usuario,
                          nome: text,
                        })
                      }
                    />
                  </View>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      Telefone
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={
                        usuario.telefone
                      }
                      keyboardType="phone-pad"
                      onChangeText={(
                        text
                      ) =>
                        setUsuario({
                          ...usuario,
                          telefone:
                            formatarTelefone(
                              text
                            ),
                        })
                      }
                    />
                  </View>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      CEP
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={
                        usuario.endereco
                          .cep
                      }
                      keyboardType="numeric"
                      maxLength={9}
                      onChangeText={(
                        text
                      ) => {
                        const cep =
                          formatarCEP(
                            text
                          );

                        setUsuario(
                          (
                            prev
                          ) => ({
                            ...prev,
                            endereco: {
                              ...prev.endereco,
                              cep,
                            },
                          })
                        );

                        if (
                          cep.replace(
                            /\D/g,
                            ''
                          ).length === 8
                        ) {
                          buscarCEP(
                            cep
                          );
                        }
                      }}
                    />
                  </View>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      Rua
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={
                        usuario.endereco
                          .rua
                      }
                      onChangeText={(
                        text
                      ) =>
                        setUsuario({
                          ...usuario,
                          endereco: {
                            ...usuario.endereco,
                            rua: text,
                          },
                        })
                      }
                    />
                  </View>

                  <View style={styles.row}>
                    <View
                      style={styles.field}
                    >
                      <Text
                        style={
                          styles.label
                        }
                      >
                        Número
                      </Text>

                      <TextInput
                        style={
                          styles.input
                        }
                        value={
                          usuario.endereco
                            .numero
                        }
                        onChangeText={(
                          text
                        ) =>
                          setUsuario({
                            ...usuario,
                            endereco: {
                              ...usuario.endereco,
                              numero:
                                text,
                            },
                          })
                        }
                      />
                    </View>

                    <View
                      style={styles.field}
                    >
                      <Text
                        style={
                          styles.label
                        }
                      >
                        Bairro
                      </Text>

                      <TextInput
                        style={
                          styles.input
                        }
                        value={
                          usuario.endereco
                            .bairro
                        }
                        onChangeText={(
                          text
                        ) =>
                          setUsuario({
                            ...usuario,
                            endereco: {
                              ...usuario.endereco,
                              bairro:
                                text,
                            },
                          })
                        }
                      />
                    </View>
                  </View>

                  <View style={styles.row}>
                    <View
                      style={styles.field}
                    >
                      <Text
                        style={
                          styles.label
                        }
                      >
                        Cidade
                      </Text>

                      <TextInput
                        style={
                          styles.input
                        }
                        value={
                          usuario.endereco
                            .cidade
                        }
                        onChangeText={(
                          text
                        ) =>
                          setUsuario({
                            ...usuario,
                            endereco: {
                              ...usuario.endereco,
                              cidade:
                                text,
                            },
                          })
                        }
                      />
                    </View>

                    <View
                      style={styles.field}
                    >
                      <Text
                        style={
                          styles.label
                        }
                      >
                        UF
                      </Text>

                      <TextInput
                        style={
                          styles.input
                        }
                        value={
                          usuario.endereco
                            .uf
                        }
                        maxLength={2}
                        onChangeText={(
                          text
                        ) =>
                          setUsuario({
                            ...usuario,
                            endereco: {
                              ...usuario.endereco,
                              uf: text.toUpperCase(),
                            },
                          })
                        }
                      />
                    </View>
                  </View>
                </>
              )}

              {modal === 'email' && (
                <>
                  <Text
                    style={styles.modalTitle}
                  >
                    Alterar e-mail
                  </Text>

                  <Text
                    style={styles.subtitle}
                  >
                    Informe seu novo
                    e-mail.
                  </Text>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      Novo e-mail
                    </Text>

                    <TextInput
                      style={styles.input}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      value={usuario.email}
                      onChangeText={(
                        text
                      ) =>
                        setUsuario({
                          ...usuario,
                          email: text,
                        })
                      }
                    />
                  </View>
                </>
              )}

              {modal === 'senha' && (
                <>
                  <Text
                    style={styles.modalTitle}
                  >
                    Alterar senha
                  </Text>

                  <Text
                    style={styles.subtitle}
                  >
                    Atualize sua senha.
                  </Text>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      Senha atual
                    </Text>

                    <View
                      style={
                        styles.inputContainer
                      }
                    >
                      <TextInput
                        style={
                          styles.inputSenha
                        }
                        secureTextEntry={
                          !mostrarSenhaAtual
                        }
                        value={senhaAtual}
                        onChangeText={
                          setSenhaAtual
                        }
                      />

                      <TouchableOpacity
                        onPress={() =>
                          setMostrarSenhaAtual(
                            !mostrarSenhaAtual
                          )
                        }
                      >
                        <Ionicons
                          name={
                            mostrarSenhaAtual
                              ? 'eye-off-outline'
                              : 'eye-outline'
                          }
                          size={22}
                          color="#64748B"
                        />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      Nova senha
                    </Text>

                    <View
                      style={
                        styles.inputContainer
                      }
                    >
                      <TextInput
                        style={
                          styles.inputSenha
                        }
                        secureTextEntry={
                          !mostrarNovaSenha
                        }
                        value={novaSenha}
                        onChangeText={
                          setNovaSenha
                        }
                      />

                      <TouchableOpacity
                        onPress={() =>
                          setMostrarNovaSenha(
                            !mostrarNovaSenha
                          )
                        }
                      >
                        <Ionicons
                          name={
                            mostrarNovaSenha
                              ? 'eye-off-outline'
                              : 'eye-outline'
                          }
                          size={22}
                          color="#64748B"
                        />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      Confirmar nova
                      senha
                    </Text>

                    <View
                      style={
                        styles.inputContainer
                      }
                    >
                      <TextInput
                        style={
                          styles.inputSenha
                        }
                        secureTextEntry={
                          !mostrarConfirmarSenha
                        }
                        value={
                          confirmarNovaSenha
                        }
                        onChangeText={
                          setConfirmarNovaSenha
                        }
                      />

                      <TouchableOpacity
                        onPress={() =>
                          setMostrarConfirmarSenha(
                            !mostrarConfirmarSenha
                          )
                        }
                      >
                        <Ionicons
                          name={
                            mostrarConfirmarSenha
                              ? 'eye-off-outline'
                              : 'eye-outline'
                          }
                          size={22}
                          color="#64748B"
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                </>
              )}

              {modal === 'suporte' && (
                <>
                  <Text
                    style={styles.modalTitle}
                  >
                    Fale conosco
                  </Text>

                  <Text
                    style={styles.subtitle}
                  >
                    Envie sua dúvida ou
                    solicitação.
                  </Text>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      Nome
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={usuario.nome}
                      editable={false}
                    />
                  </View>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      E-mail
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={usuario.email}
                      editable={false}
                    />
                  </View>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      Assunto
                    </Text>

                    <TextInput
                      style={styles.input}
                      value={assunto}
                      onChangeText={
                        setAssunto
                      }
                    />
                  </View>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      Mensagem
                    </Text>

                    <TextInput
                      style={[
                        styles.input,
                        styles.textarea,
                      ]}
                      multiline
                      textAlignVertical="top"
                      value={mensagem}
                      onChangeText={
                        setMensagem
                      }
                    />
                  </View>
                </>
              )}

              {modal === 'excluir' && (
                <>
                  <Text
                    style={[
                      styles.modalTitle,
                      {
                        color: '#DC2626',
                      },
                    ]}
                  >
                    Excluir conta
                  </Text>

                  <Text
                    style={styles.subtitle}
                  >
                    Essa ação não poderá
                    ser desfeita.
                  </Text>

                  <View
                    style={styles.fieldFull}
                  >
                    <Text
                      style={styles.label}
                    >
                      Confirme sua senha
                    </Text>

                    <View
                      style={
                        styles.inputContainer
                      }
                    >
                      <TextInput
                        style={
                          styles.inputSenha
                        }
                        secureTextEntry={
                          !mostrarSenhaExclusao
                        }
                        value={
                          senhaExclusao
                        }
                        onChangeText={
                          setSenhaExclusao
                        }
                      />

                      <TouchableOpacity
                        onPress={() =>
                          setMostrarSenhaExclusao(
                            !mostrarSenhaExclusao
                          )
                        }
                      >
                        <Ionicons
                          name={
                            mostrarSenhaExclusao
                              ? 'eye-off-outline'
                              : 'eye-outline'
                          }
                          size={22}
                          color="#64748B"
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                </>
              )}

              <View style={styles.modalBtns}>
                <TouchableOpacity
                  style={
                    styles.botaoCancelar
                  }
                  onPress={() =>
                    setModal(null)
                  }
                >
                  <Text
                    style={
                      styles.textoCancelar
                    }
                  >
                    Cancelar
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={
                    modal === 'excluir'
                      ? styles.botaoExcluir
                      : styles.botaoSalvar
                  }
                  onPress={salvar}
                >
                  <Text
                    style={
                      modal === 'excluir'
                        ? styles.textoExcluir
                        : styles.textoSalvar
                    }
                  >
                    {modal === 'excluir'
                      ? 'Excluir'
                      : 'Salvar'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

export default MeuPerfil;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  fixedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    backgroundColor: '#FFFFFF',
  },

  headerContent: {
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },

  titleContainer: {
    width: '100%',
    backgroundColor: '#00A2AD',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },

  content: {
    paddingTop: 220,
    paddingHorizontal: 24,
    paddingBottom: 60,
  },

  perfilBox: {
    alignItems: 'center',
    marginBottom: 24,
  },

  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
    color: '#000',
  },

  info: {
    fontSize: 14,
    color: '#444',
    marginTop: 2,
  },

  infoSecundaria: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },

  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#093A6B',
    borderRadius: 12,
    padding: 5,
  },

  editText: {
    color: '#fff',
    fontSize: 10,
  },

  avaliacaodata: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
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
    marginTop: 2,
  },

  logout: {
    marginTop: 30,
    alignSelf: 'center',
    backgroundColor: '#093A6B',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
  },

  logoutText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
    marginLeft: 6,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.45)',
  },

  modalScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 18,
  },

  modal: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 22,
  },

  modalTitle: {
    fontSize: 22,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#00A2AD',
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 21,
    marginBottom: 20,
    textAlign: 'center',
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

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    paddingHorizontal: 14,
  },

  inputSenha: {
    flex: 1,
    minHeight: 52,
    color: '#1E293B',
    fontSize: 14,
  },

  textarea: {
    height: 120,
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
