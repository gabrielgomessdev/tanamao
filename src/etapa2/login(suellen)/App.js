import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';

export default function App() {
  const [email, definirEmail] = useState('');
  const [senha, definirSenha] = useState('');
  const [carregando, definirCarregando] = useState(false);

  const fazerLogin = () => {
    if (email.trim() === '' || senha.trim() === '') {
      Alert.alert('Atenção', 'Por favor, preencha e-mail e senha.');
      return;
    }

    definirCarregando(true);

    setTimeout(() => {
      definirCarregando(false);
      Alert.alert('Sucesso', 'Login realizado com sucesso!');
      console.log('Credenciais capturadas:', { email, senha });
    }, 2000);
  };

  return (
    <View style={estilos.telaPrincipal}>
      <Text style={estilos.titulo}>Login</Text>
      <TextInput
        style={estilos.campoDeTexto}
        placeholder="Digite seu e-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={definirEmail}
        accessibilityLabel="Campo de entrada para e-mail"
      />
      <TextInput
        style={estilos.campoDeTexto}
        placeholder="Digite sua senha"
        secureTextEntry={true}
        value={senha}
        onChangeText={definirSenha}
        accessibilityLabel="Campo de entrada para senha"
      />
      <TouchableOpacity 
        style={[estilos.botaoAcesso, carregando && estilos.botaoDesativado]} 
        onPress={fazerLogin}
        disabled={carregando}
        accessibilityRole="button"
      >
        {carregando ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={estilos.textoDoBotao}>Entrar</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  telaPrincipal: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  campoDeTexto: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  botaoAcesso: {
    width: '100%',
    height: 50,
    backgroundColor: '#0056b3',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  botaoDesativado: {
    backgroundColor: '#a0c4ff',
  },
  textoDoBotao: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});