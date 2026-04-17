import React, { useState } from 'react';
import { View, Text } from  'react-native';

const Home = () => {

  return(
    <View>
      <Text> Olá, cliente! Seja bem-vindo à tela "Home". </Text>
      <Text> Aqui você terá acesso ao marketplace, podendo ver prestadores perto de você, filtrá-los por categorias e buscar de acordo com as suas preferências. </Text>
    </View>
  );

};

export default Home;