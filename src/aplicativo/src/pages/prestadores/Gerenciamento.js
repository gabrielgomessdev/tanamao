import React from 'react';
import { View, StyleSheet, Text } from 'react-native';

import HomeHeader from '../../components/home/HomeHeader';
import FinanceiroHome from './financeiro/FinanceiroHome';

const Gerenciamento = ({ navigation }) => {

  return (
    <View style={styles.container}>

      <View style={styles.fixedHeader}>
        <View style={styles.headerContent}>
          <HomeHeader />
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            Financeiro
          </Text>
        </View>
      </View>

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
    paddingTop: 172,
  },

  fixedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    backgroundColor: '#FFFFFF',
  },

  headerContent: {
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },

  titleContainer: {
    width: '100%',
    backgroundColor: '#00A2AD',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
});