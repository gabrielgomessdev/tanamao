import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import Header from '../components/Header';

const RecuperarSenha = ({ navigation }) => {
  const [email, setEmail] = useState('');

  const handleRecuperar = () => {
    if (!email.trim()) {
      Alert.alert('Atenção', 'Por favor, informe seu e-mail.');
      return;
    }

    Alert.alert(
      'Instruções Enviadas',
      'Se este e-mail estiver cadastrado em nossa base, você receberá um link para redefinir sua senha em instantes.',
      [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]
    );
  };

  return (
    <View style={styles.screen}>
      <Header mostrarAvatar={false} />

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Recuperar Senha</Text>
          <Text style={styles.subtitle}>Digite seu e-mail cadastrado e enviaremos um link de recuperação.</Text>

          <TextInput
            style={styles.input}
            placeholder="E-mail"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            placeholderTextColor="#7a7a7a"
          />

          <TouchableOpacity
            style={styles.button}
            onPress={handleRecuperar}
          >
            <Text style={styles.buttonText}>Enviar Link</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backText}>Voltar para o Login</Text>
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
    elevation: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#093A6B',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#5b6470',
    marginBottom: 24,
    lineHeight: 20,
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
  button: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#093A6B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  backButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  backText: {
    color: '#5b6470',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default RecuperarSenha;