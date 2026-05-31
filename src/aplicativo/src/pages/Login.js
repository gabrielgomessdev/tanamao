import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, Image } from 'react-native';
import Header from '../components/Header';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../services/api';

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

      if (usuarioLogado.senha === senha) {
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
      <Header mostrarAvatar={false}/>

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.card}>
          <View style={styles.logoContainer}>
            <Image
              source={require('../images/logo-splash.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.title}>Bem-vindo</Text>
          <Text style={styles.subtitle}>Faça login</Text>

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
    backgroundColor: '#f2f4f8',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  logo: {
    width: 120,
    height: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#093A6B',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#5b6470',
    marginBottom: 24,
  },
  input: {
    width: '100%',
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d9dbe1',
    backgroundColor: '#f8fafc',
    paddingHorizontal: 16,
    marginBottom: 16,
    color: '#212121',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d9dbe1',
    backgroundColor: '#f8fafc',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  passwordInput: {
    flex: 1,
    height: '100%',
    color: '#212121',
  },
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    paddingVertical: 8,
    marginBottom: 12,
    marginTop: -4,
  },
  forgotPasswordText: {
    color: '#093A6B',
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#093A6B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#6b84a6',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  signupButton: {
    marginTop: 24,
    alignItems: 'center',
  },
  signupText: {
    fontSize: 14,
    color: '#5b6470',
  },
  signupLink: {
    color: '#093A6B',
    fontWeight: '700',
  },
});

export default Login;
