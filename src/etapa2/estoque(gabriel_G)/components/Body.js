import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Button } from 'react-native-paper';

const Body = () => {
  return (
    <View style={styles.grupo}>
      <Button mode="contained" style={styles.botao} labelStyle={styles.text}>
        Movimentar
      </Button>

      <Button mode="contained" style={styles.botao} labelStyle={styles.text}>
        Excluir
      </Button>

      <Button mode="contained" style={styles.botao} labelStyle={styles.text}>
        Mais ações
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  grupo: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },

  botao: {
    backgroundColor: '#D9D9D9',
    marginHorizontal: 5,
    borderRadius: 8,
  },
  text: {
    color: '#000',
    fontSize: 13,
  },
});

export default Body;
