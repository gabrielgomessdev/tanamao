import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

const Financeiro = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gestão Financeira</Text>

      <Button 
        mode="contained" 
        style={styles.button}
        onPress={() => navigation.navigate('ContasPagar')}
      >
        Contas a Pagar
      </Button>

      <Button 
        mode="contained" 
        style={styles.button}
        onPress={() => navigation.navigate('ContasReceber')}
      >
        Contas a Receber
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    marginVertical: 10,
    paddingVertical: 8,
    backgroundColor: '#015C91',

  },
});

export default Financeiro;