import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import Header from '../../components/Header';
import Titulo from '../../components/Titulo';

const Home = () => {
  return (
    <View style={styles.container}>
      <Header />
      <Titulo title="Home" />

      <Text>
        Olá, cliente! Seja bem-vindo à tela "Home".
      </Text>

      <Text>
        Aqui você terá acesso ao marketplace, podendo ver prestadores perto de você, filtrá-los por categorias e buscar de acordo com as suas preferências.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Home;