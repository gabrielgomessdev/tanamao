import React from 'react';
import { View, StyleSheet } from 'react-native';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';
import FinanceiroHome from './financeiro/FinanceiroHome';

const Gerenciamento = ({ navigation }) => {

  return (
    <View style={styles.container}>

      <Header />

      <Titulo title="Financeiro" />

      <View style={styles.content}>
        <FinanceiroHome navigation={navigation} />
      </View>

    </View>
  );

};

export default Gerenciamento;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F9',
  },

  content: {
    flex: 1,
  },
});