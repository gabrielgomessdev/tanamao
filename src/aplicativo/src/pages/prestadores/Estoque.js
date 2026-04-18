import React, { useState } from 'react';
import { View, Text } from  'react-native';

import Titulo from '../../components/Titulo';
import PesquisaFiltro from '../../components/PesquisaFiltro';
import ListaEstoque from '../../components/ListaEstoque';

const Estoque = () => {

  return(
    <View>
      <Titulo title="Estoque" />
      <PesquisaFiltro/>
      <ListaEstoque/>
    </View>
  );

};

export default Estoque;