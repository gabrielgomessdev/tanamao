import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, Image } from 'react-native';
import Header from '../components/Header';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../services/api';
import { comparePassword, hashPassword, isLegacyPlainPassword } from '../services/passwordService';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const handleLogin = async () => {
    if (email.trim() === '' || senha.trim() === '') {
      Alert.alert('Atenção', 'Por favor, preencha e-mail e senha.');
      return;
    }

    setLoading(true);
    try {
      const checkUser = await axios.get(`${API_URL}/usuarios`, {
        params: { email },
        timeout: 5000
      });

      if (!checkUser.data || checkUser.data.length === 0) {
        Alert.alert('Erro', 'Esta conta não está cadastrada.');
        return;
      }

      const usuarioLogado = checkUser.data[0];
      const senhaValida = await comparePassword(senha, usuarioLogado.senha);

      if (senhaValida) {
        if (isLegacyPlainPassword(usuarioLogado.senha)) {
          const senhaHash = await hashPassword(senha);
          await axios.patch(`${API_URL}/usuarios/${usuarioLogado.id}`, {
            senha: senhaHash,
          });
          usuarioLogado.senha = senhaHash;
        }

        await AsyncStorage.setItem('@usuario', JSON.stringify(usuarioLogado));
        navigation.replace('Tabs');
      } else {
        Alert.alert('Erro', 'Senha incorreta.');
      }
    } catch (error) {
      if (error.code === 'ECONNABORTED') {
        Alert.alert('Erro', 'O servidor demorou muito para responder. Verifique sua conexão.');
      } else if (!error.response) {
        Alert.alert(
          'Erro de Conexão', 
          'Não foi possível alcançar o servidor. Certifique-se que o backend está rodando.',
        );
      } else {
        Alert.alert('Erro', 'Ocorreu um erro inesperado ao tentar fazer login.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.card}>
          <View style={styles.logoContainer}>
            <Image
              source={require('../images/logo-full.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.title}>Acesse sua conta</Text>
          <Text style={styles.subtitle}>Faça login para continuar</Text>

          <TextInput
            style={styles.input}
            placeholder="E-mail"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            placeholderTextColor="#7a7a7a"
          />

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Senha"
              secureTextEntry={!mostrarSenha}
              value={senha}
              onChangeText={setSenha}
              placeholderTextColor="#7a7a7a"
            />
            <TouchableOpacity 
              onPress={() => setMostrarSenha(!mostrarSenha)}
              activeOpacity={0.7}
            >
              <Ionicons name={mostrarSenha ? "eye-outline" : "eye-off-outline"} size={22} color="#7a7a7a" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.forgotPasswordButton}
            onPress={() => navigation.navigate('RecuperarSenha')}
          >
            <Text style={styles.forgotPasswordText}>Esqueci minha senha</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Entrar</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.signupButton}
            onPress={() => navigation.navigate('Registro') }
          >
            <Text style={styles.signupText}>
              Não possui uma conta? <Text style={styles.signupLink}>Cadastre-se</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 0,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 300,
    height: 85,
  },
  title: {
    fontSize: 40,
    fontFamily: 'Poppins_700Bold',
    color: '#1D1D1D',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#1D1D1D',
    opacity: 0.7,
    fontFamily: 'Poppins_400Regular',
    marginBottom: 32,
  },
  input: {
    width: '100%',
    height: 52,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#F4F6F8',
    paddingHorizontal: 16,
    marginBottom: 16,
    color: '#212121',
    fontFamily: 'Poppins_400Regular',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 52,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#F4F6F8',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    color: '#212121',
    fontFamily: 'Poppins_400Regular',
  },
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    paddingVertical: 8,
    marginBottom: 12,
  },
  forgotPasswordText: {
    color: '#1976D2',
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
  },
  button: {
    width: '100%',
    height: 56,
    borderRadius: 12,
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  buttonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Poppins_700Bold',
  },
  signupButton: {
    marginTop: 32,
    alignItems: 'center',
  },
  signupText: {
    fontSize: 14,
    color: '#5B6470',
    fontFamily: 'Poppins_400Regular',
  },
  signupLink: {
    color: '#1976D2',
    fontFamily: 'Poppins_700Bold',
  },
});

export default Login;
