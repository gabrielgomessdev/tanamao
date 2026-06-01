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
          <Text style={styles.title}>Esqueceu a senha?</Text>
          <Text style={styles.subtitle}>Digite seu e-mail cadastrado e enviaremos um link para você definir uma nova senha.</Text>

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
  title: {
    fontSize: 34,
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
    lineHeight: 22,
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
  button: {
    width: '100%',
    height: 56,
    borderRadius: 12,
    backgroundColor: '#1976D2',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Poppins_700Bold',
  },
  backButton: {
    marginTop: 24,
    alignItems: 'center',
  },
  backText: {
    color: '#1976D2',
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
  },
});

export default RecuperarSenha;