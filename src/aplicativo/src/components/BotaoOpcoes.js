import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';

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
          <View>
            {opcoes.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.item}
                onPress={() => {
                  item.onPress();
                  setAberto(false);
                }}
              >
                <Text style={styles.itemTexto}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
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
    backgroundColor: '#093A6B',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',

  },
  texto: {
    fontWeight: 'bold',
    color: '#fff'
  },
  lista: {
    marginTop: 5,
    backgroundColor: '#ef9e31',
    borderRadius: 10,
    padding: 10,
    maxHeight: 200,
  },
  item: {
    padding: 12,
  },
  itemTexto: {
    color: '#fff',
  },
});