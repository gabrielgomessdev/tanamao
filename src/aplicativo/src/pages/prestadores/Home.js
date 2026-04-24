import React, { useState } from 'react';
import { View, Text } from  'react-native';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';


const Home = () => {

  return(
    <View>
    <Header/>
    <Titulo title="Home" />
      <Text> Olá, prestador! Seja bem-vindo à tela "Home". </Text>
      <Text> Aqui você terá acesso a atalhos para facilitar sua gestão, além de uma barra de busca em todo o aplicativo e análises sobre os seus clientes e produtos. </Text>
    </View>
  );

};

export default Home;