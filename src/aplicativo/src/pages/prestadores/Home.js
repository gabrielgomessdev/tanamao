import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';

const Home = () => {
  const navigation = useNavigation();

  return (
    <ScrollView>
      <Header />
      <Titulo title="Home" />
      <Text>Olá, prestador! Seja bem-vindo à tela "Home".</Text>
      <Text>
        Aqui você terá acesso a atalhos para facilitar sua gestão, além de uma
        barra de busca em todo o aplicativo e análises sobre os seus clientes e
        produtos.
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('HomePrestador', {
  screen: 'SelecionarTipoCadastro'
})}
      >
        <Text style={styles.textoBotao}>Cadastrar Serviço/Produto</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  botao: {
    backgroundColor: '#007BFF',
    padding: 12,
    borderRadius: 8,
    margin: 20,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default Home;