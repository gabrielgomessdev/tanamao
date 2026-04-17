import React, { useState } from 'react';
import { View, Text } from  'react-native';

import Titulo from '../../components/Titulo';

const Gerenciamento = () => {

  return(
    <View>
      <Titulo title="Gerenciamento" />
      <Text> Olá, prestador! Seja bem-vindo à tela "Gerenciamento". </Text>
      <Text> Aqui você terá acesso aos detalhes financeiros do seu negócio. </Text>
    </View>
  );

};

export default Gerenciamento;