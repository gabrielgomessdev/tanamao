import React, { useState } from 'react';
import { View, Text } from 'react-native';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';


const Favoritos = () => {
  return (
    <View>
    <Header/>
      <Titulo title="Favoritos" />
      <Text> Olá, cliente! Seja bem-vindo à tela "Favoritos". </Text>
      <Text>
        {' '}
        Aqui você terá acesso rápido à lista de prestadores e de serviços e
        produtos que você classificou como favoritos, podendo localizá-los mais
        rápido.{' '}
      </Text>
    </View>
  );
};

export default Favoritos;
