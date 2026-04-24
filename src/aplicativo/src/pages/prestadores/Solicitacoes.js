import React, { useState } from 'react';
import { View, Text } from  'react-native';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';


const SolicitacoesRecebidas = () => {

  return(
    <View>
    <Header/>
      <Titulo title="Solicitações de serviço" />
      <Text> Olá, prestador! Seja bem-vindo à tela "Solicitações Recebidas". </Text>
      <Text> Aqui você terá acesso à lista de pedidos de produtos e orçamentos que você recebeu, além de acompanhar o status de cada um deles. </Text>
    </View>
  );

};

export default SolicitacoesRecebidas;
