import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';
import FinanceiroHome from './financeiro/FinanceiroHome';

const Gerenciamento = ({ navigation }) => {

  return (
    <SafeAreaView style={{ flex: 1 }}>
      
      <Header />

      <Titulo title="Financeiro" />

      <SafeAreaView style={{ flex: 1 }}>
        <FinanceiroHome navigation={navigation} />
      </SafeAreaView>

    </SafeAreaView>
  );

};

export default Gerenciamento;