import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Modal,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Searchbar, Button } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const PesquisaFiltro = ({ onFiltrar }) => {
  const [busca, setBusca] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [ordenacao, setOrdenacao] = useState(null);

  const aplicarFiltro = () => {
    onFiltrar({ busca, ordenacao });
    setModalVisible(false);
  };

  const limparFiltro = () => {
    setBusca('');
    setOrdenacao(null);
    onFiltrar({ busca: '', ordenacao: null });
    setModalVisible(false);
  };

  return (
    <View style={styles.grupo}>
      <Searchbar
        style={styles.pesquisa}
        placeholder="Pesquisar..."
        placeholderTextColor="#555"
        value={busca}
        inputStyle={{ color: '#000' }}
        onChangeText={(text) => {
          setBusca(text);
          onFiltrar({ busca: text, ordenacao });
        }}
      />

      <TouchableOpacity
        style={styles.filtro}
        onPress={() => setModalVisible(true)}
      >
        <MaterialCommunityIcons name="filter" size={22} color="#000" />
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>

            <Text style={styles.titulo}>Ordenar por</Text>

            <TouchableOpacity onPress={() => setOrdenacao('az')}>
              <Text style={styles.item}>A → Z</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setOrdenacao('estoque')}>
              <Text style={styles.item}>Estoque</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setOrdenacao('local')}>
              <Text style={styles.item}>Local</Text>
            </TouchableOpacity>

            <View style={styles.botoes}>
              <Button textColor="#000" onPress={limparFiltro}>
                Limpar
              </Button>

              <Button textColor="#000" onPress={aplicarFiltro}>
                Aplicar
              </Button>
            </View>

          </View>
        </View>
      </Modal>
    </View>
  );
};

export default PesquisaFiltro;

const styles = StyleSheet.create({
  grupo: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 15,
  },

  pesquisa: {
    flex: 1,
    borderRadius: 30,
    backgroundColor: '#D9D9D9',
  },

  filtro: {
    width: 45,
    height: 45,
    marginLeft: 5,
    borderRadius: 50,
    backgroundColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center',
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modal: {
    backgroundColor: '#fff',
    width: '80%',
    borderRadius: 12,
    padding: 20,
  },

  titulo: {
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },

  item: {
    paddingVertical: 10,
    fontSize: 16,
    color: '#000',
  },

  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
});