import React from 'react';
import { View, Text } from 'react-native';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';
import FinanceiroHome from './financeiro/FinanceiroHome';

const Gerenciamento = ({ navigation }) => {

  return (
    <View style={{ flex: 1 }}>
      
      <Header />

      <Titulo title="Financeiro" />

      <View style={{ flex: 1 }}>
        <FinanceiroHome navigation={navigation} />
      </View>

    </View>
  );

};

export default Gerenciamento;