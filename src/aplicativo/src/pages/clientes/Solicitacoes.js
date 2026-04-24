import React, { useState } from 'react';
import { View, Text } from  'react-native';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';


const SolicitacoesFeitas = () => {

  return(
    <View>
    <Header/>
      <Titulo title="Solicitações feitas" />
      <Text> Olá, cliente! Seja bem-vindo à tela "Minhas Solicitações". </Text>
      <Text> Aqui você terá acesso rápido à lista de todos os produtos ou serviços que você solicitou, acompanhando o status de cada um deles até sua conclusão. </Text>
    </View>
  );

};

export default SolicitacoesFeitas;