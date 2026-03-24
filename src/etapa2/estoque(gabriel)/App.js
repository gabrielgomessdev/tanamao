import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

import Header from './components/Header';
import Container from './components/Container';
import Body from './components/Body';
import Navbar from './components/navbar';
import PesquisaFiltro from './components/PesquisaFiltro';

const Estoque = () => {
  return (
    <>
      <Header title={'APP MEI'} />
      <Container>
      <Text style={styles.title}>Estoque</Text>
        <Text style={styles.subtitle}>Nome do estabelecimento</Text>
        <Body />
        <PesquisaFiltro />
      </Container>
      <Navbar />
    </>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 25,
    textAlign: 'center',
    margin: 18,
    fontWeight: 'bold',
    paddingTop: 12,
    paddingBottom: 0,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    margin: 12,
    fontWeight: '',
    paddingBottom: 12,
  },
  
});

export default Estoque;