import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

import Header from './components/Header';
import Container from './components/Container';
import Body from './components/Body';
import Navbar from './components/navbar';

const Estoque = () => {
  return (
    <>
      <Header title={'Estoque'} />
      <Container>
        <Text style={styles.text}>Nome do estabelecimento</Text>
        <Body />
      </Container>
      <Navbar />
    </>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    textAlign: 'center',
    margin: 18,
    fontWeight: 'bold',
    padding: 12,
  },
});

export default Estoque;
