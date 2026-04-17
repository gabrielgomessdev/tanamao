import React, { useState } from 'react';
import { View, Text } from  'react-native';

import Titulo from '../../components/Titulo';

const Negocio = () => {

  return(
    <View>
      <Titulo title="Meu negócio" />
      <Text> Olá, prestador! Seja bem-vindo à tela "Meu Negócio". </Text>
      <Text> Aqui você terá acesso a configurações gerais do seu negócio, voltados à exibição ao usuário. </Text>
    </View>
  );

};

export default Negocio;