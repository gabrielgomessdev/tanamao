import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const BotaoOpcoes = ({ titulo, opcoes }) => {
  const [aberto, setAberto] = useState(false);

  return (
    <View style={styles.container}>
      
      <TouchableOpacity
        style={styles.botao}
        onPress={() => setAberto(!aberto)}
      >
        <Text style={styles.texto}>{titulo}</Text>
      </TouchableOpacity>

      {aberto && (
        <View style={styles.lista}>
          {opcoes.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.item}
              onPress={item.onPress}
            >
              <Text>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
      
    </View>
  );
};

export default BotaoOpcoes;

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
  },
  botao: {
    backgroundColor: '#ccc',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  texto: {
    fontWeight: 'bold',
  },
  lista: {
    marginTop: 5,
    backgroundColor: '#eee',
    borderRadius: 10,
    padding: 10,
  },
  item: {
    padding: 10,
  },
});